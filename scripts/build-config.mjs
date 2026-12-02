// Runs on Vercel at build time. Writes public/config.js from environment variables
// so the Supabase keys never need to be committed to GitHub.
import { writeFileSync } from 'node:fs';

const url = (process.env.SUPABASE_URL || '').trim();
const key = (process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || '').trim();
// Optional: when set, the app fills in the mandal code itself and only asks for a name.
// Note this makes the code visible to anyone who opens the site.
const mandalCode = (process.env.MANDAL_CODE || '').trim();

if (!url || !key) {
  console.warn('[dhuvada] SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY not set: the app will run in demo mode (data stays on each phone).');
}
writeFileSync('public/config.js', `window.DM_CONFIG = ${JSON.stringify({ supabaseUrl: url, supabaseKey: key, mandalCode })};\n`);
console.log('[dhuvada] public/config.js written', url ? `for ${new URL(url).host}` : '(demo mode)');
