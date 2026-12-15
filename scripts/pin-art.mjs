// Genera arte unico para cada pin: intenta NVIDIA FLUX (imagen nueva) y si la
// API falla usa una variante unica transformada de un arte base (crop+flip+hue).
// En ambos casos un historial de hashes impide repetir ninguna imagen dentro
// del GIF ni entre GIFs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';

const ENDPOINT = 'https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux.2-klein-4b';
const KEY_FILE = path.join(os.homedir(), '.config', 'opencode', 'nvidia.key');

function apiKey() {
  try {
    const fromFile = fs.readFileSync(KEY_FILE, 'utf8').trim();
    if (fromFile) return fromFile;
  } catch { /* cloud runner no tiene el fichero local */ }
  return process.env.NVIDIA_API_KEY || '';
}

export function hashBytes(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

export function loadArtHistory(file) {
  try {
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    const arr = Array.isArray(j) ? j : (j.hashes || []);
    return { set: new Set(arr), hashes: arr.slice() };
  } catch {
    return { set: new Set(), hashes: [] };
  }
}

export function saveArtHistory(file, hashes) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ updated_at: new Date().toISOString(), hashes }, null, 2) + '\n');
}

async function requestImage(prompt, width = 832, height = 1216) {
  const key = apiKey();
  if (!key) throw new Error('falta NVIDIA_API_KEY o ~/.config/opencode/nvidia.key');
  let p = prompt;
  for (let attempt = 0; attempt < 2; attempt++) {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: p, width, height, steps: 4 }),
      signal: AbortSignal.timeout(15000),
    });
    const txt = await r.text();
    if (!r.ok) throw new Error(`NVIDIA HTTP ${r.status}: ${txt.slice(0, 160)}`);
    let j;
    try { j = JSON.parse(txt); } catch { throw new Error('NVIDIA respuesta no JSON'); }
    const art = (j.artifacts || [])[0] || {};
    if (art.base64) {
      const bytes = Buffer.from(art.base64, 'base64');
      if (bytes.length > 1000) return bytes;
    }
    if (art.finishReason && art.finishReason !== 'CONTENT_FILTERED') {
      throw new Error(`NVIDIA sin imagen (${art.finishReason})`);
    }
    p = prompt + ', detailed lighting';
    await new Promise((res) => setTimeout(res, 1000));
  }
  throw new Error('NVIDIA devolvio imagen vacia');
}

// Variante local unica: recorta, voltea y cambia color/tono de un arte base.
function fallbackVariant(basePath, outPath, seed, k, width, height) {
  const h = crypto.createHash('sha256').update(`${seed}|${k}`).digest();
  const n = (off) => h.readUInt32BE(off % 28);
  const flip = n(0) % 2 === 1;
  const zoom = 1.12 + (n(4) % 34) / 100; // 1.12 - 1.45
  const cw = Math.round(width / zoom / 2) * 2;
  const ch = Math.round(height / zoom / 2) * 2;
  const rx = (n(8) % 100) / 100;
  const ry = (n(12) % 100) / 100;
  const x = Math.max(0, Math.round((width - cw) * rx));
  const y = Math.max(0, Math.round((height - ch) * ry));
  const hue = (n(16) % 51) - 25;
  const sat = 1.05 + (n(20) % 25) / 100;
  const con = 1.03 + (n(24) % 14) / 100;
  const vf = [
    ...(flip ? ['hflip'] : []),
    `crop=${cw}:${ch}:${x}:${y}`,
    `scale=${width}:${height}:flags=lanczos`,
    `eq=saturation=${sat.toFixed(2)}:contrast=${con.toFixed(2)}`,
    `hue=h=${hue}`,
  ].join(',');
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', basePath, '-vf', vf, '-frames:v', '1', '-q:v', '2', outPath], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('ffmpeg fallback fallo: ' + String(r.stderr || '').slice(0, 160));
}

export async function generateUniqueImage({ prompt, outPath, history, width = 832, height = 1216, fallbackArtPath = null, label = '' }) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  // 1) Intento con NVIDIA FLUX (arte totalmente nuevo).
  if (!process.env.PIN_ART_FORCE_FALLBACK) {
    try {
      const bytes = await requestImage(prompt, width, height);
      const h = hashBytes(bytes);
      if (!history.set.has(h)) {
        history.set.add(h);
        history.hashes.push(h);
        fs.writeFileSync(outPath, bytes);
        return { hash: h, outPath, source: 'nvidia' };
      }
      console.warn('pin-art: NVIDIA devolvio un hash ya usado; paso a variante unica');
    } catch (e) {
      console.warn('pin-art: NVIDIA no disponible (' + String(e.message).slice(0, 90) + '); generando variante unica local');
    }
  }

  // 2) Fallback: variante unica garantizada por hash sobre arte base.
  if (!fallbackArtPath) throw new Error('sin fallbackArtPath y NVIDIA fallo');
  const seed = `${prompt}|${label}|${Date.now()}`;
  for (let k = 0; k < 12; k++) {
    fallbackVariant(fallbackArtPath, outPath, seed, k, width, height);
    const bytes = fs.readFileSync(outPath);
    const h = hashBytes(bytes);
    if (!history.set.has(h)) {
      history.set.add(h);
      history.hashes.push(h);
      return { hash: h, outPath, source: 'fallback' };
    }
  }
  throw new Error('No se pudo generar una variante unica');
}
