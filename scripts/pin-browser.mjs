// Publica pins de Pinterest usando la sesion ya iniciada de BrowserClaw/BrowserOS (CDP).
// La API v5 de Pinterest no sirve con acceso Trial; el pin builder real si funciona.
// Uso: node scripts/pin-browser.mjs [--dry-run] [--only=s00]
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { publishPinOnPage, sleep } from './pin-builder.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'pins', 'output', 'daily');
const BUILDER = 'https://co.pinterest.com/pin-builder/';
const LIMIT = Number(process.env.PIN_BROWSER_LIMIT || 1);
const dryRun = process.argv.includes('--dry-run');
const only = (process.argv.find((a) => a.startsWith('--only=')) || '').split('=')[1] || '';
const CANDIDATES = [...new Set(
  [process.env.BROWSEROS_CDP, 'http://127.0.0.1:9111', 'http://127.0.0.1:9222']
    .filter(Boolean)
    .map((s) => s.replace(/\/+$/, '')),
)];

const log = (...a) => console.log('pin-browser:', ...a);

function cdpAlive(base) {
  return new Promise((resolve) => {
    const req = http.get(`${base}/json/version`, { timeout: 2500 }, (res) => {
      res.resume();
      resolve(res.statusCode === 200);
    });
    req.on('timeout', () => { req.destroy(); resolve(false); });
    req.on('error', () => resolve(false));
  });
}

async function liveCdp() {
  for (const base of CANDIDATES) if (await cdpAlive(base)) return base;
  return null;
}

// El job programado no puede depender de que el navegador este abierto: lo abrimos nosotros.
async function ensureBrowser() {
  const alive = await liveCdp();
  if (alive) return alive;
  const local = process.env.LOCALAPPDATA || '';
  const exe = [
    process.env.BROWSEROS_EXE,
    path.join(local, 'BrowserClaw', 'Application', 'chrome.exe'),
    path.join(local, 'BrowserOS', 'Application', 'chrome.exe'),
  ].filter(Boolean).find((f) => fs.existsSync(f));
  if (!exe) {
    log('No encuentro BrowserClaw/BrowserOS (define BROWSEROS_EXE)');
    return null;
  }
  const port = new URL(CANDIDATES[0]).port || '9111';
  log('navegador apagado; abriendo con CDP en', port);
  spawn(exe, [`--remote-debugging-port=${port}`, '--no-first-run', '--no-default-browser-check'], {
    detached: true, stdio: 'ignore',
  }).unref();
  for (let i = 0; i < 30; i++) {
    await sleep(2000);
    const base = await liveCdp();
    if (base) { log('navegador listo en', base); return base; }
  }
  log('el navegador no respondio en 60 s');
  return null;
}

const pending = fs.readdirSync(DIR)
  .filter((f) => /\.(png|gif|mp4)$/.test(f) && !f.startsWith('_'))
  .filter((f) => !fs.existsSync(path.join(DIR, f.replace(/\.(png|gif|mp4)$/, '.published'))))
  .filter((f) => !only || f.startsWith(only))
  .sort();

log(`pendientes: ${pending.length} | a publicar en este ciclo: ${LIMIT}`);
if (dryRun) {
  pending.slice(0, LIMIT).forEach((f) => log('  -', f));
  process.exit(0);
}
if (!pending.length) {
  log('no hay pins pendientes');
  process.exit(0);
}

const cdpBase = await ensureBrowser();
if (!cdpBase) process.exit(1);
let browser;
try {
  browser = await chromium.connectOverCDP(cdpBase);
} catch (err) {
  log('No se pudo conectar al navegador en', cdpBase, '->', err.message.split('\n')[0]);
  process.exit(1);
}

const context = browser.contexts()[0];
const page = await context.newPage();
let failed = 0;

for (const file of pending.slice(0, LIMIT)) {
  const base = file.replace(/\.(png|gif|mp4)$/, '');
  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(path.join(DIR, base + '.json'), 'utf8'));
  } catch {
    log('FALLO', base, '-> sin .json valido');
    failed += 1;
    continue;
  }
  try {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setFocusEmulationEnabled', { enabled: true });
    await cdp.send('Page.bringToFront');

    await publishPinOnPage(page, { meta, filePath: path.join(DIR, file), log });
    fs.writeFileSync(path.join(DIR, base + '.published'), new Date().toISOString());
    log('publicado', base, '-> tablero:', meta.board || '(por defecto)', '->', meta.url);
    await sleep(1200);
  } catch (err) {
    failed += 1;
    log('FALLO', base, '->', String(err.message).split('\n')[0].slice(0, 180));
  }
}

await page.close().catch(() => {});
log(`fin del ciclo | fallos: ${failed}`);
process.exit(failed ? 1 : 0);
