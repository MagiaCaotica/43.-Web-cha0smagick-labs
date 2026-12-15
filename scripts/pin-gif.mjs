// Renderiza el pin animado: captura 40 frames (4s a 10 fps) de la tarjeta animada.
// Genera GIF (archivo/asset) y MP4 (Pinterest convierte/flatenea los GIF a imagen
// fija; el pin de video MP4 si se mueve y necesita >= 4s).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { buildGifHtml } from './pin-card.mjs';

function runFfmpeg(args) {
  const ff = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { encoding: 'utf8' });
  if (ff.status !== 0) throw new Error('ffmpeg fallo: ' + String(ff.stderr || '').slice(0, 220));
}

export async function renderPinGif(page, opts) {
  const frames = opts.frames || 40;
  const html = buildGifHtml(opts);
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(600);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-gif-'));
  try {
    for (let i = 0; i < frames; i++) {
      await page.evaluate(({ i, frames }) => window.setFrame(i, frames), { i, frames });
      await page.waitForTimeout(40);
      const buf = await page.screenshot({ type: 'png' });
      fs.writeFileSync(path.join(tmp, `f-${String(i).padStart(3, '0')}.png`), buf);
    }
    const input = path.join(tmp, 'f-%03d.png');

    if (opts.outPath) {
      fs.mkdirSync(path.dirname(opts.outPath), { recursive: true });
      runFfmpeg([
        '-framerate', '10', '-i', input,
        '-vf', 'scale=640:960:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
        '-loop', '0', opts.outPath,
      ]);
    }
    if (opts.outMp4Path) {
      fs.mkdirSync(path.dirname(opts.outMp4Path), { recursive: true });
      runFfmpeg([
        '-framerate', '10', '-i', input,
        '-vf', 'scale=800:1200:flags=lanczos,format=yuv420p',
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '20',
        '-movflags', '+faststart', '-pix_fmt', 'yuv420p', opts.outMp4Path,
      ]);
    }
    return {
      gif: opts.outPath && fs.existsSync(opts.outPath) ? fs.statSync(opts.outPath).size : 0,
      mp4: opts.outMp4Path && fs.existsSync(opts.outMp4Path) ? fs.statSync(opts.outMp4Path).size : 0,
    };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
