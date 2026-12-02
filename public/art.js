/* =========================================================
   Dhuvada Mandal — hand-drawn icon & illustration kit
   Every icon here is custom SVG, drawn for this app.
   ========================================================= */

/* ---- UI line icons (24 grid, 1.8 stroke, round caps) ---- */
const L = (d, sw = 1.8) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I = {
  home: L('<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V19a1 1 0 0 0 1 1H10v-5a2 2 0 0 1 4 0v5h3.5a1 1 0 0 0 1-1V9.5"/>'),
  book: L('<path d="M12 6.5C10.5 5 8 4.5 4 4.5v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-14c-4 0-6.5.5-8 2z"/><path d="M12 6.5v14"/><path d="M15.5 4.8v4.7l1.5-1 1.5 1V4.6"/>'),
  thali: L('<circle cx="12" cy="12" r="9"/><circle cx="8.6" cy="9.8" r="2.1"/><circle cx="15.4" cy="9.8" r="2.1"/><circle cx="12" cy="15.6" r="2.1"/>'),
  bag: L('<path d="M5 8.5h14l-1.2 11a1.5 1.5 0 0 1-1.5 1.4H7.7a1.5 1.5 0 0 1-1.5-1.4z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/><path d="m9.4 14.6 1.9 1.9 3.4-3.6"/>'),
  search: L('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
  plus: L('<path d="M12 5v14M5 12h14"/>', 2.2),
  minus: L('<path d="M5 12h14"/>', 2.2),
  close: L('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', 2),
  back: L('<path d="M14.5 5.5 8 12l6.5 6.5"/>', 2.2),
  chev: L('<path d="m6 9.5 6 6 6-6"/>', 2.2),
  arrow: L('<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>', 2.2),
  edit: L('<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>'),
  trash: L('<path d="M4.5 7h15M10 11v6M14 11v6M6.5 7l.9 12a2 2 0 0 0 2 1.9h5.2a2 2 0 0 0 2-1.9l.9-12M9.5 7V4.5h5V7"/>'),
  chat: L('<path d="M4 20l1.3-4A8 8 0 1 1 8.5 19z"/><path d="M8.8 9.6c.4 2.2 2.6 4.4 5 5l1.2-1.3 1.8.8"/>'),
  copy: L('<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="3"/><path d="M15.5 8.5V6.5a2.5 2.5 0 0 0-2.5-2.5H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2"/>'),
  check: L('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 2.8),
  people: L('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.3 2.8-5.2 5.5-5.2s4.9 1.9 5.5 5.2"/><circle cx="16.8" cy="9" r="2.5"/><path d="M16 14.3c2.5-.2 4.3 1.4 4.8 4.2"/>'),
  spark: L('<path d="M11 3.5c.7 4.6 2.5 6.4 7 7-4.5.7-6.3 2.5-7 7-.7-4.5-2.5-6.3-7-7 4.5-.6 6.3-2.4 7-7z"/><path d="M18.5 15.5c.2 1.5.9 2.2 2.4 2.4-1.5.2-2.2.9-2.4 2.4-.2-1.5-.9-2.2-2.4-2.4 1.5-.2 2.2-.9 2.4-2.4z"/>'),
  lock: L('<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/>'),
  house: L('<path d="M4 11 12 4.5l8 6.5"/><path d="M6 9.5V20h12V9.5"/><path d="m9.4 14.6 1.9 1.9 3.3-3.5"/>'),
  camera: L('<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2L9 5h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/>'),
  scale: L('<path d="M12 4v16M7 20h10"/><path d="M5 8h14"/><path d="M5 8l-2.5 6a2.5 2.5 0 0 0 5 0zM19 8l-2.5 6a2.5 2.5 0 0 0 5 0z"/>'),
};
const STATUS_ICONS = `<span class="ic"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="currentColor"/><rect x="10" y="3" width="3" height="9" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.4 1.4a4.5 4.5 0 0 0-6.4 0zM1.2 4.6a9.6 9.6 0 0 1 13.6 0l-1.4 1.4a7.6 7.6 0 0 0-10.8 0z" fill="currentColor"/></svg><svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="19" height="8" rx="2" fill="currentColor"/><rect x="24" y="4" width="1.5" height="4" rx=".75" fill="currentColor" opacity=".4"/></svg></span>`;

/* ---- Mascot: "Dhuvo", the little bonfire of the mandal ---- */
function dhuvoG(face = 'happy') {
  const eyes = face === 'wink'
    ? `<path d="M48.5 86q3-3.5 6 0" stroke="#2A1717" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse class="blink" cx="69" cy="86" rx="3" ry="4" fill="#2A1717"/>`
    : `<ellipse class="blink" cx="51" cy="86" rx="3" ry="4" fill="#2A1717"/><ellipse class="blink" cx="69" cy="86" rx="3" ry="4" fill="#2A1717"/>`;
  return `
  <g stroke="#D8CCC2" stroke-width="5" fill="none" stroke-linecap="round">
    <path class="smoke" d="M62 24c-7-5 5-9-1-16"/>
    <path class="smoke d2" d="M72 30c-6-4 4-8-1-13"/>
  </g>
  <ellipse cx="60" cy="132" rx="38" ry="5" fill="#3A2318" opacity=".1"/>
  <rect x="22" y="112" width="76" height="14" rx="7" fill="#8A5532" transform="rotate(-9 60 119)"/>
  <rect x="22" y="112" width="76" height="14" rx="7" fill="#6E4126" transform="rotate(9 60 119)"/>
  <circle cx="28" cy="116" r="4" fill="#B57A4D"/><circle cx="92" cy="116" r="4" fill="#9A6440"/>
  <g class="flick">
    <path d="M60 28c7 14 31 26 31 55a31 31 0 0 1-62 0c0-15 8-23 14-31 2 8 6 12 10 12-2-13 0-24 7-36z" fill="#F7712A"/>
    <path d="M76 50c8 8 15 18 15 33a31 31 0 0 1-12 25c6-8 6-18 2-28-2-6-5-12-5-30z" fill="#E4581A" opacity=".9"/>
    <path d="M60 62c7 9 19 15 19 30a19 19 0 0 1-38 0c0-13 11-20 19-30z" fill="#FFC94D"/>
  </g>
  ${eyes}
  <path d="M54 95q6 6 12 0" stroke="#2A1717" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <circle cx="44" cy="94" r="4" fill="#FF8E6E" opacity=".65"/><circle cx="76" cy="94" r="4" fill="#FF8E6E" opacity=".65"/>`;
}
const dhuvo = (cls = '', face) => `<svg class="${cls}" viewBox="0 0 120 140" aria-hidden="true">${dhuvoG(face)}</svg>`;

function bonfireHero() {
  const sparks = [[30,96,0],[132,78,.6],[46,60,1.2],[118,52,1.8],[86,40,.9],[20,70,2.1]]
    .map(([x,y,d]) => `<circle class="spark" cx="${x}" cy="${y}" r="${2 + (x % 3) * .6}" fill="#FFC94D" style="animation-delay:${d}s"/>`).join('');
  return `<svg viewBox="0 0 168 184" aria-hidden="true">
    <ellipse cx="88" cy="170" rx="72" ry="14" fill="#FF8A3D" opacity=".35"/>
    ${sparks}
    <g transform="translate(20 34) scale(1.15)">${dhuvoG('wink')}</g>
  </svg>`;
}

/* ---- Category icons (48 grid) ---- */
const CAT_SVG = {
  kirana: `<svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="26" r="19" fill="#9AA3AD"/><circle cx="24" cy="24" r="19" fill="#DCE1E6"/><circle cx="24" cy="24" r="16" fill="#BEC6CE"/>
    <circle cx="24" cy="24" r="4.4" fill="#F5EFE6"/>
    <circle cx="33.4" cy="24" r="4.4" fill="#F2C230"/><circle cx="28.7" cy="32.1" r="4.4" fill="#D9452B"/>
    <circle cx="19.3" cy="32.1" r="4.4" fill="#8B6A43"/><circle cx="14.6" cy="24" r="4.4" fill="#3A2E2A"/>
    <circle cx="19.3" cy="15.9" r="4.4" fill="#9BAF5A"/><circle cx="28.7" cy="15.9" r="4.4" fill="#C2662E"/>
    <path d="M10 17a16 16 0 0 1 9-8" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/></svg>`,
  dairy: `<svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M14 9h11v6l4 6v19a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V21l4-6z" fill="#fff" stroke="#B9D6EC" stroke-width="1.6"/>
    <rect x="13" y="5" width="13" height="6" rx="2" fill="#3F8FC4"/>
    <rect x="10.8" y="25" width="17.4" height="10" fill="#DCEEFA"/>
    <path d="M19.5 27c2 2.6 3 3.8 3 5a3 3 0 0 1-6 0c0-1.2 1-2.4 3-5z" fill="#3F8FC4"/>
    <path d="M30 32c0-4 2-6 6-6s6 2 6 6v4a6 6 0 0 1-12 0z" fill="#C8643B"/>
    <ellipse cx="36" cy="27" rx="5.2" ry="2" fill="#A9502E"/><ellipse cx="36" cy="27" rx="4" ry="1.4" fill="#FBF7F0"/>
    <path d="M32.5 36h7" stroke="#E79A70" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  sabji: `<svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M10 22c4-12 24-12 28 0" stroke="#A86E35" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M27 9c5 3 6 9 3 14l-9 1c-2-5 1-13 6-15z" fill="#5B3A7A"/><path d="M27 9c2-2 5-2 6 0l-3 2z" fill="#4F9A45"/>
    <circle cx="16" cy="20" r="6" fill="#E5483A"/><path d="M16 14l1.4 1.8 2-.6-.8 1.8-2.6.4-2.6-.4-.8-1.8 2 .6z" fill="#4F9A45"/>
    <path d="M34 22c2-6 6-9 9-9" stroke="#3E8A3A" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M7 22h34l-4 16a4 4 0 0 1-4 3H15a4 4 0 0 1-4-3z" fill="#C98A4B"/>
    <path d="M9 28h30M10 33h28" stroke="#A86E35" stroke-width="1.8"/><path d="M17 22v19M24 22v19M31 22v19" stroke="#A86E35" stroke-width="1.4" opacity=".55"/></svg>`,
  sweets: `<svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M10 12h28l3 10H7z" fill="#F7A7BA"/>
    <path d="M7 22h34v15a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4z" fill="#D4577A"/>
    <path d="M7 27h34" stroke="#F2C14E" stroke-width="2.4"/>
    <path d="M13 21l5-5 5 5-5 5z" fill="#F2E8D6" stroke="#fff" stroke-width="1"/>
    <path d="M23 21l5-5 5 5-5 5z" fill="#EFE3CF" stroke="#fff" stroke-width="1"/>
    <circle cx="37" cy="18" r="4.2" fill="#F2A23A"/><circle cx="36" cy="17" r="1" fill="#fff" opacity=".6"/></svg>`,
};
const catSvg = c => CAT_SVG[c] || CAT_SVG.kirana;

/* ---- Ingredient icons (48 grid) ---- */
const S = inner => `<svg viewBox="0 0 48 48" aria-hidden="true">${inner}</svg>`;
const pkt = (c, stroke = '') => S(`<path d="M13 12l2.75-3 2.75 3 2.75-3 2.75 3 2.75-3 2.75 3 2.75-3 2.75 3V38a3 3 0 0 1-3 3H16a3 3 0 0 1-3-3z" fill="${c}" ${stroke ? `stroke="${stroke}" stroke-width="1.5"` : ''}/><rect x="13" y="16" width="22" height="3" fill="#000" opacity=".12"/><circle cx="24" cy="29" r="6.5" fill="#fff" opacity=".9"/><circle cx="24" cy="29" r="3.6" fill="${c}" ${stroke ? `stroke="${stroke}"` : ''}/><path d="M17 23v12" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>`);
const sack = g => S(`<path d="M15 14c-4 6-6 12-6 18 0 6 5 10 15 10s15-4 15-10c0-6-2-12-6-18z" fill="#D9B27C"/><ellipse cx="24" cy="14" rx="9" ry="3" fill="#B98A50"/><ellipse cx="24" cy="14" rx="7" ry="2" fill="${g}"/><path d="M14.5 17.5c6 2 13 2 19 0" stroke="#8C6A40" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M13 30h22" stroke="#C49A62" stroke-width="2"/><g fill="${g}" stroke="#B98A50" stroke-width=".6"><ellipse cx="38" cy="41" rx="2" ry="1.4"/><ellipse cx="42" cy="39" rx="2" ry="1.4"/><ellipse cx="41" cy="43" rx="2" ry="1.4"/></g>`);
const ING = {
  onion: S(`<path d="M24 12c3 5 13 9 13 20a13 13 0 0 1-26 0c0-11 10-15 13-20z" fill="#B65A86"/><path d="M24 15c-3 6-7 10-7 17M24 15c3 6 7 10 7 17M24 15v28" stroke="#8E3B62" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".6"/><path d="M24 12c0-4 2-7 5-8" stroke="#4F9A45" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="17" cy="28" rx="2.5" ry="5" fill="#fff" opacity=".2"/>`),
  tomato: S(`<circle cx="24" cy="27" r="14" fill="#E5483A"/><ellipse cx="18" cy="22" rx="4" ry="2.5" fill="#fff" opacity=".35" transform="rotate(-30 18 22)"/><path d="M24 14l2.4-3.6 1 4 4.6-.6-2.8 3.4 3.6 2-5.4.6L24 22l-3.4-2.2-5.4-.6 3.6-2-2.8-3.4 4.6.6 1-4z" fill="#4F9A45"/>`),
  potato: S(`<ellipse cx="24" cy="26" rx="16" ry="12" fill="#D9A962" transform="rotate(-15 24 26)"/><g fill="#B5833E"><circle cx="17" cy="24" r="1.4"/><circle cx="27" cy="20" r="1.2"/><circle cx="31" cy="30" r="1.4"/><circle cx="21" cy="31" r="1.1"/></g><ellipse cx="18" cy="21" rx="4" ry="2" fill="#fff" opacity=".25" transform="rotate(-20 18 21)"/>`),
  brinjal: S(`<path d="M31 14c6 4 8 12 4 20s-14 12-20 8-4-12 2-18 8-12 14-10z" fill="#5B3A7A"/><path d="M28 12c4-3 9-1 10 3l-5 2c-2-1-4-2-5-5z" fill="#4F9A45"/><path d="M34 11l3-6" stroke="#3E8A3A" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="20" cy="31" rx="2.5" ry="6" fill="#fff" opacity=".2" transform="rotate(40 20 31)"/>`),
  chilli: S(`<path d="M13 13c2 12 7 22 23 26" stroke="#3E8A3A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M15 17c2 8 6 14 14 18" stroke="#7FC06E" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/><path d="M11 10l3 3.5" stroke="#2F6B2C" stroke-width="3" stroke-linecap="round"/>`),
  garlic: S(`<path d="M24 12c-8 6-14 10-14 18a14 10 0 0 0 28 0c0-8-6-12-14-18z" fill="#FBF4E8" stroke="#D8C7AE" stroke-width="1.6"/><path d="M24 14c-3 6-5 12-4 24M24 14c3 6 5 12 4 24" stroke="#D8C7AE" stroke-width="1.6" fill="none"/><path d="M24 12V6" stroke="#BFA885" stroke-width="3" stroke-linecap="round"/>`),
  ginger: S(`<path d="M9 28c0-5 5-6 8-5 1-5 6-7 9-4 3-3 9-2 10 3 3 1 4 6 0 8-2 4-8 4-10 2-3 3-9 3-11-1-4 1-6-1-6-3z" fill="#D7A15E"/><g stroke="#B5803F" stroke-width="1.5" stroke-linecap="round"><path d="M17 27v3M25 24v3M32 27v3"/></g>`),
  leaf: S(`<path d="M24 40C24 30 18 22 9 20c0 10 6 18 15 20z" fill="#5E9E4A"/><path d="M24 40c0-12 6-22 16-24 0 12-6 22-16 24z" fill="#3F8A3A"/><path d="M24 40c-2-12 0-22 4-31 4 9 2 21-4 31z" fill="#7BB663"/><path d="M24 45v-6" stroke="#2F6B2C" stroke-width="2.6" stroke-linecap="round"/>`),
  milk: S(`<path d="M18 9h12v6l4 6v19a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V21l4-6z" fill="#fff" stroke="#B9D6EC" stroke-width="1.6"/><rect x="17" y="5" width="14" height="6" rx="2" fill="#3F8FC4"/><rect x="14.8" y="25" width="18.4" height="10" fill="#DCEEFA"/><path d="M24 27c2 2.6 3 3.8 3 5a3 3 0 0 1-6 0c0-1.2 1-2.4 3-5z" fill="#3F8FC4"/>`),
  curd: S(`<path d="M12 22h24c3 4 4 8 4 12a16 9 0 0 1-32 0c0-4 1-8 4-12z" fill="#C8643B"/><ellipse cx="24" cy="22" rx="13" ry="4" fill="#A9502E"/><ellipse cx="24" cy="22" rx="11" ry="3" fill="#FBF7F0"/><path d="M13 31h22" stroke="#E79A70" stroke-width="2" stroke-linecap="round"/><path d="M17 36h14" stroke="#E79A70" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>`),
  ghee: S(`<rect x="13" y="16" width="22" height="25" rx="5" fill="#F2C14E"/><rect x="12" y="10" width="24" height="7" rx="2.5" fill="#B5652F"/><rect x="16" y="22" width="16" height="11" rx="2" fill="#FFF3CF"/><path d="M24 24.5c1.6 2 2.4 3 2.4 4a2.4 2.4 0 0 1-4.8 0c0-1 .8-2 2.4-4z" fill="#E9A92F"/>`),
  paneer: S(`<path d="M24 24l14-7v15l-14 7z" fill="#EEDDB4"/><path d="M24 24 10 17v15l14 7z" fill="#F8ECCF"/><path d="M24 10l14 7-14 7-14-7z" fill="#FFFBF0" stroke="#EADCB8" stroke-width="1"/><circle cx="17" cy="28" r="1.2" fill="#E3CF9E"/><circle cx="30" cy="29" r="1.2" fill="#D8C48F"/>`),
  oil: S(`<path d="M20 7h8v6l5 6v20a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4V19l5-6z" fill="#F0B93A"/><rect x="19" y="4" width="10" height="5" rx="1.5" fill="#C9362B"/><rect x="15" y="25" width="18" height="10" fill="#FFF3CF"/><path d="M24 27c1.8 2.2 2.6 3.3 2.6 4.3a2.6 2.6 0 0 1-5.2 0c0-1 .8-2.1 2.6-4.3z" fill="#E9A92F"/><path d="M19 19h4" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".55"/>`),
  gol: S(`<rect x="8" y="22" width="16" height="16" rx="3" fill="#A86128"/><rect x="22" y="16" width="17" height="17" rx="3" fill="#C27A3A" transform="rotate(10 30 24)"/><path d="M11 25h5M25 19.5l5 .8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".3"/>`),
  sev: S(`<g stroke="#F2B53A" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M8 36c3-3 5 3 8 0s5 3 8 0 5 3 8 0 5 3 8 0"/><path d="M10 29c3-3 5 3 8 0s5 3 8 0 5 3 8 0"/><path d="M14 22c3-3 5 3 8 0s5 3 8 0"/><path d="M19 15c3-3 5 3 8 0"/></g>`),
  lemon: S(`<ellipse cx="24" cy="25" rx="14" ry="11" fill="#E9D33A"/><path d="M9 25l-2 0M39 25h2" stroke="#C9B21E" stroke-width="3" stroke-linecap="round"/><ellipse cx="19" cy="21" rx="4" ry="2" fill="#fff" opacity=".35"/>`),
  katli: S(`<path d="M24 7l17 17-17 17L7 24z" fill="#F2E8D6"/><path d="M24 12l12 12-12 12-12-12z" fill="#EADCC3"/><path d="M24 7l17 17-17 17L7 24z" fill="none" stroke="#C3CAD1" stroke-width="2"/><path d="M17 20l5-5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`),
  ladoo: S(`<circle cx="24" cy="26" r="14" fill="#F2A23A"/><g fill="#D9831C"><circle cx="18" cy="22" r="1.6"/><circle cx="26" cy="19" r="1.6"/><circle cx="30" cy="27" r="1.6"/><circle cx="21" cy="31" r="1.6"/><circle cx="28" cy="34" r="1.4"/></g><path d="M24 12c2-3 5-4 7-3" stroke="#4F9A45" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
  barfi: S(`<rect x="9" y="14" width="30" height="22" rx="4" fill="#B87333"/><rect x="9" y="14" width="30" height="8" rx="4" fill="#D08A45"/><g stroke="#8BB35A" stroke-width="2.4" stroke-linecap="round"><path d="M16 18l3 1M27 17l3 2M22 20l2-1"/></g>`),
  jamun: S(`<path d="M8 26h32a16 12 0 0 1-32 0z" fill="#E8DCCD"/><circle cx="19" cy="24" r="7" fill="#6E2F1E"/><circle cx="29" cy="24" r="7" fill="#7E3A24"/><ellipse cx="17" cy="21" rx="2" ry="1.2" fill="#fff" opacity=".4"/><ellipse cx="27" cy="21" rx="2" ry="1.2" fill="#fff" opacity=".4"/>`),
  bowlSweet: S(`<path d="M8 22h32a16 13 0 0 1-32 0z" fill="#C3CAD1"/><ellipse cx="24" cy="22" rx="16" ry="4" fill="#FFE9A3"/><g stroke="#E5662A" stroke-width="1.6" stroke-linecap="round"><path d="M20 21l2 1M27 21.5l2-1M24 23l1 1"/></g><circle cx="17" cy="22" r="1.2" fill="#8BB35A"/>`),
};
ING.haldi = pkt('#F2C230'); ING.mirchi = pkt('#D9452B'); ING.jeera = pkt('#8B6A43'); ING.hing = pkt('#E8DCC0', '#CDBB9E');
ING.rai = pkt('#3A2E2A'); ING.salt = pkt('#FFFFFF', '#CFC5BB'); ING.masala = pkt('#C2662E');
ING.dal = sack('#E8A33A'); ING.rice = sack('#FBF7F0'); ING.flour = sack('#CDBE9C');

const ING_RULES = [
  [/kaju|katli/, 'katli'], [/ladoo|laddu|bundi|motichoor/, 'ladoo'], [/mohanthal|barfi|halwa|penda|peda|sukhdi/, 'barfi'],
  [/jamun|rasgulla|rasmalai/, 'jamun'], [/shrikhand|basundi|kheer|doodhpak|halwo/, 'bowlSweet'],
  [/haldi|turmeric/, 'haldi'], [/mirchi|mirch|chil+i powder/, 'mirchi'], [/jeera(?!.*powder)|cumin/, 'jeera'],
  [/hing|asafoetida/, 'hing'], [/\brai\b|mustard/, 'rai'], [/salt|namak|mithu/, 'salt'], [/masala|powder|garam/, 'masala'],
  [/ghee|\bghi\b/, 'ghee'], [/curd|dahi|yog|buttermilk|chaas/, 'curd'], [/milk|doodh/, 'milk'], [/paneer|butter|makhan|cheese|cream|malai/, 'paneer'],
  [/\boil\b|\btel\b/, 'oil'], [/sugar|jaggery|\bgol\b|khand/, 'gol'],
  [/dal|lentil|moong|adad|toor|tuver|chana|rajma/, 'dal'], [/rice|chokha|poha/, 'rice'], [/bajra|bajri|flour|atta|\blot\b|besan|jowar|rava|sooji|maida/, 'flour'],
  [/sev|gathiya|papad|namkeen/, 'sev'], [/onion|dungri|kanda/, 'onion'], [/tomato|tameta/, 'tomato'], [/potato|bataka|aloo/, 'potato'],
  [/brinjal|ringan|baingan|eggplant/, 'brinjal'], [/chil+i|marcha/, 'chilli'], [/garlic|lasan/, 'garlic'], [/ginger|\badu\b/, 'ginger'],
  [/lemon|limbu|lime/, 'lemon'], [/coriander|dhana|kothmir|curry lea|limdo|mint|fudino|methi|palak|leaves|leaf|patta/, 'leaf'],
];
function ingSvg(name, cat) {
  const n = String(name || '').toLowerCase();
  for (const [re, k] of ING_RULES) if (re.test(n)) return ING[k];
  return catSvg(cat || 'kirana');
}

/* ---- Dish illustrations (120 grid) ---- */
const ARTS = {
  olo: { bg: '#EFE5F5', label: 'Olo' }, dal: { bg: '#FDF0D2', label: 'Dal' }, rotla: { bg: '#F6E8D8', label: 'Rotla' },
  kadhi: { bg: '#FFF4C9', label: 'Kadhi' }, bataka: { bg: '#FFE4D0', label: 'Shaak' }, khichdi: { bg: '#FCEDC4', label: 'Khichdi' },
  chaas: { bg: '#E2F0FA', label: 'Chaas' }, sev: { bg: '#E3F1DD', label: 'Sev' },
};
function bowl({ bowl, rim, fill, mound, top = '' }) {
  return `<ellipse cx="60" cy="102" rx="40" ry="6" fill="#3A2318" opacity=".1"/>
  <path d="M14 60h92c0 24-20 40-46 40S14 84 14 60z" fill="${bowl}"/>
  <path d="M22 70c4 12 14 20 26 23" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".25"/>
  <ellipse cx="60" cy="60" rx="46" ry="12" fill="${rim}"/>
  <ellipse cx="60" cy="60" rx="40" ry="9" fill="${fill}"/>
  ${mound ? `<path d="M24 60c2-16 18-24 36-24s34 8 36 24c-10 5-62 5-72 0z" fill="${fill}"/>` : ''}
  ${top}`;
}
const leafy = (x, y, r = 0, c = '#4F9A45') => `<path d="M${x} ${y}c3-5 9-5 11-1-4 4-8 4-11 1z" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
const DISH = {
  olo: () => bowl({ bowl: '#C4693F', rim: '#DC8A5E', fill: '#74404A', mound: 1, top: `
    <path d="M38 50c8-6 18-8 26-4" stroke="#8E5560" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g fill="#F4C9D9"><rect x="44" y="44" width="5" height="4" rx="1"/><rect x="66" y="42" width="5" height="4" rx="1" transform="rotate(25 68 44)"/><rect x="56" y="52" width="5" height="4" rx="1"/><rect x="76" y="52" width="4" height="4" rx="1"/></g>
    ${leafy(48, 40, -20)}${leafy(70, 50, 30, '#5E9E4A')}${leafy(36, 54, 10, '#5E9E4A')}
    <path d="M80 38c-6 2-10 8-10 14" stroke="#3E8A3A" stroke-width="4.5" fill="none" stroke-linecap="round"/>` }),
  dal: () => bowl({ bowl: '#AFB7C0', rim: '#DEE3E8', fill: '#E9A23B', top: `
    <ellipse cx="50" cy="58" rx="10" ry="2.5" fill="#F7C873" opacity=".8"/>
    <ellipse cx="44" cy="60" rx="7" ry="2.4" fill="#C9362B" transform="rotate(-15 44 60)"/><ellipse cx="72" cy="58" rx="7" ry="2.4" fill="#B02E24" transform="rotate(20 72 58)"/>
    <g fill="#6B4A2B"><circle cx="58" cy="56" r="1"/><circle cx="62" cy="62" r="1"/><circle cx="52" cy="63" r="1"/><circle cx="80" cy="62" r="1"/></g>
    ${leafy(60, 58, -10)}${leafy(84, 57, 20, '#5E9E4A')}` }),
  kadhi: () => bowl({ bowl: '#C4693F', rim: '#DC8A5E', fill: '#F5D76E', top: `
    <path d="M44 60c6-4 14-4 20 0s14 4 18 0" stroke="#FFF0B8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${leafy(46, 56, -25, '#3F8A3A')}${leafy(54, 54, 15, '#4F9A45')}${leafy(70, 60, -5, '#3F8A3A')}
    <ellipse cx="80" cy="58" rx="6" ry="2.2" fill="#C9362B" transform="rotate(15 80 58)"/>
    <g fill="#2E2420"><circle cx="40" cy="62" r="1"/><circle cx="64" cy="57" r="1"/><circle cx="60" cy="63" r="1"/><circle cx="74" cy="64" r="1"/></g>` }),
  bataka: () => bowl({ bowl: '#2F6E8E', rim: '#4D8DB0', fill: '#D4532A', mound: 1, top: `
    <g fill="#F2A65A" stroke="#C9772F" stroke-width="1.2"><rect x="40" y="42" width="11" height="10" rx="3"/><rect x="56" y="36" width="11" height="10" rx="3" transform="rotate(12 61 41)"/><rect x="70" y="45" width="11" height="10" rx="3" transform="rotate(-8 75 50)"/><rect x="50" y="50" width="10" height="9" rx="3"/><rect x="31" y="52" width="9" height="8" rx="3"/><rect x="80" y="54" width="9" height="7" rx="3"/></g>
    <g fill="#4F9A45"><circle cx="54" cy="47" r="1.6"/><circle cx="68" cy="52" r="1.6"/><circle cx="46" cy="56" r="1.6"/><circle cx="78" cy="44" r="1.6"/></g>` }),
  khichdi: () => bowl({ bowl: '#AFB7C0', rim: '#DEE3E8', fill: '#F0C24E', mound: 1, top: `
    <g fill="#FFF3CF"><ellipse cx="42" cy="50" rx="2.4" ry="1.2"/><ellipse cx="52" cy="44" rx="2.4" ry="1.2" transform="rotate(30 52 44)"/><ellipse cx="70" cy="46" rx="2.4" ry="1.2"/><ellipse cx="80" cy="54" rx="2.4" ry="1.2" transform="rotate(-20 80 54)"/><ellipse cx="60" cy="54" rx="2.4" ry="1.2"/><ellipse cx="36" cy="56" rx="2.4" ry="1.2"/></g>
    <ellipse cx="62" cy="42" rx="9" ry="4" fill="#FFE07A"/><ellipse cx="60" cy="41" rx="3" ry="1.2" fill="#fff" opacity=".8"/>
    <g fill="#6B4A2B"><circle cx="46" cy="47" r="1"/><circle cx="74" cy="50" r="1"/></g>` }),
  sev: () => bowl({ bowl: '#3E7C5A', rim: '#5C9A76', fill: '#D9452B', mound: 1, top: `
    <g stroke="#F2B53A" stroke-width="2.6" fill="none" stroke-linecap="round"><path d="M34 52c3-3 5 3 8 0s5 3 8 0"/><path d="M48 42c3-3 5 3 8 0s5 3 8 0 5 3 8 0"/><path d="M60 52c3-3 5 3 8 0s5 3 8 0"/><path d="M42 48c2-2 4 2 6 0"/><path d="M70 40c2-2 4 2 6 0"/></g>
    ${leafy(54, 48, 10)}${leafy(80, 50, -20, '#5E9E4A')}` }),
  rotla: () => `<ellipse cx="60" cy="102" rx="48" ry="7" fill="#3A2318" opacity=".1"/>
    <ellipse cx="60" cy="90" rx="52" ry="13" fill="#E3D4C2"/><ellipse cx="60" cy="88" rx="46" ry="10" fill="#EFE4D6"/>
    <ellipse cx="60" cy="84" rx="40" ry="11" fill="#7E5D37"/><ellipse cx="60" cy="80" rx="40" ry="11" fill="#A98252"/>
    <ellipse cx="60" cy="72" rx="40" ry="11" fill="#7E5D37"/><ellipse cx="60" cy="68" rx="40" ry="11" fill="#B08B5B"/>
    <ellipse cx="60" cy="60" rx="40" ry="11" fill="#7E5D37"/><ellipse cx="60" cy="56" rx="40" ry="11" fill="#BC9765"/>
    <g fill="#6B4B2A" opacity=".75"><circle cx="38" cy="56" r="2"/><circle cx="46" cy="50" r="1.5"/><circle cx="74" cy="51" r="2"/><circle cx="82" cy="58" r="1.6"/><circle cx="66" cy="61" r="1.4"/><circle cx="44" cy="61" r="1.4"/></g>
    <path d="M52 54c0-6 4-9 8-9s9 3 9 8c0 4-4 6-9 6s-8-2-8-5z" fill="#FFD873"/><ellipse cx="58" cy="49" rx="3" ry="1.5" fill="#fff" opacity=".75"/>
    <rect x="88" y="78" width="16" height="14" rx="3" fill="#9B5B2A"/><path d="M91 81h5" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>`,
  chaas: () => `<ellipse cx="60" cy="104" rx="30" ry="5" fill="#3A2318" opacity=".1"/>
    <path d="M70 10l-6 40" stroke="#F06A1D" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M36 24h48l-6 72a6 6 0 0 1-6 5H48a6 6 0 0 1-6-5z" fill="#FFFFFF" opacity=".75" stroke="#C6DAE8" stroke-width="2"/>
    <path d="M38.4 40h43.2l-4.6 55a4 4 0 0 1-4 3.6H47a4 4 0 0 1-4-3.6z" fill="#FAF6EE"/>
    <ellipse cx="60" cy="40" rx="21.6" ry="4" fill="#EFE7D8"/>
    ${leafy(48, 38, -25, '#3F8A3A')}${leafy(56, 36, 10, '#5E9E4A')}
    <g fill="#8B6A43"><circle cx="66" cy="40" r="1"/><circle cx="72" cy="41" r="1"/><circle cx="62" cy="42" r="1"/></g>
    <path d="M44 50l2 38" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>`,
};
function dishSvg(k) { return `<svg viewBox="0 0 120 120" aria-hidden="true">${(DISH[k] || DISH.dal)()}</svg>`; }
function artBox(r, cls = '', style = '') {
  const bg = (ARTS[r.art] || ARTS.dal).bg;
  return `<div class="art ${cls}" style="background:${bg};${style}">${r.photo ? `<img src="${r.photo}" alt="">` : dishSvg(r.art)}</div>`;
}

/* ---- Intro blobs (hand-drawn feel) ---- */
const BLOBS = `<svg class="blobs" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path d="M300-20c70 10 120 60 110 140s-80 90-130 60-60-90-40-140 20-62 60-60z" fill="#FFB37E" opacity=".55"/>
  <path d="M-40 560c60-40 150-20 170 50s-30 140-100 150-130-40-130-100 20-70 60-100z" fill="#FFD873" opacity=".55"/>
  <path d="M330 520c30-10 60 10 60 40s-30 50-60 40-30-70 0-80z" fill="#9FD18B" opacity=".6"/>
  <path d="M20 150c40-30 90 10 70 50" stroke="#F06A1D" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M270 690c20 30 70 30 90 0" stroke="#3F8FC4" stroke-width="6" fill="none" stroke-linecap="round" opacity=".55"/>
</svg>`;
