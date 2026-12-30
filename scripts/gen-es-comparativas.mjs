// Genera /es/comparativas/<slug>.html (12 comparativas) + hub. Datos de
// AUDITORIA-COMPETITIVA-12APPS.md, leídos de Play el 7 dic 2026.
//   node scripts/gen-es-comparativas.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASE = 'https://cha0smagicklabs.com';
const UTM = (slug) => `utm_source=cha0smagicklabs&utm_medium=web&utm_campaign=comparativas&utm_content=${slug}`;

const DATA = [
  {
    slug: 'creador-de-sigilos', app: 'Creador de Sigilos Caóticos', pkg: 'com.app.goetiansealsgeneratorapp', price: '3.99', own: '100+ instalaciones · 5,0 con 24 valoraciones',
    rivals: [['Sigil Maker (hetz.azul)', '100+', 'sin valoración pública', 'gratis + compras dentro'], ['Lumen Altar', '100+', '2,0', 'gratis + compras dentro'], ['Arcadia Sigil', '100+', 'sin valoración', 'gratis + anuncios + compras']],
    win: ['Seis alfabetos ocultistas y kameas planetarias en la misma app.', 'Entropía criptográfica: no hay dos sigilos iguales.', 'Biblioteca con acción de destruir cuando el trabajo se manifestó.'],
    lose: ['Volumen: los tres competidores están por delante en instalaciones y Sigil Maker ofrece 15 tradiciones frente a nuestros 6 alfabetos.', 'No hay horas planetarias calculadas (Lumen sí las tiene).', 'No hay IA ni lectura automática del sigilo.'],
    verdict: 'Si lo que quieres es un generador serio, sin anuncios y sin cuenta, esta es la opción más limpia. Si buscas el mayor número de tradiciones y no te importan los anuncios, Sigil Maker (hetz.azul) tiene 15.',
  },
  {
    slug: 'goetia-72-espiritus', app: 'Goetia: 72 Espíritus y Sellos', pkg: 'com.cha0smagick.sigilgeneratorfinal', price: '3.99', own: '50+ instalaciones · sin valoraciones públicas aún',
    rivals: [['Goetia (com.goetia.goetia)', '1K+', '4,2', 'gratis + anuncios + compras'], ['Arcadia Solomon', '1K+', '2,9', 'gratis + anuncios + compras'], ['GOETIA//VM', '50+', 'sin valoración', 'gratis + compras']],
    win: ['Los 72 espíritus con sello, rango, correspondencias y orden de invocación escrita.', 'Altar, registro de operaciones y exportación del diario a PDF.', 'Horas planetarias calculadas por ubicación.'],
    lose: ['Volumen: el primero tiene 1K+ instalaciones y 4,2; nosotros 50+.', 'Ellos añaden lecturas asistidas (Astar lee cartas y café); aquí no hay IA.', 'GOETIA//VM ofrece una experiencia de arte que aquí no existe.'],
    verdict: 'Para trabajar —no para mirar— este es el grimorio operativo más completo de los tres. Para una experiencia visual, GOETIA//VM; para volumen y valoraciones, el primero.',
  },
  {
    slug: 'noctem-kit-cazafantasmas', app: 'NOCTEM: Kit Cazafantasmas', pkg: 'com.cha0smagicklabs.noctemapp', price: '9.99', own: '10+ instalaciones',
    rivals: [['GhostTube SLS Camera', '5M+', '4,2 (21K)', 'gratis + anuncios + compras'], ['Ghost Hunting Tools (weaseldev)', '1M+', '4,3 (50,8K)', 'gratis + anuncios + compras'], ['GhostTube SLS (jcutting)', '5M+', '4,2 (21K)', 'gratis + anuncios + compras']],
    win: ['Protocolo de investigación escrito y registro de sesión con Z-score y p-valor.', 'SLS, EVP, EMF, temperatura y spirit box en una sola suite.', 'Informe de sesión exportable.'],
    lose: ['Volumen brutal: 5M+ frente a 10+.', 'Ellos son gratis con anuncios; aquí se paga una vez.', 'Su banco de palabras y su comunidad son mayores.'],
    verdict: 'Si investigas en serio y quieres método y registro, NOCTEM. Si quieres la app que todo el mundo usa y no te importan los anuncios, GhostTube.',
  },
  {
    slug: 'tarot-rider-waite', app: 'Tarot Rider-Waite Completo', pkg: 'com.cha0smagick.unofficialraiderwaite', price: '9.99', own: '50+ instalaciones',
    rivals: [['Tarot Rider Waite (tarotgratis)', '50K+', '4,7 (1,42K)', 'gratis + anuncios + compras'], ['Learn Tarot Cards', '100K+', '4,1 (1,24K)', 'gratis + compras']],
    win: ['Las 78 cartas, no solo los 22 arcanos mayores.', 'Interpretaciones al derecho y al revés, ocho tiradas, historial y siete idiomas.', 'Modo aprendizaje con preguntas sobre la carta real.'],
    lose: ['El líder hace lo mismo con 50K+ instalaciones y gratis.', 'Nuestro precio (9,99) es el más alto de la comparación.', 'Sin compatibilidad ni sinastría de cartas.'],
    verdict: 'Si quieres el mazo completo y un modo de estudio, aquí está. Si quieres empezar gratis y con anuncios, el primero.',
  },
  {
    slug: 'fases-lunares', app: 'Fases Lunares y Calendario', pkg: 'com.lunarapp.app', price: '3.99', own: '10+ instalaciones',
    rivals: [['My Moon Phase', '1M+', '4,9 (58,5K)', 'gratis + compras'], ['Phases of the Moon', '1M+', '4,8 (63,6K)', 'gratis + anuncios'], ['Moon Phase Calendar (universetoday)', '10M+', '3,9 (101K)', 'gratis + anuncios']],
    win: ['Planificador ritual sincronizado con la luna, que ninguno de los tres tiene.', 'Guía por fase: magia, manifestación, siembra, descanso.', 'Calendario con eclipses y fase por ubicación.'],
    lose: ['Ellos dan salida y puesta de sol y luna, y planetas; aquí no.', 'Volumen: 1M+ y 10M+ frente a 10+.', 'Sin anuncios, pero de pago.'],
    verdict: 'Para quien planifica trabajo lunar y quiere la capa mágica, esta. Para astronomía pura, My Moon Phase.',
  },
  {
    slug: 'dream-machine', app: 'Sueño Lúcido: Dream Machine', pkg: 'com.cha0smagick.dreammachine', price: '3.99', own: '10+ instalaciones',
    rivals: [['Awoken', '1M+', '4,4 (22,3K)', 'gratis + anuncios + compras'], ['Lucidity', '100K+', '4,8 (8,44K)', 'gratis + compras'], ['Oniri', '10K+', '3,7 (748)', 'gratis + compras']],
    win: ['MILD, WILD, SSILD y ahora WBTB como protocolo completo.', 'Reality checks programados, diario rápido y señales de sueño.', 'Pago único, sin anuncios ni suscripción.'],
    lose: ['Lucidity ofrece interpretación con IA; aquí no hay IA.', 'Awoken tiene PIN y notificación silenciosa desde hace años.', 'Volumen: 1M+ frente a 10+.'],
    verdict: 'Entrenamiento estructurado y sin anuncios, a precio de café. Para interpretación automática, Lucidity.',
  },
  {
    slug: 'oraculo-runico', app: 'VÖLVA — Oráculo Rúnico Vikingo', pkg: 'com.japps.norse_oracle', price: '3.99', own: '10+ instalaciones',
    rivals: [['Runic Divination', '500K+', '4,8 (19,5K)', 'gratis + anuncios + compras'], ['Futhark (com.runicdream)', '1K+', '4,0', 'gratis + compras'], ['Odin Rune Divination', '500K+', '4,8 (19,5K)', 'gratis + anuncios']],
    win: ['24 tiradas con geometría propia.', 'Tirada libre de tres runas, como tirar piedras.', 'Lectura por pregunta, no horóscopo genérico.'],
    lose: ['Ellos tienen una comunidad enorme y un modo de aprendizaje más pulido.', 'Sin vídeos ni cursos; aquí solo lectura.', 'Volumen: 500K+ frente a 10+.'],
    verdict: 'El catálogo de tiradas más amplio que he visto en una app rúnica. Si quieres aprender desde cero, el primero tiene más material didáctico.',
  },
  {
    slug: 'test-esp-zener', app: 'Test ESP: Cartas Zener y PSI', pkg: 'com.cha0smagicklabs.zenercards', price: '2.99', own: '10+ instalaciones',
    rivals: [['Psychic Trainer', '500+', 'sin valoración', 'gratis'], ['ESP Test (com.overninethousand)', '100+', 'sin valoración', 'gratis + anuncios'], ['Sixth App', '10+', 'sin valoración', 'gratis + compras']],
    win: ['Protocolo Zener y análisis estadístico con sigma y p-valor.', 'Ahora cada sesión publica la huella SHA-256 de su semilla antes de la primera tirada: la secuencia se puede recomputar y verificar.', 'Ocho diseños de dorso y entrenamiento guiado.'],
    lose: ['Psychic Trainer ya se anunciaba como "provably fair" con servidor; nosotros lo hacemos local.', 'Nicho diminuto: nadie pasa de 500 instalaciones.', 'Sin componente social.'],
    verdict: 'El único que separa la prueba del juguete con estadística real y verificación local. Todos somos pequeños aquí.',
  },
  {
    slug: 'i-ching-64-hexagramas', app: 'I Ching: 64 Hexagramas', pkg: 'com.app.ichingoracle', price: '3.99', own: '10+ instalaciones',
    rivals: [['Visionary I Ching', '100K+', '4,9 (3,27K)', 'gratis + compras'], ['I Ching Free (es.codeserk)', '10K+', '4,8 (1,61K)', 'gratis'], ['Changes', '1K+', '4,8 (149)', 'gratis + compras']],
    win: ['Tirada tradicional de tres monedas y también registro manual de monedas físicas.', '64 hexagramas con líneas móviles, transformado y registro de consultas.', 'Sin conexión y sin anuncios.'],
    lose: ['Volumen: 100K+ frente a 10+.', 'Visionary usa una versión moderna muy valorada; aquí el texto es tradicional.', 'Sin sincronización entre dispositivos.'],
    verdict: 'Para consultar en serio, con monedas de verdad y guardando el histórico. Si buscas la reinterpretación moderna, Visionary.',
  },
  {
    slug: 'carta-natal', app: 'Carta Natal: Lector Astral', pkg: 'com.cha0smagicklabs.astralchart', price: '6.99', own: '5+ instalaciones',
    rivals: [['AstroMatrix', '1M+', '4,5 (31,1K)', 'gratis + anuncios + compras'], ['AstroBook', '50K+', '4,8 (606)', 'gratis'], ['My Natal Chart', '500+', '5,0', 'gratis + compras']],
    win: ['Cálculo completo en el dispositivo: planetas, casas y aspectos.', 'Sinastría entre dos cartas guardadas, con aspectos cruzados.', 'Informe en PDF y sin cuenta.'],
    lose: ['AstroMatrix añade tránsitos, sinastría y compatibilidad con mucho más volumen.', 'Volumen: 1M+ frente a 5+.', 'Sin horóscopo diario.'],
    verdict: 'Privacidad real: los datos de nacimiento no salen del móvil. Para variedad de funciones sociales, AstroMatrix.',
  },
  {
    slug: 'proyeccion-astral', app: 'Lucid Dream: Proyección Astral', pkg: 'com.cha0smagicklabs.luciddreamer', price: '8.99', own: '1+ instalaciones',
    rivals: [['Astral Projection (com.astral.projection)', '5K+', '4,6 (72)', 'gratis + anuncios'], ['Cosmic Astral', '1K+', 'sin valoración', 'gratis + compras'], ['Astral University', '5K+', '3,5 (15)', 'gratis + compras']],
    win: ['Binaurales delta y theta, temporizador OBE de 90 minutos y diario en la misma app.', 'Estadísticas de sueño y de noches lúcidas.', 'PIN para proteger el diario.'],
    lose: ['Ellos tienen guías de audio narradas.', 'Volumen: 5K+ frente a 1+.', 'Precio alto para lo que ofrece el mercado gratis.'],
    verdict: 'Herramienta completa y privada. Si necesitas que alguien te hable durante la inducción, el primero.',
  },
  {
    slug: 'mapa-paranormal', app: 'Eerie Roads: Mapa Paranormal', pkg: 'com.cha0smagicklabs.eerieroads', price: '4.99', own: '5+ instalaciones',
    rivals: [['Haunted Maps', '10K+', '4,0 (40)', 'gratis + anuncios'], ['Paranormal Territory 2', '100K+', '3,8 (2,99K)', 'gratis'], ['Ghost Lab', '100K+', 'sin valoración', 'gratis + anuncios']],
    win: ['No es un mapa de lugares embrujados: es una herramienta de intención y sincronicidad.', 'Coordenadas de caos que rompen tu ruta habitual y registro con mapa.', 'Sin cuenta y sin anuncios.'],
    lose: ['Quien busca "lugares embrujados" no lo encuentra aquí: es otro producto.', 'Volumen: 10K+ frente a 5+.', 'El escaneo cuántico necesita conexión.'],
    verdict: 'Si lo que quieres es un paseo que no sea siempre igual, esto. Si buscas un listado de sitios encantados, Haunted Maps.',
  },
];

const STYLE = `<style>
:root{--navy:#030303;--card:#0a0a0a;--amber:#c0a060;--cyan:#c0a060;--white:#f0f0f0;--muted:#a0a0a0;--line:rgba(255,255,255,.08)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--navy);color:var(--white);font:17px/1.75 'Segoe UI','Roboto','Helvetica Neue',Helvetica,Arial,sans-serif;max-width:840px;margin:0 auto;padding:24px 20px 60px}
a{color:var(--cyan);text-decoration:none}a:hover{text-decoration:underline}
.kicker{color:var(--cyan);text-transform:uppercase;letter-spacing:5px;font-size:13px;font-weight:700;margin-bottom:10px}
h1{font-size:clamp(28px,5vw,42px);line-height:1.2;font-weight:800;margin:8px 0 12px}
h2{font-size:24px;font-weight:800;color:var(--amber);margin:38px 0 12px}
p{margin:12px 0;color:#999}
.lede{font-size:19px;color:var(--muted)}
table{width:100%;border-collapse:collapse;margin:20px 0;font-size:14px}
th,td{border:1px solid var(--line);padding:10px 12px;text-align:left;vertical-align:top}
th{background:var(--card);color:var(--amber)}td{color:#999}
.callout{background:var(--card);border-left:4px solid var(--amber);border-radius:10px;padding:16px 20px;margin:24px 0}
.btn{display:inline-block;background:var(--amber);color:#12100a;font-weight:800;padding:11px 20px;border-radius:10px;margin-top:8px}
footer{margin-top:44px;padding-top:18px;border-top:1px solid var(--line);font-size:14px;color:var(--muted)}
</style>`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(d) {
  const url = `${BASE}/es/comparativas/${d.slug}.html`;
  const buy = `https://play.google.com/store/apps/details?id=${d.pkg}&referrer=${encodeURIComponent(UTM(d.slug))}`; // Play solo lee referrer
  const rows = d.rivals.map(([n, i, r, p]) => `<tr><td>${esc(n)}</td><td>${esc(i)}</td><td>${esc(r)}</td><td>${esc(p)}</td></tr>`).join('\n');
  const faq = [
    [`¿${d.app} es de pago?`, `Sí: pago único de $${d.price}, sin suscripción ni anuncios. Los competidores de esta comparativa son gratis con anuncios o compras dentro de la app.`],
    [`¿Funciona sin conexión?`, 'Sí. Todo el cálculo y los datos viven en el teléfono.'],
    ['¿Los datos de la comparativa son actuales?', 'Instalaciones, valoración y modelo de precio se leyeron de Google Play el 7 de diciembre de 2026. Cambian con el tiempo.'],
  ];
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.app)} frente a la competencia: comparativa 2026</title>
<meta name="description" content="Comparativa real de ${esc(d.app)} con sus competidores en Google Play: instalaciones, valoración, precio y qué gana cada uno. Datos del 7 de diciembre de 2026.">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${url}">
<link rel="alternate" hreflang="x-default" href="${url}">
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: `${d.app} frente a la competencia`, inLanguage: 'es', datePublished: '2026-12-07', dateModified: '2026-12-07', mainEntityOfPage: url },
      { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  })}</script>
${STYLE}
</head>
<body>
<main>
<div class="kicker">Cha0smagick Labs · comparativa · español</div>
<h1>${esc(d.app)} frente a la competencia</h1>
<p class="lede">Qué hacen ellos, qué hacemos nosotros y dónde perdemos. Sin adornos: los datos son de Google Play del 7 de diciembre de 2026.</p>

<h2>Los números</h2>
<table>
<thead><tr><th>App</th><th>Instalaciones</th><th>Valoración</th><th>Modelo</th></tr></thead>
<tbody>
<tr><td><strong>${esc(d.app)}</strong> (esta)</td><td>${esc(d.own)}</td><td>—</td><td>pago único $${d.price}</td></tr>
${rows}
</tbody>
</table>

<h2>Dónde ganamos</h2>
<ul>${d.win.map(w => `<li>${esc(w)}</li>`).join('')}</ul>

<h2>Dónde perdemos</h2>
<ul>${d.lose.map(l => `<li>${esc(l)}</li>`).join('')}</ul>

<div class="callout">
<p><strong>Veredicto.</strong> ${esc(d.verdict)}</p>
<a class="btn" href="${buy}" target="_blank" rel="noopener">Ver ${esc(d.app)} en Google Play — $${d.price}</a>
</div>

<h2>Preguntas frecuentes</h2>
${faq.map(([q, a]) => `<h2 style="font-size:18px;margin-top:22px">${esc(q)}</h2><p>${esc(a)}</p>`).join('\n')}

<p style="margin-top:30px"><a href="/es/apps/${appSlug(d.pkg)}.html">Ficha completa de ${esc(d.app)}</a> · <a href="/es/comparativas/">Todas las comparativas</a> · <a href="/es/apps/">Las 12 apps</a></p>
</main>
<footer><p>© 2026 Cha0smagick Labs · Datos leídos de Google Play el 7 dic 2026</p></footer>
</body>
</html>`;
}

function appSlug(pkg) {
  const map = {
    'com.app.goetiansealsgeneratorapp': 'creador-de-sigilos-caoticos',
    'com.cha0smagick.sigilgeneratorfinal': 'goetia-72-espiritus',
    'com.cha0smagicklabs.noctemapp': 'noctem-kit-cazafantasmas',
    'com.cha0smagick.unofficialraiderwaite': 'tarot-rider-waite-completo',
    'com.lunarapp.app': 'fases-lunares-calendario',
    'com.cha0smagick.dreammachine': 'dream-machine-sueno-lucido',
    'com.japps.norse_oracle': 'volva-oraculo-runico',
    'com.cha0smagicklabs.zenercards': 'test-esp-cartas-zener',
    'com.app.ichingoracle': 'i-ching-64-hexagramas',
    'com.cha0smagicklabs.astralchart': 'carta-natal-lector-astral',
    'com.cha0smagicklabs.luciddreamer': 'lucid-dream-proyeccion-astral',
    'com.cha0smagicklabs.eerieroads': 'eerie-roads-mapa-paranormal',
  };
  return map[pkg];
}

const dir = path.join(ROOT, 'es', 'comparativas');
fs.mkdirSync(dir, { recursive: true });
for (const d of DATA) fs.writeFileSync(path.join(dir, `${d.slug}.html`), page(d), 'utf8');
console.log('comparativas escritas:', DATA.length);

// Hub
const hub = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Las 12 apps frente a su competencia: comparativas 2026</title>
<meta name="description" content="Comparativas honestas de las 12 apps de Cha0smagick Labs contra sus competidores en Google Play: números, ventajas y desventajas.">
<link rel="canonical" href="${BASE}/es/comparativas/">
<link rel="alternate" hreflang="es" href="${BASE}/es/comparativas/">
<link rel="alternate" hreflang="x-default" href="${BASE}/es/comparativas/">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Las 12 apps frente a su competencia',
  inLanguage: 'es',
  url: `${BASE}/es/comparativas/`,
  hasPart: DATA.map(d => ({ '@type': 'Article', name: `${d.app} frente a la competencia`, url: `${BASE}/es/comparativas/${d.slug}.html` })),
})}</script>
${STYLE}
</head>
<body>
<main>
<div class="kicker">Cha0smagick Labs · comparativas · español</div>
<h1>Las 12 apps frente a su competencia</h1>
<p class="lede">Cada página compara una app con las que de verdad le compiten en Play, con datos del 7 de diciembre de 2026, y dice también dónde perdemos.</p>
<ul>
${DATA.map(d => `<li><a href="/es/comparativas/${d.slug}.html">${esc(d.app)}</a></li>`).join('\n')}
</ul>
<p><a href="/es/apps/">Las 12 apps en español</a> · <a href="/es/">Hub en español</a> · <a href="/tools/">70 herramientas gratis</a></p>
</main>
<footer><p>© 2026 Cha0smagick Labs</p></footer>
</body>
</html>`;
fs.writeFileSync(path.join(dir, 'index.html'), hub, 'utf8');
console.log('hub escrito');
