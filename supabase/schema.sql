-- =====================================================================
-- Dhuvada Mandal — Supabase schema
-- Paste this whole file into Supabase → SQL Editor → Run.
-- Safe to run again: it only creates what is missing and replaces functions.
--
-- How access works:
--   * The three tables have Row Level Security ON and no policies, so the
--     public (anon/publishable) key cannot read or write them directly.
--   * Every read/write goes through the dm_* functions below. Each one checks
--     the shared "mandal code" first, so only people with the code get data.
-- =====================================================================

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.dm_config (
  id        int primary key default 1 check (id = 1),
  code_hash text not null
);

create table if not exists public.dm_recipes (
  id         text primary key,
  data       jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.dm_lists (
  id         text primary key,
  data       jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.dm_config  enable row level security;
alter table public.dm_recipes enable row level security;
alter table public.dm_lists   enable row level security;
revoke all on public.dm_config, public.dm_recipes, public.dm_lists from anon, authenticated;

-- ---------- internal helpers (not callable from the app) ----------
create or replace function public.dm_ok(p_code text) returns boolean
language sql stable security definer set search_path = public, extensions as $$
  select exists (select 1 from dm_config where code_hash = extensions.crypt(coalesce(p_code, ''), code_hash));
$$;

create or replace function public.dm_guard(p_code text) returns void
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  if not dm_ok(p_code) then
    raise exception 'wrong mandal code' using errcode = '28000';
  end if;
end $$;

revoke execute on function public.dm_ok(text), public.dm_guard(text) from public, anon, authenticated;

-- ---------- app functions ----------
create or replace function public.dm_check(p_code text) returns boolean
language plpgsql volatile security definer set search_path = public, extensions as $$
declare ok boolean := dm_ok(p_code);
begin
  if not ok then perform pg_sleep(1); end if;  -- slows down guessing
  return ok;
end $$;

create or replace function public.dm_load(p_code text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  return jsonb_build_object(
    'recipes', coalesce((select jsonb_agg(data order by created_at desc) from dm_recipes), '[]'::jsonb),
    'lists',   coalesce((select jsonb_agg(data order by created_at desc) from dm_lists),   '[]'::jsonb)
  );
end $$;

create or replace function public.dm_upsert_recipe(p_code text, p_recipe jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  insert into dm_recipes (id, data) values (p_recipe->>'id', p_recipe)
  on conflict (id) do update set data = excluded.data, updated_at = now();
end $$;

-- Bulk insert (used for "add sample recipes"); first item ends up newest.
create or replace function public.dm_upsert_recipes(p_code text, p_recipes jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  insert into dm_recipes (id, data, created_at)
  select r->>'id', r, now() - (ord * interval '1 millisecond')
  from jsonb_array_elements(p_recipes) with ordinality as t(r, ord)
  on conflict (id) do update set data = excluded.data, updated_at = now();
end $$;

create or replace function public.dm_delete_recipe(p_code text, p_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  delete from dm_recipes where id = p_id;
end $$;

create or replace function public.dm_upsert_list(p_code text, p_list jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  insert into dm_lists (id, data, created_at)
  values (p_list->>'id', p_list, coalesce(to_timestamp((p_list->>'created')::double precision / 1000), now()))
  on conflict (id) do update set data = excluded.data, updated_at = now();
end $$;

create or replace function public.dm_delete_list(p_code text, p_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  delete from dm_lists where id = p_id;
end $$;

-- Add or replace ONE item inside a list, atomically (two people can tick at once).
create or replace function public.dm_set_item(p_code text, p_list_id text, p_item jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  update dm_lists l set
    data = jsonb_set(l.data, '{items}',
      case when exists (select 1 from jsonb_array_elements(l.data->'items') e where e->>'id' = p_item->>'id')
        then (select jsonb_agg(case when e->>'id' = p_item->>'id' then p_item else e end order by ord)
              from jsonb_array_elements(l.data->'items') with ordinality as t(e, ord))
        else coalesce(l.data->'items', '[]'::jsonb) || jsonb_build_array(p_item)
      end),
    updated_at = now()
  where l.id = p_list_id;
end $$;

create or replace function public.dm_delete_item(p_code text, p_list_id text, p_item_id text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  update dm_lists l set
    data = jsonb_set(l.data, '{items}', coalesce(
      (select jsonb_agg(e order by ord) from jsonb_array_elements(l.data->'items') with ordinality as t(e, ord)
       where e->>'id' <> p_item_id), '[]'::jsonb)),
    updated_at = now()
  where l.id = p_list_id;
end $$;

create or replace function public.dm_set_list_smart(p_code text, p_list_id text, p_smart boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform dm_guard(p_code);
  update dm_lists set data = jsonb_set(data, '{smart}', to_jsonb(p_smart)), updated_at = now() where id = p_list_id;
end $$;

-- Used by the GitHub Action that keeps the free project awake. Returns no data.
create or replace function public.dm_ping() returns timestamptz
language sql security definer set search_path = public as $$
  select now() from (select count(*) from dm_recipes) x;
$$;

grant execute on function
  public.dm_check(text), public.dm_load(text),
  public.dm_upsert_recipe(text, jsonb), public.dm_upsert_recipes(text, jsonb), public.dm_delete_recipe(text, text),
  public.dm_upsert_list(text, jsonb), public.dm_delete_list(text, text),
  public.dm_set_item(text, text, jsonb), public.dm_delete_item(text, text, text),
  public.dm_set_list_smart(text, text, boolean), public.dm_ping()
to anon, authenticated;

-- =====================================================================
-- SET YOUR MANDAL CODE
-- Change the words in quotes, then run just this statement.
-- Use a phrase, not a short number, e.g. 'haripura-bonfire-2026'.
-- Run it again any time to change the code (everyone re-enters it once).
-- =====================================================================
insert into public.dm_config (id, code_hash)
values (1, extensions.crypt('CHANGE-THIS-CODE', extensions.gen_salt('bf')))
on conflict (id) do update set code_hash = excluded.code_hash;
