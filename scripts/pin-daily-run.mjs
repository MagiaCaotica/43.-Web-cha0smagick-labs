// Ejecucion diaria local de Pinterest (3 veces al dia, 1 pin por ejecucion).
// Si no quedan pins generados del dia, crea la tanda de 3 y publica el primero.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'pins', 'output', 'daily');
const LOG = path.join(ROOT, 'logs', 'pinterest-daily.log');
fs.mkdirSync(path.dirname(LOG), { recursive: true });

function run(label, args, extraEnv = {}) {
  const r = spawnSync(process.execPath, args, {
    cwd: ROOT,
    env: { ...process.env, ...extraEnv },
    encoding: 'utf8',
    timeout: 8 * 60 * 1000,
  });
  const out = `${r.stdout || ''}${r.stderr || ''}`.trim();
  fs.appendFileSync(LOG, `\n[${new Date().toISOString()}] ${label} (exit ${r.status})\n${out}\n`);
  if (out) console.log(out);
  return r.status;
}

const pending = fs.existsSync(DIR)
  ? fs.readdirSync(DIR).filter((f) => /\.(png|gif|mp4)$/.test(f) && !f.startsWith('_') && !fs.existsSync(path.join(DIR, f.replace(/\.(png|gif|mp4)$/, '.published'))))
  : [];

let ok = true;
if (!pending.length) {
  ok = run('generar tanda diaria', ['scripts/gen-daily-pin.mjs', '--batch', '4']) === 0;
}
if (ok) {
  run('publicar 1 pin', ['scripts/pin-browser.mjs'], {
    BROWSEROS_CDP: process.env.BROWSEROS_CDP || 'http://127.0.0.1:9111',
    PIN_BROWSER_LIMIT: process.env.PIN_BROWSER_LIMIT || '1',
  });
}
