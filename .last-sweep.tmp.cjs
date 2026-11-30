const fs = require('fs');
const path = require('path');
const ROOT = process.cwd();
const write = process.argv.includes('--write');
const SKIP = /node_modules|[\\/]projects[\\/]|auto-shorts|\.git|^out[\\/]|scripts[\\/]|data[\\/]/;

function walk(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.test(p)) continue;
    if (e.isDirectory()) walk(p, acc);
    else if (e.name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const GONE = /mind[- ]?the[- ]?gap/i;
const FRASE = /The two longer titles, Tarot Chaos and Mind The Gap, assume no prior tradition at all\./g;
const FRASE_NEW = 'The longer titles, such as Tarot Chaos, assume no prior tradition at all.';
let removed = 0, frases = 0, kw = 0;
const left = new Map();

for (const file of walk(ROOT)) {
  if (file.endsWith('mind-the-gap-pdf.html')) continue; // el aviso se queda
  let src = fs.readFileSync(file, 'utf8');
  const before = src;

  // 1. la frase de la FAQ en fichas de libro (texto y JSON-LD)
  const nf = (src.match(FRASE) || []).length;
  if (nf) { src = src.replace(FRASE, FRASE_NEW); frases += nf; }

  // 2. token en meta keywords
  src = src.replace(/(<meta name="keywords" content=")([^"]*)(">)/g, (m, a, b, c) => {
    if (!GONE.test(b)) return m;
    const limpio = b.split(',').map((s) => s.trim()).filter((s) => s && !GONE.test(s)).join(', ');
    kw++;
    return a + limpio + c;
  });

  // 3. bloques y lineas que solo servian para venderlo
  const lines = src.split('\n');
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!GONE.test(l)) { out.push(l); continue; }
    // FAQ <details> que pregunta por el libro
    if (/<summary><h3>[^<]*Mind the Gap/i.test(l)) {
      let j = i + 1;
      while (j < lines.length && !/<\/details>/.test(lines[j])) j++;
      i = j;
      removed++;
      continue;
    }
    // linea de enlace, parrafo o item que lo nombra
    if (/href="[^"]*mind-the-gap/.test(l) || /<strong>Mind The Gap/i.test(l) || /^\s*<li>.*Mind the Gap/i.test(l)) {
      removed++;
      continue;
    }
    out.push(l);
  }
  src = out.join('\n');

  if (src !== before && write) fs.writeFileSync(file, src, 'utf8');

  for (const line of src.split('\n')) {
    if (GONE.test(line)) {
      const rel = path.relative(ROOT, file).replace(/\\/g, '/');
      const arr = left.get(rel) || [];
      if (arr.length < 3) arr.push(line.trim().slice(0, 130));
      left.set(rel, arr);
    }
  }
}

console.log(`frases de FAQ reescritas: ${frases}`);
console.log(`keywords limpiadas: ${kw}`);
console.log(`lineas/bloques retirados: ${removed}`);
console.log(`archivos con menciones restantes: ${left.size}`);
for (const [f, ls] of left) { console.log('  ' + f); for (const l of ls) console.log('     ' + l); }
console.log(write ? 'ESCRITO' : 'simulacion');
