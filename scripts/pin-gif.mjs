// Renderiza un pin animado (GIF) capturando frames de la tarjeta animada y
// uniéndolos con ffmpeg (paleta de 128 colores, bucle infinito, 800x1200).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildGifHtml } from './pin-card.mjs';

export async function renderPinGif(page, opts) {
  const frames = opts.frames || 20;
  const html = buildGifHtml(opts);
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(600);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-gif-'));
  try {
    for (let i = 0; i < frames; i++) {
      await page.evaluate(({ i, frames }) => window.setFrame(i, frames), { i, frames });
      await page.waitForTimeout(45);
      const buf = await page.screenshot({ type: 'png' });
      fs.writeFileSync(path.join(tmp, `f-${String(i).padStart(3, '0')}.png`), buf);
    }
    const outDir = path.dirname(opts.outPath);
    fs.mkdirSync(outDir, { recursive: true });
    const ff = spawnSync('ffmpeg', [
      '-y', '-loglevel', 'error',
      '-framerate', '10',
      '-i', path.join(tmp, 'f-%03d.png'),
      '-vf', 'scale=800:1200:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=128:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
      '-loop', '0',
      opts.outPath,
    ], { encoding: 'utf8' });
    if (ff.status !== 0) throw new Error('ffmpeg fallo: ' + String(ff.stderr || '').slice(0, 200));
    return fs.statSync(opts.outPath).size;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
