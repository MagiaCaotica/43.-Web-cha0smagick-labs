// Añade la palabra "offline" al idioma indicado sin tocar título ni descripción completa.
//   node scripts/play-append-offline.mjs <pkg> <lang> <palabra> [--confirm]
// Lee la ficha real, añade la palabra a la breve si falta, respeta el límite de 80 y publica.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [pkg, lang, word, flag] = process.argv.slice(2);
const confirm = flag === '--confirm';
if (!pkg || !lang || !word) { console.error('uso: play-append-offline.mjs <pkg> <lang> <palabra> [--confirm]'); process.exit(2); }

const creds = JSON.parse(fs.readFileSync(path.join(ROOT, '.gsc-client.json'), 'utf8'));
const tok = JSON.parse(fs.readFileSync(path.join(ROOT, process.env.GSC_TOKEN || '.gsc-play-token.json'), 'utf8'));
const body = new URLSearchParams({ client_id: creds.client_id, client_secret: creds.client_secret, refresh_token: tok.refresh_token, grant_type: 'refresh_token' });
const tr = await fetch(creds.token_uri, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
const { access_token } = await tr.json();
if (!access_token) { console.error('refresh failed'); process.exit(1); }

const API = 'https://androidpublisher.googleapis.com/androidpublisher/v3';
const H = { Authorization: 'Bearer ' + access_token, 'Content-Type': 'application/json' };
const j = (r) => r.text().then(t => { try { return JSON.parse(t); } catch { return { raw: t.slice(0, 300) }; } });

const edit = await j(await fetch(`${API}/applications/${pkg}/edits`, { method: 'POST', headers: H, body: '{}' }));
if (!edit.id) { console.error('open edit failed: ' + JSON.stringify(edit).slice(0, 200)); process.exit(1); }
const id = edit.id;
let done = false;
try {
  const g = await j(await fetch(`${API}/applications/${pkg}/edits/${id}/listings/${lang}`, { headers: H }));
  if (!g.title) { console.error('listing read failed: ' + JSON.stringify(g).slice(0, 200)); process.exit(1); }
  const old = g.shortDescription || '';
  const next = old.includes(word) ? old : (old + ' ' + word).slice(0, 80);
  console.log(`[${lang}] breve actual (${old.length}): ${old}`);
  console.log(`[${lang}] breve nueva  (${next.length}): ${next}`);
  if (old === next) { console.log('nada que cambiar'); process.exit(0); }
  if (!confirm) { console.log('dry run: añade --confirm para publicar'); process.exit(0); }
  const u = await fetch(`${API}/applications/${pkg}/edits/${id}/listings/${lang}`, {
    method: 'PATCH', headers: H,
    body: JSON.stringify({ language: lang, title: g.title, shortDescription: next, fullDescription: g.fullDescription }),
  });
  if (u.status !== 200) { console.error('PATCH fail ' + u.status + ' ' + JSON.stringify(await j(u)).slice(0, 200)); process.exit(1); }
  const c = await fetch(`${API}/applications/${pkg}/edits/${id}:commit`, { method: 'POST', headers: H, body: '{}' });
  if (c.status !== 200) { console.error('COMMIT fail ' + c.status); process.exit(1); }
  done = true;
  console.log('COMMITTED');
} finally {
  if (!done && confirm) { await fetch(`${API}/applications/${pkg}/edits/${id}`, { method: 'DELETE', headers: H }).catch(() => {}); console.log('edit descartado'); }
}
