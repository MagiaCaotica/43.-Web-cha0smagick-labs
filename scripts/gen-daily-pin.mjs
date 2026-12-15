// Branded pin generator (dual mode):
//  - single (default): tool-of-the-day -> 1080x1920 PNG. Deterministic rotation
//    (dayNumber % N), idempotent re-runs. Used for manual runs.
//  - --batch N: generates N DISTINCT pins (slots s00..sNN) from a rotating
//    pool of tools + blog posts, for the hourly Pinterest publishing job.
//    Cleans pins older than 48h.
// Run: node scripts/gen-daily-pin.mjs [--slug <tool-slug>] [--batch 11]
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { renderPinGif } from './pin-gif.mjs';
import { generateUniqueImage, loadArtHistory, saveArtHistory } from './pin-art.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const argOf = (name) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : null; };
const forceSlug = argOf('slug');
const batchMode = args.includes('--batch') || args.includes('--slot');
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
  {
    key: 'free-goetia-guide', art: 'goetia-01.jpg', theme: 'crimson', board: 'Occult Apps',
    url: 'https://cha0smagicklabs.com/blog/goetic-magic-beginners-guide.html', utm: 'free_goetia_guide_2026_12',
    title: "Goetia without the noise: free beginner's guide",
    description: "A free guide to the 72 spirits of Solomon: what they are, how the seals work, the step-by-step invocation order and the safety rules to read before your first ritual. No signup.",
    alt: 'Círculo mágico dorado con símbolos antiguos sobre piedra, velas y brasas',
    card: { kicker: 'Cha0smagick Labs · Free guide', titleHtml: 'Goetia,<br>without the <em>noise</em>', badge: 'FREE <small>read online</small>', cta: 'Read the guide', foot: 'The 72 spirits, the seals and the ritual order. No signup, no upsell to start.' },
  },
  {
    key: 'free-chaos-guide', art: 'biblioteca-02.jpg', theme: 'purple', board: 'Chaos Magick',
    url: 'https://cha0smagicklabs.com/blog/chaos-magick-beginners-complete-guide.html', utm: 'free_chaos_guide_2026_12',
    title: 'Chaos magic from zero: free complete guide',
    description: 'What chaos magic is, how sigils and gnosis work, and a four-week practice plan you can start today. A free guide for beginners with no tools or lineage required.',
    alt: 'Libro antiguo abierto del que salen símbolos dorados entre humo morado',
    card: { kicker: 'Cha0smagick Labs · Free guide', titleHtml: 'Chaos magick,<br><em>from zero</em>', badge: 'FREE <small>no signup</small>', cta: 'Start reading', foot: 'What it is, how sigils and gnosis work, and a 4-week plan you can actually follow.' },
  },
  {
    key: 'free-servitor-guide', art: 'biblioteca-02.jpg', theme: 'purple', board: 'Chaos Magick',
    url: 'https://cha0smagicklabs.com/blog/how-to-create-magickal-servitor.html', utm: 'free_servitor_guide_2026_12',
    title: 'How to create a servitor: free step-by-step guide',
    description: 'Design, name, charge, feed and banish a thought form, with the safety rules most guides skip. A free, practical servitor guide for chaos magick beginners.',
    alt: 'Libro antiguo abierto con símbolos dorados flotando entre humo morado',
    card: { kicker: 'Cha0smagick Labs · Free guide', titleHtml: 'Your first<br><em>servitor</em>', badge: 'FREE <small>step by step</small>', cta: 'Learn the steps', foot: 'Design, name, charge and banish it cleanly, with the safety rules most guides leave out.' },
  },
  {
    key: 'free-sigil-guide', art: 'sigil-02.jpg', theme: 'purple', board: 'Sigil Magick',
    url: 'https://cha0smagicklabs.com/sigil-magic-complete-guide.html', utm: 'free_sigil_guide_2026_12',
    title: 'Sigil magic: the free complete guide',
    description: 'What a sigil really is, how to create and charge one, and the three mistakes that ruin most sigils. A free complete guide to sigil magic, from statement to release.',
    alt: 'Sigilo luminoso morado y dorado flotando en un haz de luz entre libros viejos',
    card: { kicker: 'Cha0smagick Labs · Free guide', titleHtml: 'Sigils that<br><em>make sense</em>', badge: 'FREE <small>read online</small>', cta: 'Read the method', foot: 'What a sigil is, how to charge it and the three mistakes that ruin most of them.' },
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

// Prompts base por tema. Cada pin genera imagenes NUEVAS con NVIDIA FLUX
// (nunca reutiliza los JPG de pins/campaign/art) y un historial de hashes
// impide que se repita ninguna imagen dentro del GIF ni entre GIFs.
const ART_PROMPTS = {
  biblioteca: [
    'A floating stack of ornate black leather grimoires with gold filigree covers, dark altar, purple and amber smoke, glowing sigils, candlelight, deep black background, cinematic, premium mystical art, no text',
    'An open ancient grimoire on a black altar, pages lifting into the air turning into glowing golden symbols, purple smoke, candlelight, deep black background, cinematic, no text',
    'An overhead flat lay of old occult books, black candles, crystals and gold amulets on dark wood, moody candlelight, rich purple and gold tones, editorial photo, no text',
  ],
  tarot: [
    'A glowing star map inside an ornate golden circle frame, purple light, dark background, cinematic, sharp detail, no text',
    'A glowing golden geometric mandala floating over dark purple smoke, rich colors, cinematic lighting, detailed, no text',
  ],
  goetia: [
    'An ornate golden occult sigil circle with concentric seal marks glowing on black stone, crimson embers, ritual candles, dark smoky temple, dramatic chiaroscuro, hyper detailed, no text',
    'A bronze horned demon mask medallion floating in dark smoke, glowing gold runes around it, red embers, black background, ritual atmosphere, cinematic, no text',
    'An ancient sealed bronze book with a glowing golden sigil on its cover, dark altar, smoke, red candles, cinematic, no text',
  ],
  sigil: [
    'Close-up of a hand drawing a glowing golden sigil with a black quill on dark parchment, luminous geometric lines, ink droplets, candlelit desk, black and gold, cinematic detail, no text',
    'A luminous purple and gold sigil floating in a beam of light inside a dark occult library, dust in the air, old books, cinematic, mystical, high detail, no text',
    'A glowing golden sigil drawn in salt on a dark stone floor, candlelight, purple smoke, cinematic, no text',
  ],
  generator: [
    'Pixel art of a retro computer terminal conjuring a glowing cyan and magenta chaos sigil from sparks, dark room, CRT glow, occult symbols, 16-bit aesthetic, no text',
  ],
};

const ART_FILES = {
  biblioteca: ['biblioteca-01.jpg', 'biblioteca-02.jpg', 'biblioteca-03.jpg'],
  tarot: ['tarot-01.jpg', 'tarot-02.jpg'],
  goetia: ['goetia-01.jpg', 'goetia-02.jpg', 'goetia-03.jpg'],
  sigil: ['sigil-01.jpg', 'sigil-02.jpg', 'sigil-03.jpg'],
  generator: ['generator-01.jpg'],
};

function groupOf(it) {
  return it.art.startsWith('biblioteca') ? 'biblioteca'
    : it.art.startsWith('tarot') ? 'tarot'
    : it.art.startsWith('goetia') ? 'goetia'
    : it.art.startsWith('sigil') ? 'sigil' : 'generator';
}

function motionOf(grp) {
  return grp === 'biblioteca' ? 'library' : grp === 'tarot' ? 'tarot' : grp === 'goetia' ? 'goetia' : grp === 'generator' ? 'pixel' : 'sigil';
}

function selectDaily(pool, day) {
  // 2 pines de valor gratis (herramienta/guias) + 1 biblioteca 19.99 + 1 curso.
  const free = pool.filter((it) => it.key === 'sigil-generador' || it.key.startsWith('free-'));
  const lib = pool.filter((it) => /^(biblioteca|tarot)-/.test(it.key));
  const course = pool.filter((it) => it.key.startsWith('goetia-') || (it.key.startsWith('sigil-') && it.key !== 'sigil-generador'));
  const f1 = free[((day * 2) % free.length + free.length) % free.length];
  let f2 = free[((day * 2 + 1) % free.length + free.length) % free.length];
  if (f2 && f1 && f2.key === f1.key) f2 = free[(free.indexOf(f2) + 1) % free.length];
  const libItem = lib[((day % lib.length) + lib.length) % lib.length];
  const courseItem = course[((day % course.length) + course.length) % course.length];
  return [f1, f2, libItem, courseItem].filter(Boolean);
}

if (batchMode) {
  const dateKey = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10).replace(/-/g, '');
  const pool = CAMPAIGN.filter((it) => fs.existsSync(path.join(root, 'pins', 'campaign', 'art', it.art)));
  if (!pool.length) { console.error('no campaign art found'); process.exit(1); }
  const daily = selectDaily(pool, dayNumber);

  const slotArg = argOf('slot');
  let targets;
  if (slotArg !== null) {
    const s = parseInt(slotArg, 10);
    if (!Number.isInteger(s) || s < 0 || s > 3 || !daily[s]) { console.error('slot invalido: ' + slotArg); process.exit(1); }
    targets = [{ item: daily[s], slot: s }];
  } else {
    const n = Math.min(Math.max(1, parseInt(argOf('batch') || '4', 10)), daily.length);
    targets = daily.slice(0, n).map((item, slot) => ({ item, slot }));
  }

  // limpia PNG/GIF/MP4 ignorados por git y marcadores de campana antigua (>48h); no toca JSON versionados
  for (const f of fs.readdirSync(outDir)) {
    if (!/\.(png|gif|mp4)$/.test(f) && !/^s\d{2}-\d{8}-.*\.published$/.test(f)) continue;
    const fp = path.join(outDir, f);
    try { if (Date.now() - fs.statSync(fp).mtimeMs > 48 * 3600 * 1000) fs.unlinkSync(fp); } catch { /* ignore */ }
  }

  const historyFile = path.join(root, 'data', 'pinterest-art-history.json');
  const history = loadArtHistory(historyFile);
  const gifDir = path.join(root, 'pins', 'output', 'gifs');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-art-'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1500 }, deviceScaleFactor: 1 });
  let ok = 0;
  for (const { item: it, slot } of targets) {
    const key = 's' + String(slot).padStart(2, '0') + '-' + dateKey + '-' + it.key;
    const ref = refOf(key);
    try {
      const grp = groupOf(it);
      const motion = motionOf(grp);
      const prompts = ART_PROMPTS[grp];
      const baseIdx = ((dayNumber + slot) % prompts.length + prompts.length) % prompts.length;
      const promptA = prompts[baseIdx];
      const hasB = motion !== 'pixel' && prompts.length > 1;
      const promptB = hasB ? prompts[(baseIdx + 1) % prompts.length] : null;

      const files = ART_FILES[grp];
      const fallbackA = path.join(root, 'pins', 'campaign', 'art', files[baseIdx % files.length]);
      const fallbackB = hasB ? path.join(root, 'pins', 'campaign', 'art', files[(baseIdx + 1) % files.length]) : null;

      const artA = path.join(tmp, key + '-a.jpg');
      const imgA = await generateUniqueImage({ prompt: promptA, outPath: artA, history, fallbackArtPath: fallbackA, label: key + 'A' });
      saveArtHistory(historyFile, history.hashes);
      let artB = null, imgB = null;
      if (hasB) {
        artB = path.join(tmp, key + '-b.jpg');
        imgB = await generateUniqueImage({ prompt: promptB, outPath: artB, history, fallbackArtPath: fallbackB, label: key + 'B' });
        saveArtHistory(historyFile, history.hashes);
      }

      const sizes = await renderPinGif(page, {
        artPathA: artA, artPathB: artB, motion, ...it.card, theme: it.theme,
        outPath: path.join(gifDir, key + '.gif'),
        outMp4Path: path.join(outDir, key + '.mp4'),
        frames: 40,
      });
      const sep = it.url.includes('?') ? '&' : '?';
      const url = `${it.url}${sep}utm_source=pinterest&utm_medium=pin&utm_campaign=${it.utm}&utm_content=daily_${dateKey}_s${String(slot).padStart(2, '0')}`;
      fs.writeFileSync(path.join(outDir, key + '.json'), JSON.stringify({
        slug: key, slot, type: 'video', motion, url,
        title: it.title, description: it.description, alt: it.alt, board: it.board, ref,
        artHashes: [imgA.hash, imgB && imgB.hash].filter(Boolean),
        generated: new Date().toISOString(),
      }, null, 2));
      ok++;
      console.log('pin OK ' + key + ' [' + motion + '] imagenes nuevas A=' + imgA.hash.slice(0, 10) + '(' + imgA.source + ')' + (imgB ? ' B=' + imgB.hash.slice(0, 10) + '(' + imgB.source + ')' : '') + ' gif=' + Math.round(sizes.gif / 1024) + 'KB mp4=' + Math.round(sizes.mp4 / 1024) + 'KB');
    } catch (e) {
      console.warn('pin FAILED ' + key + ' - ' + (e && e.message ? e.message : e));
    }
  }
  await browser.close();
  server.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`batch done: ${ok}/${targets.length} pins animados -> ${outDir}`);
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
