// Branded pin generator (dual mode):
//  - single (default): tool-of-the-day -> 1080x1920 PNG. Deterministic rotation
//    (dayNumber % N), idempotent re-runs. Used for manual runs.
//  - --batch N: generates N DISTINCT pins (slots s00..sNN) from a rotating
//    pool of tools + blog posts, for the hourly Pinterest publishing job.
//    Cleans pins older than 48h.
// Run: node scripts/gen-daily-pin.mjs [--slug <tool-slug>] [--batch 11]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { renderPinCard } from './pin-card.mjs';
import { renderPinGif } from './pin-gif.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const argOf = (name) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : null; };
const forceSlug = argOf('slug');
const batchMode = args.includes('--batch');
const outDir = path.join(root, 'pins', 'output', 'daily');
fs.mkdirSync(outDir, { recursive: true });

// 2. Campana de Pinterest: 12 portadas hechas con arte propio (pins/campaign/art)
// y copy humano por oferta. Rota 3 al dia; cada pin enlaza a su landing con UTM.
const CAMPAIGN = [
  {
    key: 'biblioteca-pack', art: 'biblioteca-01.jpg', theme: 'gold', board: 'Esoteric Books',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: '10 grimorios en PDF por US$19.99',
    description: 'Diez libros en espa?ol sobre magia del caos, goetia, tarot, sigilos y servidores, once PDF en total, por US$19.99. Los descargas al momento y los lees donde quieras. Un solo pago, sin suscripci?n ni letra peque?a.',
    alt: 'Pila de grimorios negros con detalles dorados entre humo morado y velas',
    card: { kicker: 'Cha0smagick Labs · Biblioteca en PDF', titleHtml: '10 grimorios<br>por <em>US$19.99</em>', badge: '11 PDF <small>descarga inmediata</small>', cta: 'Descarga la biblioteca', foot: 'Magia del caos, goetia, tarot, sigilos y servidores. Un pago, sin suscripción.' },
  },
  {
    key: 'biblioteca-abierta', art: 'biblioteca-02.jpg', theme: 'purple', board: 'Esoteric Books',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: 'Tu biblioteca de ocultismo en PDF',
    description: 'Si est?s cansado de buscar PDFs sueltos por foros, esta biblioteca re?ne diez t?tulos de ocultismo en espa?ol: magia del caos, goetia, tarot, sigilos y servidores. Son once PDF por US$19.99 y la descarga es inmediata.',
    alt: 'Libro antiguo abierto del que salen simbolos dorados entre humo morado',
    card: { kicker: 'Cha0smagick Labs · Biblioteca en PDF', titleHtml: 'Tu biblioteca de<br>ocultismo, en <em>PDF</em>', badge: 'US$19.99 <small>10 títulos</small>', cta: 'Ver qué incluye', foot: 'Once PDF en español. Descarga inmediata y son tuyos para siempre.' },
  },
  {
    key: 'biblioteca-mesa', art: 'biblioteca-03.jpg', theme: 'gold', board: 'Esoteric Books',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: 'Diez libros de ocultismo en un solo pago',
    description: 'Libros viejos de ocultismo, velas y cuarzos sobre la mesa: as? se siente tener la biblioteca entera a mano. Diez titulos y once PDF en espa?ol por US$19.99, con descarga inmediata y pago ?nico.',
    alt: 'Libros antiguos de ocultismo, velas negras, cuarzos y medallas doradas sobre madera',
    card: { kicker: 'Biblioteca de ocultismo · PDF', titleHtml: 'Diez libros,<br>un solo <em>pago</em>', badge: 'US$19.99 <small>11 PDF</small>', cta: 'Descargar ahora', foot: 'Magia del caos, goetia, tarot y más, en español y listos para leer.' },
  },
  {
    key: 'tarot-mapa', art: 'tarot-01.jpg', theme: 'purple', board: 'Tarot',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: 'Lee el tarot a tu manera',
    description: 'The Chaos Tarot te da una forma pr?ctica de leer las 78 cartas sin repetir interpretaciones aprendidas: 289 p?ginas sobre usar el tarot como instrumento. Viene dentro de la biblioteca de diez libros en PDF por US$19.99.',
    alt: 'Marco dorado con un mapa estelar y luz morada sobre fondo oscuro',
    card: { kicker: 'Biblioteca en PDF · Tarot', titleHtml: 'Lee el tarot<br>a tu <em>manera</em>', badge: 'Incluido <small>en la biblioteca de US$19.99</small>', cta: 'Ver la biblioteca', foot: 'El Tarot del Caos: 78 cartas y 289 páginas, dentro de los diez títulos en PDF.' },
  },
  {
    key: 'tarot-mandala', art: 'tarot-02.jpg', theme: 'gold', board: 'Tarot',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: 'El Tarot del Caos te está esperando',
    description: 'Dentro de la biblioteca en PDF est? The Chaos Tarot: 78 cartas, 289 p?ginas y una manera propia de leerlas. Son diez libros y once PDF en espa?ol por US$19.99, con descarga inmediata.',
    alt: 'Mandala dorado brillante flotando entre humo morado oscuro',
    card: { kicker: 'Biblioteca en PDF · Tarot', titleHtml: 'El tarot del caos<br>te está <em>esperando</em>', badge: 'US$19.99 <small>10 títulos</small>', cta: 'Descarga la biblioteca', foot: 'El Tarot del Caos y otros nueve grimorios en español. Pago único.' },
  },
  {
    key: 'goetia-circulo', art: 'goetia-01.jpg', theme: 'crimson', board: 'Occult Apps',
    url: 'https://cha0smagicklabs.com/books/goetia-72-spirits-course.html', utm: 'course_goetia_2026_12',
    title: 'Goetia: The 72 Spirits, step by step',
    description: 'A course for people tired of piecing Goetia together from forums: the 72 spirits in order, their seals, the ritual protocol and a 38-page field manual. Use GOETIA20 for 20% off until Dec 31 ($77.60 instead of $97).',
    alt: 'Circulo magico dorado con simbolos antiguos sobre piedra, velas y brasas',
    card: { kicker: 'Cha0smagick Labs · Online Course', titleHtml: 'Goetia, without<br>the <em>guesswork</em>', badge: '$77.60 <small>with GOETIA20</small>', cta: 'See the course', foot: 'Regular $97. Six modules: 72 spirits, seals, invocation, banishing, quizzes and a 38-page field manual.' },
  },
  {
    key: 'goetia-medallon', art: 'goetia-02.jpg', theme: 'crimson', board: 'Chaos Magick',
    url: 'https://cha0smagicklabs.com/books/goetia-72-spirits-course.html', utm: 'course_goetia_2026_12',
    title: 'The 72 spirits of Solomon, one by one',
    description: 'If you need a clear order for Goetia without all the noise online, this course walks through the 72 spirits, their seals, invocation and a clean banishing. $77.60 with GOETIA20 until Dec 31; regular price $97.',
    alt: 'Medallon de bronce con una mascara cornuda entre humo oscuro y runas doradas',
    card: { kicker: 'Goetia · Online Course', titleHtml: 'The 72 spirits,<br>one by <em>one</em>', badge: '$77.60 <small>with GOETIA20</small>', cta: 'Start the course', foot: 'A step-by-step protocol, no fluff. Regular $97. Lifetime access and a 7-day guarantee.' },
  },
  {
    key: 'goetia-libro', art: 'goetia-03.jpg', theme: 'gold', board: 'Occult Apps',
    url: 'https://cha0smagicklabs.com/books/goetia-72-spirits-course.html', utm: 'course_goetia_2026_12',
    title: 'Open the book: learn the Goetia ritual',
    description: 'An old book with one sigil on the cover and a clear method inside: six modules, the 72 spirits, seals, invocation and banishing, plus a 38-page field manual. $77.60 with GOETIA20 until Dec 31.',
    alt: 'Libro antiguo cerrado con un sigilo dorado brillante en la portada y velas rojas',
    card: { kicker: 'Cha0smagick Labs · Goetia Course', titleHtml: 'Open the book.<br>Learn the <em>ritual</em>', badge: '20% OFF <small>with GOETIA20</small>', cta: "See what's inside", foot: "$77.60 until Dec 31 (regular $97). The 72 spirits, seals and a field manual you can actually use." },
  },
  {
    key: 'sigil-mano', art: 'sigil-01.jpg', theme: 'purple', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/books/sigil-magic-course.html', utm: 'course_sigil_2026_12',
    title: 'Sigil Magic: The Complete Method',
    description: 'A complete walk through the method: write a statement, draw the glyph, charge it, release it and keep a record without fooling yourself. Six modules and 28 lessons. $53.60 with SIGIL20 until Dec 31 (regular $67).',
    alt: 'Mano dibujando con pluma un sigilo dorado que brilla sobre papel oscuro',
    card: { kicker: 'Cha0smagick Labs · Online Course', titleHtml: 'Sigils that<br><em>actually</em> land', badge: '$53.60 <small>with SIGIL20</small>', cta: 'See the course', foot: 'Six modules, 28 lessons: statement, glyph, charge, release, record. Regular $67, lifetime access.' },
  },
  {
    key: 'sigil-luz', art: 'sigil-02.jpg', theme: 'purple', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/books/sigil-magic-course.html', utm: 'course_sigil_2026_12',
    title: 'Learn the whole sigil method',
    description: 'From what a sigil is to the last step of charging and recording it. 28 practical lessons in six modules, built for people starting out and for those who never got a clear system. $53.60 with SIGIL20 until Dec 31.',
    alt: 'Sigilo luminoso morado y dorado flotando en un haz de luz entre libros viejos',
    card: { kicker: 'Sigil Magic · Online Course', titleHtml: 'Learn the whole<br><em>sigil</em> method', badge: '$53.60 <small>with SIGIL20</small>', cta: 'Start today', foot: '28 lessons from first brush stroke to final record. Regular $67. 7-day guarantee.' },
  },
  {
    key: 'sigil-sal', art: 'sigil-03.jpg', theme: 'gold', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/books/sigil-magic-course.html', utm: 'course_sigil_2026_12',
    title: 'Your sigils deserve a method',
    description: 'A sigil in salt, a candle and no idea what to do next is where most people stop. This course gives you six modules and 28 lessons to take it from intent to record. $53.60 with SIGIL20 until Dec 31.',
    alt: 'Sigilo dorado dibujado con sal sobre suelo de piedra oscura junto a velas',
    card: { kicker: 'Cha0smagick Labs · Sigil Course', titleHtml: 'Your sigils<br>deserve a <em>method</em>', badge: '20% OFF <small>with SIGIL20</small>', cta: 'See the course', foot: '$53.60 until Dec 31 (regular $67). Six modules, 28 lessons, lifetime access.' },
  },
  {
    key: 'sigil-generador', art: 'generator-01.jpg', theme: 'pixel', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/es/tools/sigil-generator.html', utm: 'sigil_tool_2026_12',
    title: 'Generador de sigilos gratis',
    description: 'Escribe una frase con lo que quieres y el sigilo se dibuja al momento en tu navegador. Gratis, sin cuenta y sin enviar nada a ning?n servidor. Si luego quieres aprender el m?todo completo, tienes el curso enlazado en la misma p?gina.',
    alt: 'Ordenador retro con pantalla CRT mostrando un sigilo de neon en pixel art',
    card: { kicker: 'Cha0smagick Labs · Herramienta gratis', titleHtml: 'Tu sigilo<br>en 10 seg', badge: 'GRATIS <small>sin registro</small>', cta: 'Haz tu sigilo', foot: 'Escribes lo que quieres y se dibuja en tu navegador. Nada se sube a ningún sitio.' },
  },
];

// Tanda rotativa de pin animado (GIF) como slot extra del dia (slot 3).
const GIF_CAMPAIGN = [
  {
    key: 'gif-biblioteca', artA: 'biblioteca-01.jpg', artB: 'biblioteca-02.jpg', theme: 'gold', board: 'Esoteric Books',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: '10 grimorios en PDF por US$19.99',
    description: 'Diez libros en español sobre magia del caos, goetia, tarot, sigilos y servidores, once PDF en total, por US$19.99. Los descargas al momento y los lees donde quieras. Un solo pago, sin suscripción ni letra pequeña.',
    alt: 'Grimorios negros con detalles dorados entre humo morado y velas, animación suave',
    card: { kicker: 'Cha0smagick Labs · Biblioteca en PDF', titleHtml: '10 grimorios<br>por <em>US$19.99</em>', badge: '11 PDF <small>descarga inmediata</small>', cta: 'Descarga la biblioteca', foot: 'Magia del caos, goetia, tarot, sigilos y servidores. Un pago, sin suscripción.' },
  },
  {
    key: 'gif-goetia', artA: 'goetia-01.jpg', artB: 'goetia-03.jpg', theme: 'crimson', board: 'Occult Apps',
    url: 'https://cha0smagicklabs.com/books/goetia-72-spirits-course.html', utm: 'course_goetia_2026_12',
    title: 'Goetia: The 72 Spirits, step by step',
    description: 'A course for people tired of piecing Goetia together from forums: the 72 spirits in order, their seals, the ritual protocol and a 38-page field manual. Use GOETIA20 for 20% off until Dec 31 ($77.60 instead of $97).',
    alt: 'Círculo mágico dorado y libro con sigilo encendido, brasas subiendo en animación',
    card: { kicker: 'Cha0smagick Labs · Online Course', titleHtml: 'Goetia, without<br>the <em>guesswork</em>', badge: '$77.60 <small>with GOETIA20</small>', cta: 'See the course', foot: 'Regular $97. Six modules: 72 spirits, seals, invocation, banishing, quizzes and a 38-page field manual.' },
  },
  {
    key: 'gif-sigil', artA: 'sigil-01.jpg', artB: 'sigil-03.jpg', theme: 'purple', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/books/sigil-magic-course.html', utm: 'course_sigil_2026_12',
    title: 'Sigil Magic: The Complete Method',
    description: 'A complete walk through the method: write a statement, draw the glyph, charge it, release it and keep a record without fooling yourself. Six modules and 28 lessons. $53.60 with SIGIL20 until Dec 31 (regular $67).',
    alt: 'Mano dibujando un sigilo dorado que brilla y se transforma en un sigilo de sal, animación',
    card: { kicker: 'Cha0smagick Labs · Online Course', titleHtml: 'Sigils that<br><em>actually</em> land', badge: '$53.60 <small>with SIGIL20</small>', cta: 'See the course', foot: 'Six modules, 28 lessons: statement, glyph, charge, release, record. Regular $67, lifetime access.' },
  },
  {
    key: 'gif-tarot', artA: 'tarot-01.jpg', artB: 'tarot-02.jpg', theme: 'purple', board: 'Tarot',
    url: 'https://cha0smagicklabs.com/landing-pages/books-bundle.html', utm: 'library_es_2026_12',
    title: 'Lee el tarot a tu manera',
    description: 'The Chaos Tarot te da una forma práctica de leer las 78 cartas sin repetir interpretaciones aprendidas: 289 páginas sobre usar el tarot como instrumento. Viene dentro de la biblioteca de diez libros en PDF por US$19.99.',
    alt: 'Mapa estelar y mandala dorado en animación de luz morada',
    card: { kicker: 'Biblioteca en PDF · Tarot', titleHtml: 'Lee el tarot<br>a tu <em>manera</em>', badge: 'Incluido <small>en la biblioteca de US$19.99</small>', cta: 'Ver la biblioteca', foot: 'El Tarot del Caos: 78 cartas y 289 páginas, dentro de los diez títulos en PDF.' },
  },
  {
    key: 'gif-generador', artA: 'generator-01.jpg', artB: null, theme: 'pixel', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/es/tools/sigil-generator.html', utm: 'sigil_tool_2026_12',
    title: 'Generador de sigilos gratis',
    description: 'Escribe una frase con lo que quieres y el sigilo se dibuja al momento en tu navegador. Gratis, sin cuenta y sin enviar nada a ningún servidor. Si luego quieres aprender el método completo, tienes el curso enlazado en la misma página.',
    alt: 'Ordenador retro con sigilo de neón en pixel art, animación con parpadeo CRT',
    card: { kicker: 'Cha0smagick Labs · Herramienta gratis', titleHtml: 'Tu sigilo<br>en 10 seg', badge: 'GRATIS <small>sin registro</small>', cta: 'Haz tu sigilo', foot: 'Escribes lo que quieres y se dibuja en tu navegador. Nada se sube a ningún sitio.' },
  },
];

// 1. Source pool. Tools = tool pages on disk (source of truth). Posts = blog
//    HTML files (title + og:image extracted). Deterministic rotation.
const slugs = fs.readdirSync(path.join(root, 'tools'))
  .filter(f => f.endsWith('.html') && f !== 'index.html')
  .map(f => f.replace(/\.html$/, ''));
if (!slugs.length) { console.error('no tools found'); process.exit(1); }

const dayNumber = Math.floor((Date.now() - 5 * 3600 * 1000) / 86400000); // dia Colombia (UTC-5)

// 2. Static server (tool pages need http for fetch of ../data/*.json)
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  fs.readFile(path.join(root, p), (e, d) => {
    if (e) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
    res.end(d);
  });
});
await new Promise(r => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

const refOf = (s) => { let h = 5381; const x = s + '|pin'; for (let i = 0; i < x.length; i++) h = ((h * 33) ^ x.charCodeAt(i)) >>> 0; return h.toString(36).slice(0, 6).toUpperCase(); };

// In-page canvas composer (navy bg + grid + cover-fit image + texts).
const makeCard = async ({ imgB64, title, urlText, ref, kicker, cta, frame }) => {
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 1920;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0B1026'; ctx.fillRect(0, 0, 1080, 1920);
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  for (let x = 0; x <= 1080; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1920); ctx.stroke(); }
  for (let y = 0; y <= 1920; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
  const img = new Image();
  img.src = 'data:image/png;base64,' + imgB64;
  await new Promise(r => { img.onload = r; img.onerror = r; });
  const { fx, fy, fw, fh } = frame;
  const s = Math.max(fw / img.width, fh / img.height);
  const sw = fw / s, sh = fh / s, sx = (img.width - sw) / 2, sy = Math.max(0, (img.height - sh) / 3);
  ctx.save();
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(fx, fy, fw, fh, 24) : ctx.rect(fx, fy, fw, fh); ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, fx, fy, fw, fh);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,176,58,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(fx, fy, fw, fh);
  ctx.fillStyle = '#FFB03A'; ctx.fillRect(80, 150, 180, 8);
  ctx.fillStyle = '#35C4D9'; ctx.font = '600 30px Helvetica, Arial, sans-serif';
  ctx.fillText(kicker, 80, 230);
  const wrap = (text, x, y, maxW, lh, max) => {
    const words = String(text).split(' '); let line = '', lines = 0;
    for (const w of words) {
      const t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, y); y += lh; line = w; if (++lines >= max - 1) { line += '…'; break; } }
      else line = t;
    }
    if (line) ctx.fillText(line, x, y);
    return y + lh;
  };
  ctx.fillStyle = '#F5F7FF'; ctx.font = '800 58px Helvetica, Arial, sans-serif';
  wrap(title, 80, 310, 920, 64, 2);
  ctx.fillStyle = '#F5F7FF'; ctx.font = '400 34px Helvetica, Arial, sans-serif';
  ctx.fillText(cta, 80, Math.max(fy + fh + 90, 1450));
  ctx.fillStyle = '#D9E0FF'; ctx.font = '500 30px Helvetica, Arial, sans-serif';
  ctx.fillText(urlText, 80, 1630);
  ctx.fillStyle = '#FFB03A'; ctx.font = '700 28px Helvetica, Arial, sans-serif';
  ctx.fillText('REF ' + ref, 80, 1690);
  return c.toDataURL('image/png');
};

const writePin = (key, pngB64, meta) => {
  fs.writeFileSync(path.join(outDir, key + '.png'), Buffer.from(pngB64.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(outDir, key + '.json'), JSON.stringify(meta, null, 2));
};

if (batchMode) {
  const count = Math.max(1, parseInt(argOf('batch') || '3', 10));
  const dateKey = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, '');
  const pool = CAMPAIGN.filter((it) => fs.existsSync(path.join(root, 'pins', 'campaign', 'art', it.art)));
  if (!pool.length) { console.error('no campaign art found'); process.exit(1); }
  const staticCount = Math.min(count, 3);
  let chosen;
  if (staticCount === 3) {
    // Un libro/tarot, un curso de goetia y un curso/herramienta de sigilos cada dia.
    const gLib = pool.filter((it) => /^(biblioteca|tarot)-/.test(it.key));
    const gGoe = pool.filter((it) => /^goetia-/.test(it.key));
    const gSig = pool.filter((it) => /^sigil-/.test(it.key));
    chosen = [gLib[dayNumber % gLib.length], gGoe[dayNumber % gGoe.length], gSig[dayNumber % gSig.length]].filter(Boolean);
  } else {
    const start = (dayNumber * count) % pool.length;
    chosen = [];
    for (let k = 0; k < Math.min(count, pool.length); k++) chosen.push(pool[(start + k) % pool.length]);
  }

  // limpia PNG ignorados por git y marcadores de campana antigua (>48h); no toca JSON versionados
  for (const f of fs.readdirSync(outDir)) {
    if (!/\.(png|gif|mp4)$/.test(f) && !/^s\d{2}-\d{8}-.*\.published$/.test(f)) continue;
    const fp = path.join(outDir, f);
    try { if (Date.now() - fs.statSync(fp).mtimeMs > 48 * 3600 * 1000) fs.unlinkSync(fp); } catch { /* ignore */ }
  }

  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 1 });
  let ok = 0;
  for (let i = 0; i < chosen.length; i++) {
    const it = chosen[i];
    const key = 's' + String(i).padStart(2, '0') + '-' + dateKey + '-' + it.key;
    const ref = refOf(key);
    try {
      const png = await renderPinCard(page, {
        artPath: path.join(root, 'pins', 'campaign', 'art', it.art),
        ...it.card, theme: it.theme,
      });
      const sep = it.url.includes('?') ? '&' : '?';
      const url = `${it.url}${sep}utm_source=pinterest&utm_medium=pin&utm_campaign=${it.utm}&utm_content=daily_${dateKey}_s${String(i).padStart(2, '0')}`;
      fs.writeFileSync(path.join(outDir, key + '.png'), png);
      fs.writeFileSync(path.join(outDir, key + '.json'), JSON.stringify({
        slug: key, slot: i, type: 'campaign', url, title: it.title, description: it.description,
        alt: it.alt, board: it.board, ref, generated: new Date().toISOString(),
      }, null, 2));
      ok++;
      console.log('batch pin ok: ' + key);
    } catch (e) {
      console.warn('batch pin FAILED: ' + key + ' — ' + (e && e.message ? e.message : e));
    }
  }
  if (count >= 4) {
    const gi = GIF_CAMPAIGN[dayNumber % GIF_CAMPAIGN.length];
    const gkey = 's03-' + dateKey + '-' + gi.key;
    const gref = refOf(gkey);
    try {
      const artA = path.join(root, 'pins', 'campaign', 'art', gi.artA);
      const artB = gi.artB ? path.join(root, 'pins', 'campaign', 'art', gi.artB) : null;
      const gifDir = path.join(root, 'pins', 'output', 'gifs');
      const sizes = await renderPinGif(page, {
        artPathA: artA, artPathB: artB, ...gi.card, theme: gi.theme,
        outPath: path.join(gifDir, gkey + '.gif'),
        outMp4Path: path.join(outDir, gkey + '.mp4'),
        frames: 40,
      });
      const sep = gi.url.includes('?') ? '&' : '?';
      const url = `${gi.url}${sep}utm_source=pinterest&utm_medium=pin&utm_campaign=${gi.utm}&utm_content=daily_${dateKey}_s03`;
      fs.writeFileSync(path.join(outDir, gkey + '.json'), JSON.stringify({
        slug: gkey, slot: 3, type: 'gif', url, title: gi.title, description: gi.description,
        alt: gi.alt, board: gi.board, ref: gref, generated: new Date().toISOString(),
      }, null, 2));
      ok++;
      console.log('batch gif ok: ' + gkey + ' (gif ' + Math.round(sizes.gif / 1024) + ' KB, mp4 ' + Math.round(sizes.mp4 / 1024) + ' KB)');
    } catch (e) {
      console.warn('batch gif FAILED: ' + gkey + ' — ' + (e && e.message ? e.message : e));
    }
  }
  await browser.close();
  server.close();
  console.log(`batch done: ${ok}/${count} pins -> ${outDir}`);
  process.exit(ok > 0 ? 0 : 1);
}

// ---- single mode (manual): tool of the day, idempotent ----
const slug = forceSlug || slugs[dayNumber % slugs.length];
const outFile = path.join(outDir, slug + '.png');
if (fs.existsSync(outFile)) {
  const age = Date.now() - fs.statSync(outFile).mtimeMs;
  if (age < 20 * 3600 * 1000 && !forceSlug) {
    console.log('daily pin already fresh: ' + slug);
    console.log(outFile);
    process.exit(0);
  }
}

const ref = refOf(slug + '|pin');
const pretty = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
const siteUrl = 'https://cha0smagicklabs.com/tools/' + slug + '.html?utm_source=pinterest&utm_medium=pin&utm_campaign=daily';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(`${base}/tools/${slug}.html`, { waitUntil: 'load' });
await page.waitForTimeout(1500); // let tool JS render its demo UI
const shot = await page.screenshot({ clip: { x: 0, y: 0, width: 1080, height: 1260 } });
const card = await page.evaluate(makeCard, {
  imgB64: shot.toString('base64'), title: pretty,
  urlText: 'cha0smagicklabs.com/tools/' + slug, ref,
  kicker: 'CHA0SMAGICK LABS · HERRAMIENTA GRATIS', cta: 'Úsala gratis ahora — sin registro',
  frame: { fx: 50, fy: 430, fw: 980, fh: 990 },
});

fs.writeFileSync(outFile, Buffer.from(card.split(',')[1], 'base64'));
fs.writeFileSync(path.join(outDir, slug + '.json'), JSON.stringify({ slug, url: siteUrl, title: pretty, ref, generated: new Date().toISOString() }, null, 2));

console.log('daily pin: ' + slug + ' (' + (dayNumber % slugs.length + 1) + '/' + slugs.length + ')');
console.log(outFile);
await browser.close();
server.close();
