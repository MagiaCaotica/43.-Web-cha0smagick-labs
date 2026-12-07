// Verifica las páginas /es/apps/: schema parseable, hreflang recíproco, utm, encoding.
//   node scripts/verify-es-apps.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASE = 'https://cha0smagicklabs.com';
const dir = path.join(ROOT, 'es', 'apps');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
const PAGES = files.filter(f => f !== 'index.html');

let fails = 0;
const fail = (f, m) => { console.log(`FAIL ${f}: ${m}`); fails++; };
const rows = [];

for (const f of PAGES) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8');
  const slug = f.replace('.html', '');
  const url = `${BASE}/es/apps/${f}`;

  if (!html.startsWith('<!DOCTYPE html>')) fail(f, 'sin doctype');
  if (!/<html lang="es">/.test(html)) fail(f, 'lang != es');
  if (/Ã[\x80-\xBF]|â€/.test(html)) fail(f, 'mojibake');
  if (!html.includes(`<link rel="canonical" href="${url}">`)) fail(f, 'canonical');
  if (!html.includes(`hreflang="es" href="${url}"`)) fail(f, 'hreflang es');
  if (!/hreflang="x-default" href="https:\/\/cha0smagicklabs\.com\/apps\//.test(html)) fail(f, 'hreflang x-default');

  // schema
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!m) { fail(f, 'sin JSON-LD'); continue; }
  let data;
  try { data = JSON.parse(m[1]); } catch (e) { fail(f, 'JSON-LD inválido: ' + e.message); continue; }
  const graph = data['@graph'] || [];
  const types = graph.map(x => x['@type']);
  if (!types.includes('SoftwareApplication')) fail(f, 'sin SoftwareApplication');
  if (!types.includes('FAQPage')) fail(f, 'sin FAQPage');
  const faq = graph.find(x => x['@type'] === 'FAQPage');
  if (!faq || faq.mainEntity.length !== 4) fail(f, 'FAQ != 4 preguntas');
  const soft = graph.find(x => x['@type'] === 'SoftwareApplication');
  if (soft && !soft.offers?.price) fail(f, 'sin Offer.price');
  const hasRating = !!(soft && soft.aggregateRating);
  if (hasRating && slug !== 'creador-de-sigilos-caoticos') fail(f, 'aggregateRating sin datos reales');

  // enlace a Play etiquetado
  const play = [...html.matchAll(/href="(https:\/\/play\.google\.com\/store\/apps\/details\?id=[a-z0-9._]+[^"]*)"/g)].map(x => x[1]);
  if (!play.length) fail(f, 'sin enlace a Play');
  if (play.some(u => !u.includes('utm_source='))) fail(f, 'enlace a Play sin utm');
  const pkg = (play[0] || '').match(/id=([a-z0-9._]+)/)?.[1];

  // hreflang recíproco en la EN
  const enFile = html.match(/hreflang="en" href="https:\/\/cha0smagicklabs\.com\/apps\/([^"]+)"/)?.[1];
  if (!enFile) fail(f, 'sin hreflang en');
  else {
    const enPath = path.join(ROOT, 'apps', enFile);
    if (!fs.existsSync(enPath)) fail(f, 'EN no existe: ' + enFile);
    else {
      const en = fs.readFileSync(enPath, 'utf8');
      const esTag = new RegExp(`hreflang="es"[^>]*${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}|${url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^>]*hreflang="es"`);
      if (!esTag.test(en)) fail(f, `EN ${enFile} sin hreflang es recíproco`);
      if (!en.includes('utm_source=cha0smagicklabs')) fail(f, `EN ${enFile} sin utm en Play`);
    }
  }
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 350) fail(f, `texto corto (${words} palabras)`);
  rows.push({ file: f, palabras: words, schema: types.join('+'), rating: hasRating ? 'sí' : 'no', pkg });
}

// hub
const hub = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
for (const f of PAGES) if (!hub.includes(`/es/apps/${f}`)) fail('index.html', 'no enlaza ' + f);

// sitemap y llms
const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
for (const f of files) if (!sm.includes(`<loc>${BASE}/es/apps/${f}</loc>`)) fail('sitemap.xml', 'falta ' + f);
const llms = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
for (const f of PAGES) if (!llms.includes(`/es/apps/${f}`)) fail('llms.txt', 'falta ' + f);

console.table(rows);
console.log(`\nPáginas: ${PAGES.length} · fallos: ${fails}`);
process.exit(fails ? 1 : 0);
