/* =========================================================
   Dhuvada Mandal — app logic
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 9);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const trim = (n, d = 2) => String(+(+n).toFixed(d));

const CATS = {
  kirana: { label: 'Kirana', gu: 'કરિયાણું', c: 'var(--kirana)', bg: 'var(--kirana-bg)' },
  dairy: { label: 'Dairy', gu: 'ડેરી', c: 'var(--dairy)', bg: 'var(--dairy-bg)' },
  sabji: { label: 'Sabji', gu: 'શાકભાજી', c: 'var(--sabji)', bg: 'var(--sabji-bg)' },
  sweets: { label: 'Sweets', gu: 'મીઠાઈ', c: 'var(--sweets)', bg: 'var(--sweets-bg)' },
};
const CAT_ORDER = ['kirana', 'dairy', 'sabji', 'sweets'];
const UNITS = [['g', 'g'], ['kg', 'kg'], ['ml', 'ml'], ['L', 'L'], ['pcs', 'pcs'], ['bunch', 'bunch'], ['p5', '₹5 pkt'], ['p10', '₹10 pkt'], ['p20', '₹20 pkt']];
const SWEET_UNITS = [['g', 'g'], ['kg', 'kg'], ['pcs', 'pcs'], ['box', 'box']];
const SWEET_PRESETS = ['Kaju Katli', 'Mohanthal', 'Gulab Jamun', 'Shrikhand', 'Motichoor Ladoo', 'Basundi', 'Penda', 'Sukhdi'];
const DIM = { g: 'mass', kg: 'mass', ml: 'vol', L: 'vol', pcs: 'pcs', bunch: 'bunch', box: 'box', p5: 'pkt', p10: 'pkt', p20: 'pkt' };
const PRICE = { p5: 5, p10: 10, p20: 20 };
const toBase = (q, u) => (u === 'kg' || u === 'L') ? (+q || 0) * 1000 : (+q || 0);

/* ---------- Seed data (base = 4 people) ---------- */
function R(name, gu, art, rows) {
  return { id: uid(), name, gu, art, photo: '', ings: rows.map(([n, q, u, c, b = '', a = '']) => ({ id: uid(), name: n, qty: q, unit: u, cat: c, brand: b, approx: a })) };
}
function seedRecipes() {
  return [
    R('Ringan no Olo', 'રીંગણ નો ઓળો', 'olo', [['Ringan (bharta)', 600, 'g', 'sabji'], ['Onion', 200, 'g', 'sabji'], ['Tomato', 200, 'g', 'sabji'], ['Green chilli', 25, 'g', 'sabji'], ['Garlic', 40, 'g', 'sabji'], ['Coriander', 1, 'bunch', 'sabji'], ['Groundnut oil', 60, 'ml', 'kirana', 'Tirupati'], ['Mirchi powder', 1, 'p10', 'kirana', 'Ramdev', 50], ['Haldi', 1, 'p5', 'kirana', 'Ramdev', 25], ['Salt', 15, 'g', 'kirana']]),
    R('Adad ni Dal', 'અડદ ની દાળ', 'dal', [['Adad dal', 250, 'g', 'kirana'], ['Curd', 200, 'g', 'dairy'], ['Ghee', 40, 'g', 'dairy', 'Amul'], ['Tomato', 100, 'g', 'sabji'], ['Ginger', 25, 'g', 'sabji'], ['Garlic', 20, 'g', 'sabji'], ['Green chilli', 15, 'g', 'sabji'], ['Hing', 1, 'p5', 'kirana', 'Vandevi', 10], ['Haldi', 1, 'p5', 'kirana', 'Ramdev', 25], ['Coriander', 1, 'bunch', 'sabji'], ['Salt', 10, 'g', 'kirana']]),
    R('Bajra Rotla', 'બાજરી ના રોટલા', 'rotla', [['Bajra flour', 500, 'g', 'kirana'], ['Ghee', 100, 'g', 'dairy', 'Amul'], ['Gol (jaggery)', 100, 'g', 'kirana'], ['Salt', 5, 'g', 'kirana']]),
    R('Gujarati Kadhi', 'ગુજરાતી કઢી', 'kadhi', [['Curd', 500, 'g', 'dairy'], ['Besan', 50, 'g', 'kirana'], ['Sugar', 30, 'g', 'kirana'], ['Ghee', 25, 'g', 'dairy', 'Amul'], ['Ginger', 20, 'g', 'sabji'], ['Green chilli', 15, 'g', 'sabji'], ['Curry leaves', 1, 'bunch', 'sabji'], ['Rai', 1, 'p5', 'kirana', '', 20], ['Jeera', 1, 'p5', 'kirana', '', 20]]),
    R('Lasaniya Bataka', 'લસણિયા બટાકા', 'bataka', [['Potato', 600, 'g', 'sabji'], ['Garlic', 50, 'g', 'sabji'], ['Groundnut oil', 50, 'ml', 'kirana', 'Tirupati'], ['Mirchi powder', 1, 'p10', 'kirana', 'Ramdev', 50], ['Dhana jeeru powder', 1, 'p10', 'kirana', 'Ramdev', 50], ['Coriander', 1, 'bunch', 'sabji'], ['Salt', 10, 'g', 'kirana']]),
    R('Vaghareli Khichdi', 'વઘારેલી ખીચડી', 'khichdi', [['Rice', 250, 'g', 'kirana'], ['Moong dal', 120, 'g', 'kirana'], ['Ghee', 50, 'g', 'dairy', 'Amul'], ['Onion', 100, 'g', 'sabji'], ['Haldi', 1, 'p5', 'kirana', 'Ramdev', 25], ['Jeera', 1, 'p5', 'kirana', '', 20], ['Salt', 10, 'g', 'kirana']]),
    R('Masala Chaas', 'મસાલા છાશ', 'chaas', [['Curd', 400, 'g', 'dairy'], ['Jeera', 1, 'p5', 'kirana', '', 20], ['Mint (fudino)', 1, 'bunch', 'sabji'], ['Ginger', 10, 'g', 'sabji'], ['Salt', 5, 'g', 'kirana']]),
    R('Sev Tameta nu Shaak', 'સેવ ટામેટા નું શાક', 'sev', [['Tomato', 600, 'g', 'sabji'], ['Ratlami sev', 200, 'g', 'kirana'], ['Onion', 100, 'g', 'sabji'], ['Groundnut oil', 40, 'ml', 'kirana', 'Tirupati'], ['Mirchi powder', 1, 'p10', 'kirana', 'Ramdev', 50], ['Gol (jaggery)', 30, 'g', 'kirana'], ['Coriander', 1, 'bunch', 'sabji']]),
  ];
}
const LOCAL = 'dm-local-v1', CACHE = 'dm-cache-v1';
const readJSON = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
let state = (() => {
  const local = readJSON(LOCAL), cache = readJSON(CACHE);
  const st = cache ? { recipes: cache.recipes || [], lists: cache.lists || [] } : { recipes: Store.live ? [] : seedRecipes(), lists: [] };
  return Object.assign(st, local || { plan: { selected: st.recipes.slice(0, 3).map(r => r.id), people: 15, sweets: [], smart: true }, seenIntro: false, homeTip: true, code: '', name: '' });
})();
function save() { const { recipes, lists, ...loc } = state; writeJSON(LOCAL, loc); writeJSON(CACHE, { recipes, lists }); }

/* ---------- Live sync ---------- */
const myName = () => (state.name || '').trim() || 'Someone';
let syncState = Store.live ? 'ok' : 'demo';
function sync(fn, args, msg) {
  save();
  if (!Store.live || !state.code) return;
  Store.write(fn, args, { by: myName(), msg }).then(() => { syncState = 'ok'; })
    .catch(err => { console.error(err); syncState = 'error'; toast('Couldn’t save. Check your internet.', 'wink'); refresh(); });
}
let refreshing = false, pendingRender = false;
async function refresh(note) {
  if (!Store.live || !state.code || refreshing) return;
  refreshing = true;
  try {
    const d = await Store.load();
    state.recipes = d.recipes || []; state.lists = d.lists || [];
    state.plan.selected = state.plan.selected.filter(id => recipeById(id));
    ui.stack = ui.stack.filter(v => v.screen === 'recipe' ? recipeById(v.id) : listById(v.id));
    if (ui.sheet && ui.sheet.listId && !listById(ui.sheet.listId)) closeSheet();
    save(); syncState = 'ok'; safeRender();
    if (note && note.msg) toast(`${note.by || 'Someone'} ${note.msg}`, 'happy');
  } catch (e) {
    console.error(e); syncState = 'error';
    if (/wrong mandal code/i.test(e.message || '')) leave('The mandal code was changed. Ask the group for the new one.');
  } finally { refreshing = false; }
}
function safeRender() {
  const a = document.activeElement;
  if (a && a.tagName === 'INPUT' && $('#view').contains(a)) { pendingRender = true; return; }
  render();
}
document.addEventListener('focusout', () => { if (pendingRender) { pendingRender = false; setTimeout(render, 0); } });
const AUTO_CODE = ((window.DM_CONFIG || {}).mandalCode || '').trim();
async function connectLive() { await Store.connect(state.code, note => refresh(note)); await refresh(); }
function leave(msg = '') { Store.disconnect(); state.code = ''; save(); if (ui.sheet) closeSheet(); showGate(msg); }
function gateHTML(msg) {
  return `${BLOBS}<div class="im">${dhuvo('', 'wink')}</div>
    <h1 class="display" style="font-size:40px;line-height:48px">Mandal ma <em>aavo!</em></h1>
    <p class="lead">${AUTO_CODE ? 'Tell us your name so everyone knows who planned what.' : 'Enter the code your group shared, and your name so everyone knows who planned what.'}</p>
    ${AUTO_CODE ? '' : `<div class="field" style="position:relative"><label>Mandal code</label><input class="inp" id="gateCode" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="The code from your group"></div>`}
    <div class="field" style="position:relative"><label>Your name</label><input class="inp" id="gateName" value="${esc(state.name)}" placeholder="e.g. Kaushal" autocomplete="given-name"></div>
    <p class="gate-err" id="gateErr">${esc(msg)}</p>
    <button class="btn btn-ember block" id="gateBtn" data-act="enterGate">Enter the mandal ${I.arrow}</button>`;
}
function showGate(msg = '') { const g = $('#gate'); g.innerHTML = gateHTML(msg); g.classList.remove('hidden'); requestAnimationFrame(() => g.classList.remove('out')); }
async function enterGate() {
  const code = AUTO_CODE || $('#gateCode').value.trim(), name = $('#gateName').value.trim(), err = $('#gateErr'), btn = $('#gateBtn');
  if (!name) { err.textContent = 'Please enter your name.'; return; }
  if (!code) { err.textContent = 'Please fill both: the code and your name.'; return; }
  btn.disabled = true; btn.textContent = 'Checking…'; err.textContent = '';
  try {
    if (!(await Store.check(code))) { err.textContent = AUTO_CODE ? 'Can’t open the mandal right now. Ask the admin to check the setup.' : 'That code didn’t work. Check with the group and try again.'; return; }
    state.code = code; state.name = name; save();
    const g = $('#gate'); g.classList.add('out'); setTimeout(() => g.classList.add('hidden'), 450);
    await connectLive(); toast(`Aavo, ${name}!`, 'happy');
  } catch (e) { console.error(e); err.textContent = 'Can’t reach the mandal right now. Check your internet.'; }
  finally { btn.disabled = false; btn.innerHTML = `Enter the mandal ${I.arrow}`; }
}

const ui = { quip: 0, tab: 'home', stack: [], q: '', closed: {}, editor: null, sheet: null, planStep: 0, dir: 1 };

/* ---------- Quantity maths ---------- */
function nice(a) { if (a <= 0) return 0; if (a < 10) return Math.ceil(a); if (a < 100) return Math.ceil(a / 5) * 5; if (a < 1000) return Math.ceil(a / 10) * 10; return Math.ceil(a / 50) * 50; }
const gStr = g => g >= 1000 ? `${trim(g / 1000)} kg` : `${g} g`;
function fmtItem(it, smart) {
  const n = nice(it.amount), c = Math.ceil(it.amount - 1e-9);
  switch (it.dim) {
    case 'mass': case 'vol': {
      const [s, b] = it.dim === 'mass' ? ['g', 'kg'] : ['ml', 'L'];
      if (smart) return { main: n >= 1000 ? `${trim(n / 1000)} ${b}` : `${n} ${s}` };
      return { main: (it.orig === 'kg' || it.orig === 'L') ? `${trim(n / 1000, 3)} ${b}` : `${n} ${s}` };
    }
    case 'pcs': return { main: `${c} pcs` };
    case 'bunch': return { main: `${c} ${c > 1 ? 'bunches' : 'bunch'}` };
    case 'box': return { main: `${c} box${c > 1 ? 'es' : ''}` };
    case 'pkt': {
      const p = `${c} × ₹${it.price} pkt`;
      if (smart && it.approx) return { main: `≈ ${gStr(c * it.approx)}`, sub: p };
      return { main: p, sub: it.approx ? `≈ ${gStr(c * it.approx)}` : '' };
    }
  }
  return { main: '' };
}
function fmtIng(g) {
  if (DIM[g.unit] === 'pkt') return { main: `${trim(g.qty)} × ₹${PRICE[g.unit]} pkt`, sub: g.approx ? `≈ ${trim(g.approx * g.qty)} g` : '' };
  return { main: `${trim(g.qty, 3)} ${g.unit}` };
}
function editQty(it) {
  if (it.dim === 'mass' || it.dim === 'vol') { const n = nice(it.amount); return (it.orig === 'kg' || it.orig === 'L') ? +(n / 1000).toFixed(3) : n; }
  return Math.ceil(it.amount - 1e-9);
}
function known() {
  const m = new Map();
  state.recipes.forEach(r => r.ings.forEach(g => {
    const k = g.name.trim().toLowerCase(); const e = m.get(k);
    if (e) e.n++; else m.set(k, { ...g, n: 1 });
  }));
  return [...m.values()].sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
}
const recipeById = id => state.recipes.find(r => r.id === id);
const listById = id => state.lists.find(l => l.id === id);
const fmtDate = ts => { const d = new Date(ts); return { day: d.getDate(), mon: d.toLocaleString('en', { month: 'short' }) }; };

/* ---------- Generate ---------- */
function buildItems(p) {
  const f = p.people / 4, map = new Map();
  p.selected.map(recipeById).filter(Boolean).forEach(r => r.ings.forEach(g => {
    const dim = DIM[g.unit], price = PRICE[g.unit] || 0;
    const key = `${g.name.trim().toLowerCase()}|${dim}|${price}`;
    const amt = toBase(g.qty, g.unit) * f;
    const e = map.get(key);
    if (e) {
      e.amount += amt;
      if (g.brand && !e.brands.includes(g.brand)) e.brands.push(g.brand);
      if (!e.approx && g.approx) e.approx = +g.approx;
    } else map.set(key, { id: uid(), name: g.name.trim(), cat: g.cat, dim, price, amount: amt, orig: g.unit, approx: +g.approx || 0, brands: g.brand ? [g.brand] : [], home: false });
  }));
  const items = [...map.values()].map(({ brands, ...it }) => ({ ...it, brand: brands.join(' / ') }));
  p.sweets.forEach(s => items.push({ id: uid(), name: s.name, cat: 'sweets', dim: DIM[s.unit], price: 0, amount: toBase(s.qty, s.unit), orig: s.unit, approx: 0, brand: s.brand || '', home: false }));
  return items;
}
function stepBar(title, sub, label, act, disabled) {
  return `<div class="gen-bar ${ui.planStep > 0 ? 'has-back' : ''}">${ui.planStep > 0 ? `<button class="icon-btn back-dark" data-act="prevStep" aria-label="Previous step">${I.back}</button>` : ''}<div class="t"><b>${title}</b><small>${esc(sub)}</small></div>
    <button class="btn btn-ember md" data-act="${act}" ${disabled ? 'disabled' : ''}>${label} ${I.arrow}</button></div>`;
}
function generate() {
  const p = state.plan, recipes = p.selected.map(recipeById).filter(Boolean), items = buildItems(p);
  const list = { id: uid(), created: Date.now(), people: p.people, recipeIds: recipes.map(r => r.id), recipes: recipes.map(r => r.name), arts: recipes.map(r => ({ art: r.art, photo: r.photo })), smart: p.smart, items };
  list.by = myName(); state.lists.unshift(list);
  sync('dm_upsert_list', { p_list: list }, `planned a list for ${list.people} people`);
  ui.planStep = 0; ui.tab = 'lists'; ui.stack = [{ screen: 'list', id: list.id }];
  render();
  toast(`List ready · ${items.length} items`, 'happy');
}

/* ---------- Share text ---------- */
function shareText(l) {
  const out = ['*DHUVADA MANDAL* · Shopping list', `For *${l.people} people* · ${new Date(l.created).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`, `Dishes: ${l.recipes.join(', ')}`];
  CAT_ORDER.forEach(c => {
    const its = l.items.filter(i => i.cat === c && !i.home).sort((a, b) => a.name.localeCompare(b.name));
    if (!its.length) return;
    out.push('', `*${CATS[c].label.toUpperCase()}* (${its.length})`);
    its.forEach(i => { const q = fmtItem(i, l.smart); out.push(`▢ ${i.name}${i.brand ? ` (${i.brand})` : ''} — ${q.main}${q.sub ? ` [${q.sub}]` : ''}`); });
  });
  const home = l.items.filter(i => i.home);
  if (home.length) out.push('', `_Already at home: ${home.map(i => i.name).join(', ')}_`);
  return out.join('\n');
}

/* ---------- Small components ---------- */
const sw = on => `<span class="switch ${on ? 'on' : ''}"></span>`;
const icoBox = (name, cat) => `<div class="ico">${ingSvg(name, cat)}</div>`;
function empty(title, body, cta = '') { return `<div class="empty">${dhuvo('m')}<b>${title}</b><p>${body}</p>${cta}</div>`; }
function rcard(r) {
  const cats = CAT_ORDER.filter(c => r.ings.some(g => g.cat === c));
  return `<button class="rcard" data-act="openRecipe" data-id="${r.id}">
    ${artBox(r)}
    <div><div class="rcard-name">${esc(r.name)}</div>${r.gu ? `<div class="gu">${esc(r.gu)}</div>` : ''}
    <div class="rcard-meta">${cats.map(c => `<span class="dot"><i style="background:${CATS[c].c}"></i>${r.ings.filter(g => g.cat === c).length}</span>`).join('')}</div></div>
  </button>`;
}
function lcard(l) {
  const d = fmtDate(l.created);
  return `<button class="lcard" data-act="openList" data-id="${l.id}">
    <div class="lcard-top"><div class="date"><b>${d.day}</b><small>${d.mon}</small></div>
      <div class="lcard-t"><b>${l.people} people · ${l.items.filter(i => !i.home).length} to buy</b><div class="muted">${l.by ? `${esc(l.by)} · ` : ''}${esc(l.recipes.join(' · '))}</div></div>
      <span class="chev" style="transform:rotate(-90deg)">${I.chev}</span></div>
    <div class="lcard-cats">${CAT_ORDER.filter(c => l.items.some(i => i.cat === c)).map(c => `<span class="lcat" style="background:${CATS[c].bg};color:${CATS[c].c}">${catSvg(c)}${l.items.filter(i => i.cat === c).length}</span>`).join('')}</div>
  </button>`;
}

const QUIPS = [
  ['કોણ છે આજના દાતા?'],
  ['ડાયેટ કાલથી, આજે તો જમણ!'],
  ['ઘી માં કંજૂસી નહીં ચાલે.'],
  ['આજે ડુંગળી કોણ કાપશે?'],
  ['ગડા જેવી મજા નય.'],
  ['હિસાબ પછી, પહેલા જમણ.'],
];
function mehfil(l) {
  const d = fmtDate(l.created), arts = (l.arts || []).slice(0, 4), toBuy = l.items.filter(i => !i.home).length;
  const names = l.recipes.length > 1 ? `${l.recipes.slice(0, -1).join(', ')} & ${l.recipes[l.recipes.length - 1]}` : l.recipes[0];
  return `<div class="ticket">
    <div class="t-top">
      <div class="t-plates">${arts.map((a, i) => artBox(a, 't-plate', `z-index:${9 - i}`)).join('')}</div>
      <div class="t-stamp"><b>${d.day}</b><small>${d.mon}</small></div>
    </div>
    <div class="t-mid"><span class="eyebrow" style="color:var(--ink-3)">What we enjoyed last</span>
      <b class="t-title">${esc(names)}</b>
      <p class="t-sub">${l.people} people fed · ${toBuy} things bought${l.items.some(i => i.cat === 'sweets') ? ' · with mithai' : ''}${l.by ? ` · planned by ${esc(l.by)}` : ''}</p></div>
    <div class="t-cut"></div>
    <div class="t-bot"><button class="btn btn-ember sm" data-act="repeatList" data-id="${l.id}">Repeat this jaman</button><button class="btn btn-soft sm" data-act="openList" data-id="${l.id}">View list</button></div>
  </div>`;
}

/* ---------- Views ---------- */
const VIEWS = {
  home() {
    const last = state.lists[0];
    const quip = QUIPS[ui.quip % QUIPS.length];
    return `<div class="scroll">
      <div class="top"><div class="brand">${dhuvo()}<div><div class="wordmark">Dhuvada Mandal</div><div class="gu">ધુવાડા મંડળ</div></div></div>
        <button class="avatar" data-act="openMe" aria-label="Your mandal">${esc((state.name || '?').trim().charAt(0).toUpperCase() || '?')}<i class="sd ${syncState}"></i></button></div>
      <div class="greet">
        <h1 class="hello">Kem cho, <span>mandal!</span></h1>
        <button class="quip" data-act="quip" aria-label="Another line"><span class="q-g">${esc(quip[0])}</span></button>
      </div>
      <section class="hero" data-act="tab" data-v="plan">
        <div class="hero-copy"><span class="eyebrow">Tonight’s jaman</span><h2>Plan a meal for the whole group</h2>
        <p>Pick dishes, set the headcount, get one smart list.</p>
        <span class="btn btn-ember sm">Start planning ${I.arrow}</span></div>
        <div class="hero-art">${bonfireHero()}</div>
      </section>
      <section class="sec"><div class="sec-head"><h3>Last mehfil</h3>${state.lists.length > 1 ? `<button class="link" data-act="tab" data-v="lists">All ${state.lists.length}</button>` : ''}</div>
        ${last ? mehfil(last) : `<div class="ticket empty-t"><div class="t-top" style="align-items:center">${dhuvo('', 'wink').replace('<svg', '<svg width="56" height="64"')}<div><b class="t-title">No mehfil yet</b><p class="t-sub">The first one is always the best. Let’s plan it.</p></div></div>
          <div class="t-cut"></div><div class="t-bot"><button class="btn btn-ember sm" data-act="tab" data-v="plan">Plan a meal ${I.arrow}</button></div></div>`}
      </section>
      ${state.recipes.length ? `<section class="sec"><div class="sec-head"><h3>Mandal favourites</h3><button class="link" data-act="tab" data-v="recipes">All recipes</button></div>
        <div class="hscroll">${state.recipes.slice(0, 6).map(rcard).join('')}</div></section>` : ''}
      <p class="muted" style="text-align:center;font-size:13px;margin:24px 0 8px">Created by bhrugupandaya</p>
    </div>`;
  },
  recipes() {
    return `<div class="scroll">
      <span class="eyebrow">Our kitchen</span><h1 style="margin-top:8px">Recipes</h1>
      <p class="lead">${state.recipes.length} saved · each written for 4 people</p>
      <label class="search">${I.search}<input data-in="q" value="${esc(ui.q)}" placeholder="Search a dish or ingredient — try ‘ringan’" autocomplete="off"></label>
      <div class="grid" id="grid">${gridHTML()}</div>
    </div>
    <button class="fab" data-act="newRecipe" aria-label="Add recipe">${I.plus}</button>`;
  },
  recipe(v) {
    const r = recipeById(v.id); if (!r) return '';
    const cats = ['kirana', 'dairy', 'sabji'].filter(c => r.ings.some(g => g.cat === c));
    return `<div class="scroll" style="padding-bottom:calc(136px + var(--sab))">
      <div class="detail-hero" style="background:${ARTS[r.art]?.bg || '#FDF0D2'}">
        <div class="topbar"><button class="icon-btn clear" data-act="back" aria-label="Back">${I.back}</button><button class="icon-btn clear" data-act="editRecipe" data-id="${r.id}" aria-label="Edit">${I.edit}</button></div>
        ${r.photo ? `<img src="${r.photo}" alt="">` : dishSvg(r.art)}
      </div>
      <div class="sheet-body">
        <span class="pill">${I.people} Base recipe · 4 people</span>
        <h1 class="detail-title">${esc(r.name)}</h1>${r.gu ? `<div class="gu" style="font-size:16px;line-height:24px">${esc(r.gu)}</div>` : ''}
        <div class="catbar">${cats.map(c => `<span class="catchip" style="background:${CATS[c].bg};color:${CATS[c].c}">${catSvg(c)}${r.ings.filter(g => g.cat === c).length} ${CATS[c].label}</span>`).join('')}</div>
        ${cats.map(c => `<div class="group"><div class="group-head">${catSvg(c)}${CATS[c].label}<span>${CATS[c].gu}</span></div>
          ${r.ings.filter(g => g.cat === c).map(g => { const q = fmtIng(g); return `<div class="irow">${icoBox(g.name, c)}<div class="irow-main"><div class="irow-name">${esc(g.name)}</div>${g.brand ? `<div class="irow-sub">${esc(g.brand)}</div>` : ''}</div><div class="qty">${q.main}${q.sub ? `<small>${q.sub}</small>` : ''}</div></div>`; }).join('')}
        </div>`).join('')}
      </div>
    </div>
    <div class="bottom-bar"><button class="btn btn-ember block" data-act="planWith" data-id="${r.id}">${I.thali} Plan a meal with this</button></div>`;
  },
  plan() {
    const p = state.plan, sel = p.selected.map(recipeById).filter(Boolean), st = ui.planStep;
    const steps = ['Menu', 'People', 'Sweets', 'Review'];
    const head = `<span class="eyebrow">Plan a meal · Step ${st + 1} of 4</span>
      <div class="stepper">${steps.map((s, i) => `<button class="stp ${i < st ? 'done' : ''} ${i === st ? 'on' : ''}" data-act="goStep" data-v="${i}" ${i > st && !sel.length ? 'disabled' : ''}><i></i><span>${s}</span></button>`).join('')}</div>`;
    let body = '', bar = '';
    if (st === 0) {
      body = `<h1>What’s on the <em>menu</em>?</h1><p class="lead">Pick every dish you’re making. We’ll ask about people next.</p>
        ${state.recipes.length ? '' : `<div style="margin-top:24px">${empty('No recipes to pick yet', 'Save a recipe first, or add the 8 samples.', `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn btn-ember sm" data-act="newRecipe">Add a recipe</button><button class="btn btn-soft sm" data-act="addSamples">Add samples</button></div>`)}</div>`}
        <div class="pick-list" style="margin-top:24px">${state.recipes.map(r => `<button class="pick ${p.selected.includes(r.id) ? 'on' : ''}" data-act="toggleRecipe" data-id="${r.id}">${artBox(r)}<div class="pick-txt"><b>${esc(r.name)}</b>${r.gu ? `<div class="gu">${esc(r.gu)}</div>` : ''}</div><span class="check">${I.check}</span></button>`).join('')}</div>`;
      bar = stepBar(`${sel.length} dish${sel.length === 1 ? '' : 'es'} picked`, sel.length ? sel.map(r => r.name).join(', ') : 'Pick at least one dish', 'Next', 'nextStep', !sel.length);
    } else if (st === 1) {
      const items = buildItems(p).filter(i => i.cat !== 'sweets');
      const peek = items.filter(i => i.dim === 'mass').sort((a, b) => b.amount - a.amount).slice(0, 4);
      body = `<h1>How many <em>people</em>?</h1><p class="lead">Every recipe is saved for 4. We scale all ${sel.length} dish${sel.length === 1 ? '' : 'es'} to your count.</p>
        <div class="people-card" style="margin-top:24px">
          <button class="round" data-act="people" data-v="-1" aria-label="Fewer">${I.minus}</button>
          <div class="people-num"><input id="peopleIn" data-in="people" type="number" inputmode="numeric" min="2" max="1000" value="${p.people}" aria-label="Number of people"><span>people</span></div>
          <button class="round" data-act="people" data-v="1" aria-label="More">${I.plus}</button>
        </div>
        <div class="chips">${[5, 10, 25, 50, 100, 500].map(n => `<button class="chip ${p.people === n ? 'on' : ''}" data-act="setPeople" data-v="${n}">${n}</button>`).join('')}</div>
        <p class="hint">${I.scale}<span>${trim(p.people / 4)}× every recipe · any number from 2 to 1000</span></p>
        <div class="group" style="margin-top:24px"><div class="group-head">${I.spark}<span style="margin:0;font-size:15px;color:var(--ink)">A peek at your list</span><span>${items.length} items</span></div>
          ${peek.map(i => { const q = fmtItem(i, p.smart); return `<div class="irow">${icoBox(i.name, i.cat)}<div class="irow-main"><div class="irow-name">${esc(i.name)}</div></div><div class="qty">${q.main}</div></div>`; }).join('')}</div>`;
      bar = stepBar(`${p.people} people`, `${trim(p.people / 4)}× each recipe`, 'Next', 'nextStep');
    } else if (st === 2) {
      body = `<h1>Any <em>sweets</em>?</h1><p class="lead">Optional. Add the mithai you’ll buy ready-made. It gets its own section on the list.</p>
        <div class="sweet-box" style="margin-top:24px">
          ${p.sweets.map((s, i) => `<div class="srow"><button class="lrow-main" data-act="editSweet" data-i="${i}">${icoBox(s.name, 'sweets')}<div class="irow-main"><div class="irow-name">${esc(s.name)}</div></div><div class="qty">${trim(s.qty, 3)} ${s.unit}</div></button><button class="icon-btn" data-act="removeSweet" data-i="${i}" aria-label="Remove">${I.close}</button></div>`).join('')}
          <button class="add-dashed" data-act="addSweet">${I.plus} Add a sweet</button>
        </div>`;
      bar = stepBar(p.sweets.length ? `${p.sweets.length} sweet${p.sweets.length > 1 ? 's' : ''} added` : 'No sweets', p.sweets.length ? 'Looking good' : 'You can skip this step', p.sweets.length ? 'Next' : 'Skip', 'nextStep');
    } else {
      const items = buildItems(p);
      body = `<h1>Ready to <em>shop</em>?</h1><p class="lead">Check the plan, then we’ll write the list.</p>
        <div class="review">
          <div class="rv"><div class="rv-h"><b>Menu</b><button class="link" data-act="goStep" data-v="0">Edit</button></div>
            <div class="dish-chips" style="margin-top:8px">${sel.map(r => `<span class="dchip" style="background:var(--surface-2)">${artBox(r)}${esc(r.name)}</span>`).join('')}</div></div>
          <div class="rv"><div class="rv-h"><b>People</b><button class="link" data-act="goStep" data-v="1">Edit</button></div>
            <div class="rv-big">${p.people}<span>${trim(p.people / 4)}× each recipe</span></div></div>
          <div class="rv"><div class="rv-h"><b>Sweets</b><button class="link" data-act="goStep" data-v="2">${p.sweets.length ? 'Edit' : 'Add'}</button></div>
            <p class="muted" style="font-size:14px;line-height:20px;margin-top:8px">${p.sweets.length ? p.sweets.map(s => `${esc(s.name)} · ${trim(s.qty, 3)} ${s.unit}`).join('<br>') : 'None'}</p></div>
        </div>
        <button class="toggle-row" style="margin-top:16px" data-act="toggleSmart"><span class="ti">${I.spark}</span><span><b>Smart units</b><small>1500 g → 1.5 kg · packets → grams</small></span>${sw(p.smart)}</button>
        <div class="sec" style="margin-top:24px"><div class="sec-head"><h3>Your list will have</h3></div>
          <div class="lcard-cats" style="border:0;margin:0;padding:0;flex-wrap:wrap">${CAT_ORDER.filter(c => items.some(i => i.cat === c)).map(c => `<span class="lcat" style="background:${CATS[c].bg};color:${CATS[c].c};height:40px;padding:0 16px 0 8px">${catSvg(c)}${items.filter(i => i.cat === c).length} ${CATS[c].label}</span>`).join('')}</div></div>`;
      bar = stepBar(`${items.length} items`, `for ${p.people} people`, 'Make list', 'generate');
    }
    return `<div class="scroll tall-bottom">${head}${body}</div>${bar}`;
  },
  lists() {
    return `<div class="scroll">
      <span class="eyebrow">Shopping</span><h1 style="margin-top:8px">Lists</h1>
      <p class="lead">Every jaman you’ve planned. Each list stands on its own.</p>
      ${state.lists.length ? state.lists.map(lcard).join('') : `<div style="margin-top:24px">${empty('Nothing on the fire yet', 'Plan a meal and your first list will show up here.', `<button class="btn btn-ember sm" data-act="tab" data-v="plan">Plan a meal</button>`)}</div>`}
    </div>`;
  },
  list(v) {
    const l = listById(v.id); if (!l) return '';
    const d = fmtDate(l.created), home = l.items.filter(i => i.home).sort((a, b) => a.name.localeCompare(b.name));
    const cats = CAT_ORDER.filter(c => c !== 'sweets' || l.items.some(i => i.cat === 'sweets'));
    const row = (i, have) => { const q = fmtItem(i, l.smart); return `<div class="lrow ${have ? 'is-home' : ''}">
      <button class="lrow-main" data-act="editItem" data-id="${i.id}">${icoBox(i.name, i.cat)}<div class="irow-main"><div class="irow-name">${esc(i.name)}</div>${i.brand ? `<div class="irow-sub">${esc(i.brand)}</div>` : ''}</div><div class="qty">${q.main}${q.sub ? `<small>${q.sub}</small>` : ''}</div></button>
      <button class="home-btn ${have ? 'on' : ''}" data-act="toggleHome" data-id="${i.id}" aria-label="${have ? 'Need to buy' : 'Already have it at home'}">${have ? I.bag : I.house}<span>${have ? 'Need it' : 'Have it'}</span></button></div>`; };
    return `<div class="scroll" style="padding-bottom:calc(136px + var(--sab))">
      <div class="list-top">
        <div class="topbar"><button class="icon-btn" data-act="back" aria-label="Back">${I.back}</button><button class="icon-btn" data-act="deleteListAsk" data-id="${l.id}" aria-label="Delete list">${I.trash}</button></div>
        <span class="eyebrow">Shopping list · ${d.day} ${d.mon}</span>
        <h1>For <em>${l.people}</em> people</h1>
        <div class="dish-chips">${l.recipes.map((n, i) => `<span class="dchip">${artBox(l.arts?.[i] || { art: 'dal' })}${esc(n)}</span>`).join('')}</div>
        <div class="summary"><div class="sum"><b>${l.items.length - home.length}</b><span>to buy</span></div><div class="sum"><b>${home.length}</b><span>already at home</span></div></div>
        <button class="mini-toggle" data-act="listSmart">${I.spark}<span style="flex:1;text-align:left">Smart units</span>${sw(l.smart)}</button>
      </div>
      ${state.homeTip !== false ? `<div class="tip"><span class="tip-i">${I.house}</span><div><b>Already have something in the kitchen?</b><p>Tap <span class="kbd">${I.house}Have it</span> on that item. It moves to “Already at home” at the bottom and won’t be on the list you share.</p></div><button class="icon-btn" style="width:32px;height:32px;box-shadow:none;background:none" data-act="hideTip" aria-label="Got it">${I.close}</button></div>` : ''}
      <div class="note">${I.lock}<span>Edits here stay in this list. Your saved recipes don’t change.</span></div>
      ${cats.map(c => {
        const its = l.items.filter(i => i.cat === c && !i.home).sort((a, b) => a.name.localeCompare(b.name));
        const atHome = l.items.filter(i => i.cat === c && i.home).length;
        const closed = ui.closed[l.id + c];
        return `<section class="acc ${closed ? 'closed' : ''}">
          <button class="acc-head" data-act="toggleCat" data-v="${c}"><span class="cat-ico" style="background:${CATS[c].bg}">${catSvg(c)}</span>
            <span class="t"><b>${CATS[c].label}</b><span class="gu">${CATS[c].gu}</span></span><span class="acc-count">${its.length}</span><span class="chev">${I.chev}</span></button>
          <div class="acc-body"><div class="acc-inner">
            ${its.map(i => row(i, false)).join('')}
            ${!its.length && atHome ? `<div class="all-home">${I.check} Everything here is already at home</div>` : ''}
            <button class="add-row" data-act="addItem" data-cat="${c}">${I.plus} Add to ${CATS[c].label}</button>
          </div></div></section>`;
      }).join('')}
      ${l.items.some(i => i.cat === 'sweets') ? '' : `<button class="add-dashed" data-act="addItem" data-cat="sweets">${I.plus} Add a sweets section</button>`}
      ${home.length ? `<section class="acc home-acc ${ui.closed[l.id + 'home'] ? 'closed' : ''}">
        <button class="acc-head" data-act="toggleCat" data-v="home"><span class="cat-ico" style="background:var(--sabji-bg);color:var(--sabji)">${I.house}</span>
          <span class="t"><b>Already at home</b><span class="gu" style="font-family:inherit">Not on the list you share</span></span><span class="acc-count">${home.length}</span><span class="chev">${I.chev}</span></button>
        <div class="acc-body"><div class="acc-inner">${home.map(i => row(i, true)).join('')}</div></div></section>` : ''}
    </div>
    <div class="bottom-bar"><button class="btn btn-wa block" data-act="share">${I.chat} Share on WhatsApp</button></div>`;
  }
};
function gridHTML() {
  if (!state.recipes.length) return `<div style="grid-column:1/-1">${empty('No recipes yet', 'Add your mandal’s first recipe, or start with 8 sample Gujarati recipes and edit them.', `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn btn-ember sm" data-act="newRecipe">Add a recipe</button><button class="btn btn-soft sm" data-act="addSamples">Add samples</button></div>`)}</div>`;
  const q = ui.q.trim().toLowerCase();
  const rs = state.recipes.filter(r => !q || r.name.toLowerCase().includes(q) || (r.gu || '').includes(q) || r.ings.some(g => g.name.toLowerCase().includes(q)));
  if (!rs.length) return `<div style="grid-column:1/-1">${empty(`No match for “${esc(ui.q)}”`, 'Try a dish name or an ingredient like dahi, ringan or ghee.', `<button class="btn btn-ember sm" data-act="newRecipe">Add a new recipe</button>`)}</div>`;
  return rs.map(rcard).join('');
}

/* ---------- Editor ---------- */
function openEditor(id) {
  const r = id ? recipeById(id) : null;
  ui.editor = { id, d: r ? JSON.parse(JSON.stringify(r)) : { name: '', gu: '', art: 'dal', photo: '', ings: [] } };
  renderEditor();
  requestAnimationFrame(() => $('#editor').classList.add('open'));
}
function closeEditor() { $('#editor').classList.remove('open'); ui.editor = null; setTimeout(() => { if (!ui.editor) $('#editor').innerHTML = ''; }, 450); }
function renderEditor() {
  const E = ui.editor; if (!E) return;
  const d = E.d, el = $('#editor'), sc = el.querySelector('.scroll'), top = sc ? sc.scrollTop : 0;
  el.innerHTML = `<div class="editor-top"><button class="icon-btn" data-act="closeEditor" aria-label="Close">${I.close}</button><h3>${E.id ? 'Edit recipe' : 'New recipe'}</h3><button class="btn btn-ember sm" data-act="saveRecipe">Save</button></div>
  <div class="scroll">
    ${artBox(d, 'cover')}
    <div class="art-pick">${Object.keys(ARTS).map(k => `<button class="art art-sw ${!d.photo && d.art === k ? 'on' : ''}" style="background:${ARTS[k].bg}" data-act="pickArt" data-v="${k}" aria-label="${ARTS[k].label}">${dishSvg(k)}</button>`).join('')}
      <label class="art art-sw up ${d.photo ? 'on' : ''}" aria-label="Upload photo">${I.camera}<input type="file" accept="image/*" data-file="photo" hidden></label></div>
    <div class="field"><label>Recipe name</label><input class="inp" data-in="e.name" value="${esc(d.name)}" placeholder="e.g. Ringan no Olo"></div>
    <div class="field"><label>Gujarati name <span class="tag">Optional</span></label><input class="inp gu-in" data-in="e.gu" value="${esc(d.gu)}" placeholder="રીંગણ નો ઓળો"></div>
    <div class="base-note">${dhuvo()}<div><b>Write it for 4 people</b><p>We scale it to any crowd when you plan a meal.</p></div></div>
    <div class="sec" style="margin-top:32px"><div class="sec-head" style="margin-bottom:0"><h3>Ingredients</h3><span class="count">${d.ings.length}</span></div>
      ${d.ings.length ? `<div class="elist">${d.ings.map((g, i) => { const q = fmtIng(g); return `<div class="erow"><span class="cbar" style="background:${CATS[g.cat].c}"></span><button class="lrow-main" data-act="editIng" data-i="${i}">${icoBox(g.name, g.cat)}<div class="irow-main"><div class="irow-name">${esc(g.name)}</div><div class="irow-sub">${CATS[g.cat].label}${g.brand ? ' · ' + esc(g.brand) : ''}</div></div><div class="qty">${q.main}</div></button><button class="icon-btn" style="box-shadow:none;background:none" data-act="removeIng" data-i="${i}" aria-label="Remove">${I.close}</button></div>`; }).join('')}</div>` : ''}
      <button class="add-dashed" data-act="addIng">${I.plus} Add ingredient</button></div>
    ${E.id ? `<button class="btn btn-ghost-danger block" style="margin-top:32px" data-act="deleteRecipeAsk" data-id="${E.id}">${I.trash} Delete recipe</button>` : ''}
  </div>`;
  el.querySelector('.scroll').scrollTop = top;
}

/* ---------- Sheets ---------- */
function openSheet(s) { ui.sheet = s; renderSheet(); requestAnimationFrame(() => requestAnimationFrame(() => $('#sheetLayer').classList.add('open'))); }
function closeSheet() { $('#sheetLayer').classList.remove('open'); ui.sheet = null; setTimeout(() => { if (!ui.sheet) $('#sheet').innerHTML = ''; }, 420); }
function openIngSheet(o) {
  let d;
  if (o.mode === 'editor') d = o.index != null ? { ...ui.editor.d.ings[o.index] } : { name: '', qty: '', unit: 'g', cat: 'sabji', brand: '', approx: '' };
  else if (o.mode === 'sweet') d = o.index != null ? { ...state.plan.sweets[o.index] } : { name: '', qty: '', unit: 'kg', cat: 'sweets', brand: '' };
  else {
    const it = o.itemId && listById(o.listId).items.find(i => i.id === o.itemId);
    d = it ? { name: it.name, qty: editQty(it), unit: it.orig, cat: it.cat, brand: it.brand, approx: it.approx || '' } : { name: '', qty: '', unit: o.cat === 'sweets' ? 'kg' : 'g', cat: o.cat, brand: '', approx: '' };
  }
  openSheet({ type: 'ing', ...o, d });
}
function suggHTML() {
  const s = ui.sheet, q = s.d.name.trim().toLowerCase();
  if (s.d.cat === 'sweets') {
    const ps = SWEET_PRESETS.filter(n => !q || n.toLowerCase().includes(q));
    return ps.length ? `<div class="sugg-lbl">Popular sweets</div><div class="sugg">${ps.map(n => `<button class="sg" data-act="pickSweet" data-name="${esc(n)}">${ingSvg(n, 'sweets')}${n}</button>`).join('')}</div>` : '';
  }
  const ks = known().filter(k => !q || k.name.toLowerCase().includes(q)).filter(k => k.name.toLowerCase() !== q).slice(0, 10);
  return ks.length ? `<div class="sugg-lbl">${q ? 'Matches' : 'Used before'} · tap to fill</div><div class="sugg">${ks.map(k => `<button class="sg" data-act="pickKnown" data-name="${esc(k.name)}">${ingSvg(k.name, k.cat)}${esc(k.name)}</button>`).join('')}</div>` : '';
}
const SHEETS = {
  me() {
    const st = syncState === 'demo' ? ['demo', 'Demo mode: saved on this phone only'] : syncState === 'error' ? ['error', 'Can’t reach the mandal right now'] : ['ok', 'Live: everyone sees changes instantly'];
    const hasSamples = state.recipes.some(r => r.name === 'Ringan no Olo');
    return `<div class="sheet-head"><h2>Your mandal</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">${I.close}</button></div>
      <div class="me-card"><span class="avatar lg">${esc((state.name || '?').trim().charAt(0).toUpperCase() || '?')}</span><div><b>${esc(state.name || 'You')}</b><p class="sync ${st[0]}"><i></i>${st[1]}</p></div></div>
      <div class="field"><label>Your name</label><input class="inp" data-in="m.name" value="${esc(state.name)}" placeholder="e.g. Kaushal"></div>
      ${hasSamples ? '' : `<button class="toggle-row" style="margin-top:24px" data-act="addSamples"><span class="ti">${I.book}</span><span><b>Add 8 sample recipes</b><small>Olo, Adad dal, Rotla, Kadhi and more. Edit them freely.</small></span></button>`}
      ${Store.live && state.code ? `<button class="btn btn-ghost-danger block" style="margin-top:24px" data-act="leave">Leave the mandal on this phone</button>` : ''}
      <div class="sheet-actions"><button class="btn btn-ember" data-act="saveMe">Done</button></div>`;
  },
  ing() {
    const s = ui.sheet, d = s.d, isPkt = DIM[d.unit] === 'pkt';
    const editing = s.index != null || s.itemId;
    const title = s.mode === 'sweet' ? (editing ? 'Edit sweet' : 'Add a sweet') : s.mode === 'list' ? (editing ? 'Edit item' : 'Add item') : (editing ? 'Edit ingredient' : 'Add ingredient');
    const cats = s.mode === 'list' ? CAT_ORDER : s.mode === 'editor' ? ['kirana', 'dairy', 'sabji'] : [];
    const units = d.cat === 'sweets' ? SWEET_UNITS : UNITS;
    const qtyTag = s.mode === 'editor' ? 'For 4 people' : s.mode === 'sweet' ? 'Total for the meal' : 'This list only';
    return `<div class="sheet-head"><h2>${title}</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">${I.close}</button></div>
      <div class="field"><label>Name</label><div class="inp-wrap"><span class="ico" id="ingPrev">${ingSvg(d.name, d.cat)}</span><input class="inp" data-in="s.name" value="${esc(d.name)}" placeholder="${d.cat === 'sweets' ? 'e.g. Kaju Katli' : 'e.g. Ringan, Haldi, Dahi'}" autocomplete="off"></div></div>
      <div id="sugg">${suggHTML()}</div>
      ${cats.length ? `<div class="field"><label>Category</label><div class="seg ${cats.length === 4 ? 'four' : ''}">${cats.map(c => `<button class="${d.cat === c ? 'on' : ''}" data-act="setCat" data-v="${c}">${catSvg(c)}${CATS[c].label}</button>`).join('')}</div></div>` : ''}
      <div class="field"><label>${isPkt ? 'How many packets' : 'Quantity'} <span class="tag">${qtyTag}</span></label>
        <input class="inp" data-in="s.qty" type="number" inputmode="decimal" min="0" step="any" value="${esc(d.qty)}" placeholder="0">
        <div class="units">${units.map(([k, l]) => `<button class="chip ${d.unit === k ? 'on' : ''}" data-act="setUnit" data-v="${k}">${l}</button>`).join('')}</div></div>
      ${isPkt ? `<div class="field"><label>Approx. weight per packet <span class="tag">Optional</span></label><div class="inp-wrap"><input class="inp" style="padding-left:16px" data-in="s.approx" type="number" inputmode="decimal" value="${esc(d.approx)}" placeholder="e.g. 50"><span class="suf">g</span></div></div>` : ''}
      ${d.cat !== 'sweets' || s.mode === 'list' ? `<div class="field"><label>Brand <span class="tag">Optional</span></label><input class="inp" data-in="s.brand" value="${esc(d.brand)}" placeholder="e.g. Ramdev, Amul"></div>` : ''}
      <div class="sheet-actions">${editing && s.mode !== 'sweet' ? `<button class="btn btn-ghost-danger" style="flex:0 0 auto" data-act="deleteIng" aria-label="Delete">${I.trash}</button>` : ''}<button class="btn btn-ember" data-act="saveIng">${editing ? 'Save changes' : 'Add'}</button></div>`;
  },
  share() {
    const l = listById(ui.sheet.listId), text = shareText(l);
    const html = esc(text).replace(/\*(.+?)\*/g, '<b>$1</b>').replace(/_(.+?)_/g, '<i>$1</i>');
    return `<div class="sheet-head"><h2>Preview message</h2><button class="icon-btn" data-act="closeSheet" aria-label="Close">${I.close}</button></div>
      <p class="lead" style="margin-top:8px">Items under “Already at home” aren’t in the list. They’re named once at the end so nobody buys them twice.</p>
      <div class="wa-bg"><div class="bubble"><pre>${html}</pre><span class="tm">9:41 ✓✓</span></div></div>
      <div class="sheet-actions"><button class="btn btn-soft" data-act="copyText">${I.copy} Copy</button>
      <a class="btn btn-wa" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">${I.chat} WhatsApp</a></div>`;
  },
  confirm() {
    const s = ui.sheet;
    return `<div style="display:flex;flex-direction:column;align-items:center;text-align:center">${dhuvo('', 'happy').replace('<svg', '<svg width="72" height="84"')}
      <h2 style="margin-top:16px">${s.title}</h2><p class="lead">${s.body}</p></div>
      <div class="sheet-actions"><button class="btn btn-soft" data-act="closeSheet">Keep it</button><button class="btn btn-danger" data-act="confirmDelete">Delete</button></div>`;
  },
};
function renderSheet() { if (!ui.sheet) return; $('#sheet').innerHTML = `<div class="grab"></div>${SHEETS[ui.sheet.type]()}`; }

function saveIng() {
  const s = ui.sheet, d = s.d, name = d.name.trim(), qty = +d.qty;
  if (!name || !(qty > 0)) { toast('Add a name and a quantity', 'wink'); return; }
  const clean = { name, qty, unit: d.unit, cat: d.cat, brand: (d.brand || '').trim(), approx: DIM[d.unit] === 'pkt' && +d.approx ? +d.approx : '' };
  if (s.mode === 'editor') {
    const ings = ui.editor.d.ings;
    if (s.index != null) ings[s.index] = { ...ings[s.index], ...clean }; else ings.push({ id: uid(), ...clean });
    closeSheet(); renderEditor();
  } else if (s.mode === 'sweet') {
    const sw = { id: uid(), name, qty, unit: d.unit };
    if (s.index != null) state.plan.sweets[s.index] = sw; else state.plan.sweets.push(sw);
    save(); closeSheet(); render();
  } else {
    const l = listById(s.listId);
    const vals = { name, cat: d.cat, dim: DIM[d.unit], price: PRICE[d.unit] || 0, amount: toBase(qty, d.unit), orig: d.unit, approx: clean.approx || 0, brand: clean.brand };
    let it;
    if (s.itemId) { it = l.items.find(i => i.id === s.itemId); Object.assign(it, vals); } else { it = { id: uid(), home: false, ...vals }; l.items.push(it); }
    sync('dm_set_item', { p_list_id: l.id, p_item: it }, `${s.itemId ? 'edited' : 'added'} ${it.name} on the list`); closeSheet(); render(); toast(s.itemId ? 'Item updated' : 'Added to list', 'happy');
  }
}

/* ---------- Actions ---------- */
function setPeople(n) { n = Math.round(+n || 0); state.plan.people = Math.max(2, Math.min(1000, n)); save(); render(); }
function saveRecipe() {
  const E = ui.editor, d = E.d;
  if (!d.name.trim()) { toast('Give the recipe a name', 'wink'); return; }
  if (!d.ings.length) { toast('Add at least one ingredient', 'wink'); return; }
  d.name = d.name.trim(); d.gu = (d.gu || '').trim();
  if (E.id) { const i = state.recipes.findIndex(r => r.id === E.id); state.recipes[i] = d; }
  else { d.id = uid(); state.recipes.unshift(d); }
  sync('dm_upsert_recipe', { p_recipe: d }, `${E.id ? 'updated' : 'added'} ${d.name}`); closeEditor(); render(); toast('Recipe saved', 'happy');
}
async function copyText() {
  const t = shareText(listById(ui.sheet.listId));
  try { await navigator.clipboard.writeText(t); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) { } ta.remove(); }
  toast('Copied — paste it anywhere', 'happy');
}
const ACT = {
  tab: d => { if (d.v === 'plan' && ui.tab !== 'plan') ui.planStep = 0; ui.tab = d.v; ui.stack = []; render(); },
  back: () => { ui.stack.pop(); render(); },
  openRecipe: d => { ui.stack.push({ screen: 'recipe', id: d.id }); render(); },
  openList: d => { ui.stack.push({ screen: 'list', id: d.id }); render(); },
  newRecipe: () => openEditor(null),
  editRecipe: d => openEditor(d.id),
  closeEditor, saveRecipe,
  pickArt: d => { ui.editor.d.art = d.v; ui.editor.d.photo = ''; renderEditor(); },
  addIng: () => openIngSheet({ mode: 'editor' }),
  editIng: d => openIngSheet({ mode: 'editor', index: +d.i }),
  removeIng: d => { ui.editor.d.ings.splice(+d.i, 1); renderEditor(); },
  pickKnown: d => { const k = known().find(x => x.name === d.name); if (!k) return; Object.assign(ui.sheet.d, { name: k.name, cat: ui.sheet.mode === 'list' && ui.sheet.d.cat === 'sweets' ? k.cat : k.cat, unit: k.unit, brand: k.brand || '', approx: k.approx || '' }); renderSheet(); },
  pickSweet: d => { ui.sheet.d.name = d.name; renderSheet(); },
  setCat: d => { const s = ui.sheet.d; s.cat = d.v; if (d.v === 'sweets' && !SWEET_UNITS.some(u => u[0] === s.unit)) s.unit = 'kg'; if (d.v !== 'sweets' && s.unit === 'box') s.unit = 'g'; renderSheet(); },
  setUnit: d => { ui.sheet.d.unit = d.v; renderSheet(); },
  saveIng,
  deleteIng: () => {
    const s = ui.sheet;
    if (s.mode === 'editor') { ui.editor.d.ings.splice(s.index, 1); closeSheet(); renderEditor(); }
    else { const l = listById(s.listId); l.items = l.items.filter(i => i.id !== s.itemId); sync('dm_delete_item', { p_list_id: l.id, p_item_id: s.itemId }, 'removed an item from a list'); closeSheet(); render(); toast('Removed from list', 'wink'); }
  },
  closeSheet,
  toggleRecipe: d => { const s = state.plan.selected, i = s.indexOf(d.id); i < 0 ? s.push(d.id) : s.splice(i, 1); save(); render(); },
  people: d => setPeople(state.plan.people + +d.v),
  setPeople: d => setPeople(d.v),
  addSweet: () => openIngSheet({ mode: 'sweet' }),
  editSweet: d => openIngSheet({ mode: 'sweet', index: +d.i }),
  removeSweet: d => { state.plan.sweets.splice(+d.i, 1); save(); render(); },
  toggleSmart: () => { state.plan.smart = !state.plan.smart; save(); render(); },
  generate,
  quip: (d, t) => nextQuip(t),
  repeatList: d => {
    const l = listById(d.id), p = state.plan;
    p.selected = (l.recipeIds || l.recipes.map(n => state.recipes.find(r => r.name === n)?.id)).filter(id => id && recipeById(id));
    p.people = l.people; p.smart = l.smart;
    p.sweets = l.items.filter(i => i.cat === 'sweets').map(i => ({ id: uid(), name: i.name, qty: editQty(i), unit: i.orig }));
    save(); ui.tab = 'plan'; ui.stack = []; ui.planStep = 3; ui.dir = 1; render(); toast('Same jaman, loaded. Change anything.', 'happy');
  },
  nextStep: () => { if (!state.plan.selected.filter(recipeById).length) return; ui.dir = 1; ui.planStep = Math.min(3, ui.planStep + 1); render(); },
  prevStep: () => { ui.dir = -1; ui.planStep = Math.max(0, ui.planStep - 1); render(); },
  goStep: d => { const v = +d.v; if (v > ui.planStep && !state.plan.selected.filter(recipeById).length) return; ui.dir = v < ui.planStep ? -1 : 1; ui.planStep = v; render(); },
  hideTip: () => { state.homeTip = false; save(); render(); },
  toggleCat: (d, t) => { const id = currentView().id; ui.closed[id + d.v] = !ui.closed[id + d.v]; t.closest('.acc').classList.toggle('closed'); },
  toggleHome: d => { const l = listById(currentView().id), it = l.items.find(i => i.id === d.id); it.home = !it.home; sync('dm_set_item', { p_list_id: l.id, p_item: it }, it.home ? `has ${it.name} at home` : `needs ${it.name} after all`); render(); toast(it.home ? `${it.name} moved to At home` : `${it.name} is back on the list`, it.home ? 'wink' : 'happy'); },
  editItem: d => openIngSheet({ mode: 'list', listId: currentView().id, itemId: d.id }),
  addItem: d => openIngSheet({ mode: 'list', listId: currentView().id, cat: d.cat }),
  listSmart: () => { const l = listById(currentView().id); l.smart = !l.smart; sync('dm_set_list_smart', { p_list_id: l.id, p_smart: l.smart }); render(); },
  share: () => openSheet({ type: 'share', listId: currentView().id }),
  copyText,
  deleteRecipeAsk: d => openSheet({ type: 'confirm', what: 'recipe', id: d.id, title: 'Delete this recipe?', body: 'Lists you already made keep their items. This only removes the saved recipe.' }),
  deleteListAsk: d => openSheet({ type: 'confirm', what: 'list', id: d.id, title: 'Delete this list?', body: 'The list goes away for good. Your recipes stay as they are.' }),
  confirmDelete: () => {
    const s = ui.sheet;
    if (s.what === 'recipe') {
      state.recipes = state.recipes.filter(r => r.id !== s.id); state.plan.selected = state.plan.selected.filter(x => x !== s.id);
      if (ui.editor) closeEditor(); ui.stack = ui.stack.filter(v => v.id !== s.id);
      sync('dm_delete_recipe', { p_id: s.id }, 'deleted a recipe');
    } else { state.lists = state.lists.filter(l => l.id !== s.id); ui.stack = ui.stack.filter(v => v.id !== s.id); sync('dm_delete_list', { p_id: s.id }, 'deleted a list'); }
    closeSheet(); render(); toast('Deleted', 'wink');
  },
  planWith: d => { if (!state.plan.selected.includes(d.id)) state.plan.selected.push(d.id); save(); ui.stack = []; ui.tab = 'plan'; ui.planStep = 0; render(); toast('Added to your plan', 'happy'); },
  startApp: () => { state.seenIntro = true; save(); const el = $('#intro'); el.classList.add('out'); setTimeout(() => el.classList.add('hidden'), 450); if (Store.live && !state.code) showGate(); },
  replayIntro: () => { const el = $('#intro'); el.classList.remove('hidden'); requestAnimationFrame(() => el.classList.remove('out')); },
  enterGate,
  openMe: () => openSheet({ type: 'me', name: state.name }),
  saveMe: () => { const n = (ui.sheet.name || '').trim(); if (n) state.name = n; save(); closeSheet(); render(); },
  leave: () => leave(),
  addSamples: () => {
    const rs = seedRecipes(); state.recipes = [...rs, ...state.recipes];
    sync('dm_upsert_recipes', { p_recipes: rs }, 'added 8 sample recipes');
    if (ui.sheet) closeSheet(); render(); toast('8 sample recipes added', 'happy');
  },
};
const INP = {
  'm.name': v => { ui.sheet.name = v; },
  q: v => { ui.q = v; $('#grid').innerHTML = gridHTML(); },
  people: () => { },
  'e.name': v => { ui.editor.d.name = v; },
  'e.gu': v => { ui.editor.d.gu = v; },
  's.name': v => { ui.sheet.d.name = v; $('#sugg').innerHTML = suggHTML(); $('#ingPrev').innerHTML = ingSvg(v, ui.sheet.d.cat); },
  's.qty': v => { ui.sheet.d.qty = v; },
  's.approx': v => { ui.sheet.d.approx = v; },
  's.brand': v => { ui.sheet.d.brand = v; },
};

/* ---------- Render ---------- */
let lastKey = '';
const scrollMem = {};
const currentView = () => ui.stack[ui.stack.length - 1] || { screen: ui.tab };
function render() {
  const v = currentView(), key = v.screen + (v.id || '') + (v.screen === 'plan' ? ui.planStep : ''), el = $('#view');
  const sc = el.querySelector('.scroll'); if (sc && lastKey) scrollMem[lastKey] = sc.scrollTop;
  el.innerHTML = VIEWS[v.screen](v);
  if (key !== lastKey) { el.classList.remove('push', 'pull', 'fade'); void el.offsetWidth; const stepMove = v.screen === 'plan' && lastKey.startsWith('plan'); el.classList.add(stepMove ? (ui.dir < 0 ? 'pull' : 'push') : ui.stack.length ? 'push' : 'fade'); }
  const ns = el.querySelector('.scroll'); if (ns) ns.scrollTop = key === lastKey ? (scrollMem[key] || 0) : 0;
  lastKey = key;
  $('.status').style.setProperty('--sb', v.screen === 'recipe' ? 'transparent' : v.screen === 'list' ? '#FFDDC2' : 'var(--bg)');
  $('#nav').classList.toggle('hide', ui.stack.length > 0);
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('on', !ui.stack.length && b.dataset.v === ui.tab));
}
let toastT;
function toast(msg, face = 'happy') {
  const t = $('#toast');
  t.innerHTML = `${dhuvo('', face).replace('<svg', '<svg width="24" height="28"')}<span>${esc(msg)}</span>`;
  t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  if (e.target.id === 'scrim') { closeSheet(); return; }
  const t = e.target.closest('[data-act]'); if (!t) return;
  const f = ACT[t.dataset.act]; if (f) { e.preventDefault(); f(t.dataset, t, e); }
});
document.addEventListener('input', e => { const k = e.target.dataset.in; if (k && INP[k]) INP[k](e.target.value, e.target); });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.in === 'people') setPeople(t.value);
  if (t.dataset.file === 'photo' && t.files[0]) {
    const fr = new FileReader();
    fr.onload = () => { const img = new Image(); img.onload = () => {
      const m = 640, s = Math.min(1, m / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      ui.editor.d.photo = c.toDataURL('image/jpeg', .82); renderEditor();
    }; img.src = fr.result; };
    fr.readAsDataURL(t.files[0]);
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'peopleIn') e.target.blur(); if (e.key === 'Escape' && ui.sheet) closeSheet(); });

function nextQuip(t = document.querySelector('.quip')) {
  if (!t) return; ui.quip++;
  const g = t.querySelector('.q-g'); g.classList.add('out');
  setTimeout(() => { g.textContent = QUIPS[ui.quip % QUIPS.length][0]; g.classList.remove('out'); }, 300);
}
setInterval(() => { if (!document.hidden && currentView().screen === 'home' && !ui.sheet && !ui.editor) nextQuip(); }, 4000);

/* ---------- Boot ---------- */
$('#nav').innerHTML = [['home', 'Home', I.home], ['recipes', 'Recipes', I.book], ['plan', 'Plan', I.thali], ['lists', 'Lists', I.bag]]
  .map(([k, l, ic]) => `<button class="nav-btn ${k === 'plan' ? 'plan' : ''}" data-act="tab" data-v="${k}">${ic}<span>${l}</span></button>`).join('');
$('#intro').innerHTML = `${BLOBS}<div class="im">${dhuvo()}</div>
  <h1 class="display">Dhuvada<br><em>Mandal</em></h1><div class="gu">ધુવાડા મંડળ</div>
  <p class="lead">All our recipes in one place. Pick the dishes, say how many are coming, and the shopping list writes itself.</p>
  <div class="feats">
    <div class="feat">${icoBox('', 'sabji')}<span>Save every mandal recipe, made for 4</span></div>
    <div class="feat"><div class="ico">${I.people}</div><span>Scale it for anywhere from 2 to 1000 people</span></div>
    <div class="feat"><div class="ico" style="color:var(--wa)">${I.chat}</div><span>Send the list on WhatsApp in one tap</span></div>
  </div>
  <button class="btn btn-ember block" data-act="startApp">Light the fire ${I.arrow}</button>`;
if (state.seenIntro) $('#intro').classList.add('hidden', 'out');
render();
if (Store.live) {
  if (AUTO_CODE && state.code && state.code !== AUTO_CODE) { state.code = AUTO_CODE; save(); }
  if (state.code) connectLive(); else if (state.seenIntro) showGate();
  setInterval(() => { if (!document.hidden) refresh(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  window.addEventListener('online', () => refresh());
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => { });
