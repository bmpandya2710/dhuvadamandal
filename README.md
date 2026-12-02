# Dhuvada Mandal

Recipes, meal planning and shared shopping lists for our mandal.
A plain HTML/JS app (no framework, no build tools to learn) hosted on **Vercel**, with shared live data in **Supabase**.

```
public/              ← the app (what Vercel serves)
  index.html         styles + layout
  art.js             all custom icons, dish art and the Dhuvo mascot
  app.js             screens and logic
  store.js           talks to Supabase (live sync)
  sw.js, manifest    makes it installable on phones
  vendor/supabase.js supabase-js 2.120.0 (bundled, no CDN needed)
supabase/schema.sql  ← run once in Supabase
scripts/build-config.mjs  writes public/config.js from Vercel env vars
.github/workflows/keep-supabase-awake.yml  pings Supabase every 3 days
```

---

## Go live in ~15 minutes

### 1. Supabase (database)

1. Go to **supabase.com** → **New project**. Pick a region close to you (Mumbai `ap-south-1`). Save the database password somewhere.
2. When it's ready, open **SQL Editor → New query**.
3. Open `supabase/schema.sql`, find `CHANGE-THIS-CODE` near the bottom and replace it with your **mandal code**.
   Use a phrase, not a short number, for example `haripura-bonfire-2026`.
4. Paste the whole file and press **Run**. You should see "Success".
5. Go to **Project Settings → API Keys** and copy two things:
   - **Project URL**, like `https://abcd1234.supabase.co` (also shown under Project Settings → Data API)
   - the **Publishable key** (`sb_publishable_…`). On older projects use the **anon public** key instead.

> These two values are meant to be public. The data itself is locked: the tables can't be read with the key alone, only through functions that check the mandal code.

### 2. GitHub (code)

1. Create a new **private** repository, e.g. `dhuvada-mandal`.
2. Upload everything in this folder (or `git init && git add . && git commit -m "Dhuvada Mandal" && git push`).
3. In the repo: **Settings → Secrets and variables → Actions → New repository secret**, add:
   - `SUPABASE_URL` = your Project URL
   - `SUPABASE_PUBLISHABLE_KEY` = your publishable (or anon) key
4. Open the **Actions** tab, pick **Keep Supabase awake** and press **Run workflow** once to check it's green.
   After that it runs by itself every 3 days, so the free Supabase project never pauses.

### 3. Vercel (hosting)

1. Go to **vercel.com** → **Add New → Project** → import the GitHub repo.
2. Framework preset: **Other**. Leave build settings as they are (they come from `vercel.json`).
3. Under **Environment Variables** add the same two:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
4. **Deploy.** You get a link like `https://dhuvada-mandal.vercel.app`.
   Want a nicer name? Project → Settings → Domains.

### 4. Share with the mandal

Send the link and the mandal code on the WhatsApp group. Each person:

1. Opens the link → taps **Light the fire** → enters the **code** and **their name**.
2. Installs it:
   - **Android (Chrome):** ⋮ menu → **Add to Home screen / Install app**
   - **iPhone (Safari):** Share button → **Add to Home Screen**

That's it. When anyone adds a recipe, makes a list or taps **Have it**, everyone else's app updates within a second and shows who did it.

First time in? Open **Recipes → Add samples** (or tap your initial on Home) to load the 8 sample Gujarati recipes, then edit them to match how your mandal cooks.

---

## Everyday admin

| Want to… | Do this |
|---|---|
| Change the mandal code | Run only the last `insert … on conflict` statement in `schema.sql` with the new code. Everyone gets asked for the new code. |
| Skip the code screen (name only) | Add Vercel env var `MANDAL_CODE` = your mandal code and redeploy. The app fills it in, so anyone with the link can get in. Delete the variable to bring the code screen back. |
| Remove someone | Change the code and share the new one with everyone else. |
| Update the app | Edit files, push to GitHub. Vercel redeploys automatically. Installed apps pick it up on next open. |
| Back up data | Supabase → Table Editor → `dm_recipes` / `dm_lists` → Export CSV. (Free plan has no automatic backups.) |
| Run it on your laptop | `npm run dev` → http://localhost:3000. Without env vars it runs in **demo mode** (data stays in that browser). With `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` set in your shell it talks to the real database. |

## How sync works

- Each phone keeps a copy of the data so the app opens instantly, even on weak signal.
- Every change is saved to Supabase through a `dm_*` function that checks the mandal code.
- After saving, the phone sends a small "something changed" message on a private Supabase Realtime channel (its name is derived from the code). Other phones reload the data and show a toast like *"Bhrugu has Adad dal at home"*.
- As a safety net, the app also refreshes every 30 seconds and whenever you come back to it.
- Ticking items is saved item by item, so two people shopping at once don't overwrite each other.

**If live updates don't show up instantly** (changes only appear after ~30 s): in Supabase go to **Realtime → Settings** and make sure public channel access is allowed (it is by default).

## Free plan limits worth knowing

- **Vercel Hobby:** free for personal, non-commercial use. Fine for a friends-and-family app.
- **Supabase Free:** 500 MB database (years of recipes and lists), and it pauses after a week with no activity. The GitHub Action above prevents that. If it ever does pause, open the Supabase dashboard and press **Resume**.
