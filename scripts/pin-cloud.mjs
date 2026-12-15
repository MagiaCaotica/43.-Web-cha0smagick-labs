// Publica 1 pin al dia-slot desde GitHub Actions (sin PC local).
// Usa cookies de Pinterest guardadas en el secret PINTEREST_STORAGE_STATE_B64
// y el pin builder real en Chromium headless. 3 ejecuciones = 3 pines/dia.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { publishPinOnPage } from './pin-builder.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'pins', 'output', 'daily');
const STATE_FILE = path.join(ROOT, 'data', 'pinterest-state.json');
const TZ_OFFSET_MS = 5 * 3600 * 1000; // Colombia UTC-5
const SLOTS = [0, 1, 2, 3];

const dateKey = new Date(Date.now() - TZ_OFFSET_MS).toISOString().slice(0, 10).replace(/-/g, '');
let state = {};
try { state = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); } catch { /* first run */ }
const published = state.date === dateKey && Array.isArray(state.published) ? state.published : [];

if (published.length >= SLOTS.length) {
  console.log(`pin-cloud: los 3 pines de ${dateKey} ya estan publicados`);
  process.exit(0);
}
const slot = SLOTS.find((n) => !published.includes(n));
console.log(`pin-cloud: date=${dateKey} slot=${slot} publicados=${published.join(',') || '-'}`);

const gen = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'gen-daily-pin.mjs'), '--slot', String(slot)], {
  cwd: ROOT, stdio: 'inherit', timeout: 10 * 60 * 1000,
});
if (gen.status !== 0) {
  console.error('pin-cloud: el generador fallo');
  process.exit(1);
}

const prefix = `s0${slot}-${dateKey}-`;
const candidates = fs.readdirSync(DIR).filter((f) => f.startsWith(prefix));
const file = candidates.find((f) => f.endsWith('.mp4'))
  || candidates.find((f) => f.endsWith('.png'))
  || candidates.find((f) => f.endsWith('.gif'));
if (!file) {
  console.error(`pin-cloud: no encuentro MP4/PNG/GIF para ${prefix}*`);
  process.exit(1);
}
const base = file.replace(/\.(png|gif|mp4)$/, '');
const meta = JSON.parse(fs.readFileSync(path.join(DIR, base + '.json'), 'utf8'));

const b64 = process.env.PINTEREST_STORAGE_STATE_B64 || '';
if (!b64) {
  console.error('pin-cloud: falta el secret PINTEREST_STORAGE_STATE_B64');
  process.exit(1);
}
const storageState = JSON.parse(Buffer.from(b64, 'base64').toString('utf8'));

const browser = await chromium.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled'],
});
try {
  const context = await browser.newContext({
    storageState,
    viewport: { width: 1280, height: 1000 },
    locale: 'es-CO',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36',
  });
  const page = await context.newPage();
  await publishPinOnPage(page, {
    meta: { ...meta, slug: base },
    filePath: path.join(DIR, file),
    log: (...a) => console.log('pin-cloud:', ...a),
  });
  fs.writeFileSync(STATE_FILE, JSON.stringify({ date: dateKey, published: [...published, slot].sort() }, null, 2) + '\n');
  console.log(`pin-cloud: ok ${base} -> ${meta.board || '(tablero por defecto)'}`);
} finally {
  await browser.close();
}
