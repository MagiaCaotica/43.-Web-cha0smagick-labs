// Aplica las descripciones completas es-ES de FICHA-ES-ES-COMPLETAS.md a las 12 fichas.
//   node scripts/apply-es-full.mjs [--confirm]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const FICHA = 'D:/9. PROYECTOS Y PLANES/PROYECTO PLAY STORE/FICHA-ES-ES-COMPLETAS.md';
const PKGS = [
  'com.app.goetiansealsgeneratorapp',
  'com.cha0smagick.sigilgeneratorfinal',
  'com.cha0smagicklabs.noctemapp',
  'com.cha0smagick.unofficialraiderwaite',
  'com.lunarapp.app',
  'com.cha0smagick.dreammachine',
  'com.japps.norse_oracle',
  'com.cha0smagicklabs.zenercards',
  'com.app.ichingoracle',
  'com.cha0smagicklabs.astralchart',
  'com.cha0smagicklabs.luciddreamer',
  'com.cha0smagicklabs.eerieroads',
];
const confirm = process.argv.includes('--confirm');

// ---- parseo del documento ----
const md = fs.readFileSync(FICHA, 'utf8');
const sections = [...md.matchAll(/^## (\d+) · (.+)$/gm)];
const fulls = [];
for (let i = 0; i < sections.length; i++) {
  const start = sections[i].index;
  const end = i + 1 < sections.length ? sections[i + 1].index : md.length;
  const chunk = md.slice(start, end);
  const m = chunk.match(/\*\*Completa es-ES \(\d+\):\*\*\s*\n\n```\n([\s\S]*?)\n```/);
  if (!m) { console.log('sin bloque de completa en la sección', sections[i][1]); continue; }
  fulls.push({ n: Number(sections[i][1]), title: sections[i][2], text: m[1] });
}
console.log('descripciones parseadas:', fulls.length);
const byPkg = new Map();
fulls.sort((a, b) => a.n - b.n).forEach((f, i) => { if (PKGS[i]) byPkg.set(PKGS[i], f); });

// ---- API ----
const creds = JSON.parse(fs.readFileSync(path.join(ROOT, '.gsc-client.json'), 'utf8'));
const tok = JSON.parse(fs.readFileSync(path.join(ROOT, process.env.GSC_TOKEN || '.gsc-play-token.json'), 'utf8'));
const tr = await fetch(creds.token_uri, {
  method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ client_id: creds.client_id, client_secret: creds.client_secret, refresh_token: tok.refresh_token, grant_type: 'refresh_token' }),
});
const { access_token } = await tr.json();
if (!access_token) { console.error('refresh failed'); process.exit(1); }
const API = 'https://androidpublisher.googleapis.com/androidpublisher/v3';
const H = { Authorization: 'Bearer ' + access_token, 'Content-Type': 'application/json' };
const j = (r) => r.text().then(t => { try { return JSON.parse(t); } catch { return { raw: t.slice(0, 200) }; } });

let changed = 0, errors = 0;
for (const [pkg, f] of byPkg) {
  if (f.text.length > 4000) { console.log('SKIP', pkg, 'completa > 4000'); errors++; continue; }
  const edit = await j(await fetch(`${API}/applications/${pkg}/edits`, { method: 'POST', headers: H, body: '{}' }));
  if (!edit.id) { console.log('ERR edit', pkg, JSON.stringify(edit).slice(0, 120)); errors++; continue; }
  const id = edit.id;
  let done = false;
  try {
    const g = await j(await fetch(`${API}/applications/${pkg}/edits/${id}/listings/es-ES`, { headers: H }));
    if (!g.title) { console.log('ERR read', pkg, JSON.stringify(g).slice(0, 120)); errors++; continue; }
    if (g.fullDescription === f.text) { console.log('SAME', pkg); continue; }
    console.log(`${confirm ? 'PUSH' : 'DRY '} ${pkg}  ${g.fullDescription.length} -> ${f.text.length} (${f.title})`);
    if (!confirm) continue;
    const u = await fetch(`${API}/applications/${pkg}/edits/${id}/listings/es-ES`, {
      method: 'PATCH', headers: H,
      body: JSON.stringify({ language: 'es-ES', title: g.title, shortDescription: g.shortDescription, fullDescription: f.text }),
    });
    if (u.status !== 200) { console.log('  ERR patch', u.status, JSON.stringify(await j(u)).slice(0, 150)); errors++; continue; }
    const c = await fetch(`${API}/applications/${pkg}/edits/${id}:commit`, { method: 'POST', headers: H, body: '{}' });
    if (c.status !== 200) { console.log('  ERR commit', c.status); errors++; continue; }
    done = true; changed++;
    console.log('  COMMITTED');
  } finally {
    if (!done) await fetch(`${API}/applications/${pkg}/edits/${id}`, { method: 'DELETE', headers: H }).catch(() => {});
  }
}
console.log(`changed=${changed} errors=${errors} confirm=${confirm}`);
