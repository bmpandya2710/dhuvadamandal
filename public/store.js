/* =========================================================
   Dhuvada Mandal — Supabase sync layer
   Live mode  : config.js has a Supabase URL + key → shared data for the group.
   Demo mode  : no config → everything stays in this browser (handy for local dev).
   ========================================================= */
const Store = (() => {
  const cfg = window.DM_CONFIG || {};
  const live = !!(cfg.supabaseUrl && cfg.supabaseKey && window.supabase);
  const sb = live ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, { auth: { persistSession: false, autoRefreshToken: false } }) : null;
  let code = null, chan = null;

  async function rpc(fn, args) {
    const { data, error } = await sb.rpc(fn, args);
    if (error) throw error;
    return data;
  }
  async function channelName(c) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('dhuvada:' + c));
    return 'dm-' + [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 24);
  }

  return {
    live,
    /** true if the code is right */
    async check(c) { return !!(await rpc('dm_check', { p_code: c })); },
    /** start listening for changes made by others */
    async connect(c, onRemote) {
      code = c;
      if (chan) { sb.removeChannel(chan); chan = null; }
      chan = sb.channel(await channelName(c), { config: { broadcast: { self: false } } });
      chan.on('broadcast', { event: 'changed' }, ({ payload }) => onRemote(payload || {})).subscribe();
    },
    disconnect() { if (chan) sb.removeChannel(chan); chan = null; code = null; },
    async load() { return await rpc('dm_load', { p_code: code }); },
    /** write, then tell everyone else to refresh */
    async write(fn, args, note) {
      await rpc(fn, { p_code: code, ...args });
      if (chan) chan.send({ type: 'broadcast', event: 'changed', payload: note || {} });
    },
  };
})();
