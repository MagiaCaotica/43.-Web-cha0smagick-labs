// Promueve un versionCode ya subido a otro track (sin volver a subir el bundle).
//   node scripts/play-promote.mjs <pkg> <versionCode> [track=production] [status=completed] [notas]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [pkg, versionCode, trackArg, statusArg, notesArg] = process.argv.slice(2);
const track = trackArg || 'production';
const status = statusArg || 'completed';
const notes = notesArg || 'Mejoras y correcciones.';
if (!pkg || !versionCode) { console.error('uso: play-promote.mjs <pkg> <versionCode> [track] [status] [notas]'); process.exit(2); }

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
const id = edit.id;
let done = false;
try {
  const rel = { versionCodes: [String(versionCode)], status, releaseNotes: [{ language: 'en-US', text: notes }, { language: 'es-ES', text: notes }] };
  const put = await fetch(`${API}/applications/${pkg}/edits/${id}/tracks/${track}`, { method: 'PUT', headers: H, body: JSON.stringify({ track, releases: [rel] }) });
  const pb = await j(put);
  if (put.status !== 200) { console.error('TRACK FAIL ' + put.status + ' ' + JSON.stringify(pb).slice(0, 400)); process.exit(1); }
  const c = await fetch(`${API}/applications/${pkg}/edits/${id}:commit`, { method: 'POST', headers: H, body: '{}' });
  const cb = await j(c);
  if (c.status !== 200) { console.error('COMMIT FAIL ' + c.status + ' ' + JSON.stringify(cb).slice(0, 400)); process.exit(1); }
  done = true;
  console.log(`${pkg} v${versionCode} -> ${track} (${status}) COMMITTED`);
} finally {
  if (!done) { await fetch(`${API}/applications/${pkg}/edits/${id}`, { method: 'DELETE', headers: H }).catch(() => {}); console.log('edit descartado'); }
}
