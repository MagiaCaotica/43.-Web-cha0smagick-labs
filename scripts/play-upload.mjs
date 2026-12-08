// Sube un AAB firmado a Play y lo asigna a un track.
//   node scripts/play-upload.mjs <pkg> <ruta.aab> [track=internal] [status=completed] [notas]
// Valida la firma en la propia subida: si la clave no es la de Play, falla y no publica nada.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const [pkg, aab, trackArg, statusArg, notesArg] = process.argv.slice(2);
const track = trackArg || 'internal';
const status = statusArg || 'completed';
const notes = notesArg || 'Mejoras y correcciones.';

if (!pkg || !aab) { console.error('uso: play-upload.mjs <pkg> <aab> [track] [status] [notas]'); process.exit(2); }
if (!fs.existsSync(aab)) { console.error('no existe ' + aab); process.exit(2); }

const creds = JSON.parse(fs.readFileSync(path.join(ROOT, '.gsc-client.json'), 'utf8'));
const tokFile = path.join(ROOT, process.env.GSC_TOKEN || '.gsc-play-token.json');
const tok = JSON.parse(fs.readFileSync(tokFile, 'utf8'));

async function accessToken() {
  const body = new URLSearchParams({
    client_id: creds.client_id, client_secret: creds.client_secret,
    refresh_token: tok.refresh_token, grant_type: 'refresh_token',
  });
  const r = await fetch(creds.token_uri, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
  const j = await r.json();
  if (!j.access_token) throw new Error('refresh failed: ' + JSON.stringify(j).slice(0, 160));
  return j.access_token;
}

const API = 'https://androidpublisher.googleapis.com/androidpublisher/v3';
const UP = 'https://androidpublisher.googleapis.com/upload/androidpublisher/v3';

const t0 = Date.now();
const at = await accessToken();
console.log('token ok (' + (Date.now() - t0) + ' ms)');

const H = { Authorization: 'Bearer ' + at };
const j = (r) => r.text().then(t => { try { return JSON.parse(t); } catch { return { raw: t.slice(0, 300) }; } });

const edit = await fetch(`${API}/applications/${pkg}/edits`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: '{}' });
const editBody = await j(edit);
if (edit.status !== 200) { console.error('open edit ' + edit.status + ' ' + JSON.stringify(editBody).slice(0, 300)); process.exit(1); }
const id = editBody.id;
console.log('edit ' + id);

let committed = false;
try {
  const buf = fs.readFileSync(aab);
  const t1 = Date.now();
  const up = await fetch(`${UP}/applications/${pkg}/edits/${id}/bundles?uploadType=media`, {
    method: 'POST',
    headers: { ...H, 'Content-Type': 'application/octet-stream' },
    body: buf,
  });
  const upBody = await j(up);
  if (up.status !== 200) {
    console.error('UPLOAD FAIL ' + up.status + ' ' + JSON.stringify(upBody).slice(0, 400));
    process.exit(1);
  }
  console.log('upload ok: versionCode ' + upBody.versionCode + ' (' + Math.round(buf.length / 1048576) + ' MB, ' + (Date.now() - t1) + ' ms)');

  const rel = {
    versionCodes: [String(upBody.versionCode)],
    status,
    releaseNotes: [{ language: 'en-US', text: notes }, { language: 'es-ES', text: notes }],
  };
  const put = await fetch(`${API}/applications/${pkg}/edits/${id}/tracks/${track}`, {
    method: 'PUT', headers: { ...H, 'Content-Type': 'application/json' }, body: JSON.stringify({ track, releases: [rel] }),
  });
  const putBody = await j(put);
  if (put.status !== 200) { console.error('TRACK FAIL ' + put.status + ' ' + JSON.stringify(putBody).slice(0, 400)); process.exit(1); }
  console.log('track ' + track + ' -> ' + status + ' v' + upBody.versionCode);

  const c = await fetch(`${API}/applications/${pkg}/edits/${id}:commit`, { method: 'POST', headers: { ...H, 'Content-Type': 'application/json' }, body: '{}' });
  const cBody = await j(c);
  if (c.status !== 200) { console.error('COMMIT FAIL ' + c.status + ' ' + JSON.stringify(cBody).slice(0, 400)); process.exit(1); }
  committed = true;
  console.log('COMMITTED');
} finally {
  if (!committed) {
    await fetch(`${API}/applications/${pkg}/edits/${id}`, { method: 'DELETE', headers: H }).catch(() => {});
    console.log('edit descartado (sin publicar)');
  }
}
