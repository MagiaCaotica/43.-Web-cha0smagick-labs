// Audita las fichas vivas de Play (salida de `node .play.cjs listing`) contra las reglas de ASO.
//   node scripts/aso-audit.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const data = JSON.parse(fs.readFileSync(path.join(ROOT, '_play-listings.json'), 'utf8'));

const PRICE_WORDS = /(one[- ]time|no ads|no subscription|sin anuncios|sin suscripci|pago \u00fanico|gratis|free|discount|oferta|% off)/i;
const rows = [];
const fails = [];

for (const app of data) {
  const locales = (app.listings || []).map(l => l.lang);
  for (const l of app.listings || []) {
    const full = l.full || '';
    const problems = [];
    if ((l.title || '').length > 30) problems.push(`title ${l.title.length}`);
    if ((l.short || '').length > 80) problems.push(`short ${l.short.length}`);
    if (full.length > 4000) problems.push(`full ${full.length}`);
    if (full.length < 600) problems.push(`full corta ${full.length}`);
    if (/keywords:/i.test(full)) problems.push('bloque Keywords');
    if (/\uFFFD/.test(full + (l.short || '') + (l.title || ''))) problems.push('U+FFFD');
    if (PRICE_WORDS.test(l.short || '')) problems.push('reclamo de precio en breve');
    const offline = /offline|sin conexi\u00f3n|sin conexion|离线|離線/i.test(full + (l.short || ''));
    if (!offline) problems.push('sin "offline"');
    if (!l.short || l.short.length < 40) problems.push('breve muy corta');
    rows.push({ pkg: app.pkg.replace(/^com\.(cha0smagick|app|japps|lunarapp)[a-z.]*\.?/, ''), lang: l.lang, title: l.title, tLen: (l.title || '').length, sLen: (l.short || '').length, fLen: full.length, offline: offline ? 'sí' : 'NO', problemas: problems.join('; ') || '—' });
    if (problems.length) fails.push(`${app.pkg} [${l.lang}]: ${problems.join('; ')}`);
  }
  if (locales.length < 2) fails.push(`${app.pkg}: solo ${locales.length} idioma(s): ${locales.join(',')}`);
}

// duplicados exactos de descripción completa entre apps
const byFull = {};
for (const app of data) for (const l of app.listings || []) {
  if (!l.full) continue;
  const k = l.lang + '|' + l.full.slice(0, 120);
  (byFull[k] = byFull[k] || []).push(app.pkg);
}
for (const [k, pkgs] of Object.entries(byFull)) if (pkgs.length > 1) fails.push(`descripción repetida (${k.split('|')[0]}): ${pkgs.join(', ')}`);

console.table(rows);
fs.writeFileSync(path.join(ROOT, '_aso-audit.json'), JSON.stringify({ rows, fails }, null, 2));
console.log(`\nFichas: ${rows.length} · apps: ${data.length} · incidencias: ${fails.length}`);
for (const f of fails) console.log(' - ' + f);
process.exit(fails.length ? 1 : 0);
