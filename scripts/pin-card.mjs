// Compone una portada de Pinterest (1000x1500) con arte generado + tipografia.
// Uso dentro de gen-daily-pin.mjs; no publica nada por si solo.
import fs from 'node:fs';

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const THEMES = {
  gold: { accent: '#f2c14e', titleFont: "'Cinzel', Georgia, serif", titleSize: 104, pixel: false },
  purple: { accent: '#c9a2ff', titleFont: "'Cinzel', Georgia, serif", titleSize: 112, pixel: false },
  crimson: { accent: '#ff7a59', titleFont: "'Cinzel', Georgia, serif", titleSize: 104, pixel: false },
  pixel: { accent: '#5ff5ff', titleFont: "'Press Start 2P', 'Courier New', monospace", titleSize: 58, pixel: true },
};

export function buildPinHtml({ artPath, kicker, titleHtml, badge, cta, foot, theme = 'gold' }) {
  const th = { ...THEMES.gold, ...(THEMES[theme] || {}) };
  const b64 = fs.readFileSync(artPath).toString('base64');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Inter:wght@500;600;800;900&family=Press+Start+2P&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1000px;height:1500px;overflow:hidden;background:#040406;color:#fff;font-family:'Inter',system-ui,sans-serif}
.card{position:relative;width:1000px;height:1500px;overflow:hidden;background:#040406}
.art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.1) contrast(1.06)}
.top{position:absolute;left:0;right:0;top:0;height:620px;background:linear-gradient(180deg,rgba(4,4,7,.95) 0%,rgba(4,4,7,.78) 40%,rgba(4,4,7,0) 100%)}
.bottom{position:absolute;left:0;right:0;bottom:0;height:620px;background:linear-gradient(0deg,rgba(4,4,7,.97) 0%,rgba(4,4,7,.78) 42%,rgba(4,4,7,0) 100%)}
${th.pixel ? '.card:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 2px,transparent 2px 5px);pointer-events:none}' : ''}
.content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:54px 58px 46px}
.kicker{display:flex;align-items:center;gap:14px;font-weight:800;font-size:23px;letter-spacing:5px;text-transform:uppercase;color:${th.accent};text-shadow:0 2px 12px rgba(0,0,0,.8)}
.kicker:before{content:"";flex:0 0 auto;width:48px;height:4px;background:${th.accent}}
h1{font-family:${th.titleFont};font-weight:900;font-size:${th.titleSize}px;line-height:${th.pixel ? 1.28 : 0.98};letter-spacing:${th.pixel ? '0.01em' : '0.005em'};margin-top:20px;max-width:880px;text-shadow:0 5px 34px rgba(0,0,0,.95),0 1px 0 rgba(0,0,0,.9);${th.pixel ? 'text-transform:uppercase;' : ''}}
h1 em{font-style:normal;color:${th.accent}}
.bottomContent{display:flex;flex-direction:column;gap:18px}
.badge{display:inline-flex;align-self:flex-start;align-items:center;gap:12px;background:${th.accent};color:#09090b;font-weight:900;font-size:44px;line-height:1;padding:16px 26px 17px;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.55);letter-spacing:-.015em}
.badge small{font-size:21px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.82}
.cta{display:flex;align-items:center;justify-content:space-between;gap:18px;border-top:2px solid rgba(255,255,255,.26);padding-top:20px}
.ctaText{font-weight:900;font-size:35px;line-height:1.15;letter-spacing:-.015em}
.cta .arrow{flex:0 0 auto;width:58px;height:58px;border-radius:50%;background:${th.accent};color:#09090b;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900}
.foot{font-weight:600;font-size:23px;line-height:1.35;color:rgba(255,255,255,.76);letter-spacing:.01em}
</style></head><body>
<div class="card">
  <img class="art" src="data:image/jpeg;base64,${b64}" alt="">
  <div class="top"></div><div class="bottom"></div>
  <div class="content">
    <div>
      <div class="kicker">${esc(kicker)}</div>
      <h1>${titleHtml}</h1>
    </div>
    <div class="bottomContent">
      ${badge ? `<div class="badge">${badge}</div>` : ''}
      <div class="cta"><div class="ctaText">${esc(cta)}</div><div class="arrow">&#8594;</div></div>
      ${foot ? `<div class="foot">${esc(foot)}</div>` : ''}
    </div>
  </div>
</div>
</body></html>`;
}

export async function renderPinCard(page, opts) {
  const html = buildPinHtml(opts);
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
  await page.waitForTimeout(700);
  return page.screenshot({ type: 'png' });
}

// Version animada: cada tema tiene un movimiento con significado propio.
// library=dust/crossfade; goetia=rayos+brasas; sigil=anillo giratorio+chispas;
// tarot=rayos+estrellas; pixel=glitch+scanline+pixel particles. Texto fijo y legible.
export function buildGifHtml({ artPathA, artPathB, kicker, titleHtml, badge, cta, foot, theme = 'gold', motion = 'library' }) {
  const th = { ...THEMES.gold, ...(THEMES[theme] || {}) };
  const cfg = {
    library: { particles: 'dust', rays: false, ring: false, glitch: false, scan: false, cross: true },
    goetia: { particles: 'embers', rays: true, ring: false, glitch: false, scan: false, cross: true },
    sigil: { particles: 'sparks', rays: false, ring: true, glitch: false, scan: false, cross: true },
    tarot: { particles: 'stars', rays: true, ring: false, glitch: false, scan: false, cross: true },
    pixel: { particles: 'pixels', rays: false, ring: false, glitch: true, scan: true, cross: false },
  }[motion] || { particles: 'dust', rays: false, ring: false, glitch: false, scan: false, cross: true };
  const isPixel = motion === 'pixel' || th.pixel;
  const a = fs.readFileSync(artPathA).toString('base64');
  const b = artPathB ? fs.readFileSync(artPathB).toString('base64') : null;
  const cross = cfg.cross && b;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Inter:wght@500;600;800;900&family=Press+Start+2P&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1000px;height:1500px;overflow:hidden;background:#040406;color:#fff;font-family:'Inter',system-ui,sans-serif}
.card{position:relative;width:1000px;height:1500px;overflow:hidden;background:#040406}
.art{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.12) contrast(1.07);will-change:transform,opacity}
.art.b{opacity:0}
.art.glitch{opacity:0;mix-blend-mode:screen;will-change:clip-path,transform,opacity}
.glow{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 46%, ${th.accent}66 0%, ${th.accent}20 30%, rgba(0,0,0,0) 64%);mix-blend-mode:screen;opacity:.55;will-change:opacity}
.rays{position:absolute;left:50%;top:45%;width:1600px;height:1600px;border-radius:50%;pointer-events:none;mix-blend-mode:screen;transform:translate(-50%,-50%);background:repeating-conic-gradient(from 0deg, ${th.accent}59 0deg 3deg, transparent 3deg 15deg);mask-image:radial-gradient(closest-side, transparent 12%, #000 38%, transparent 76%);-webkit-mask-image:radial-gradient(closest-side, transparent 12%, #000 38%, transparent 76%);opacity:.34;will-change:transform,opacity}
.ring{position:absolute;left:50%;top:45%;width:560px;height:560px;border-radius:50%;border:3px dashed ${th.accent};box-shadow:0 0 34px ${th.accent}66, inset 0 0 30px ${th.accent}33;pointer-events:none;opacity:.66;transform:translate(-50%,-50%);will-change:transform,opacity}
.ring:before{content:"";position:absolute;inset:34px;border-radius:50%;border:2px dotted rgba(255,255,255,.55)}
.scan{position:absolute;left:0;right:0;top:0;height:130px;pointer-events:none;background:linear-gradient(180deg, rgba(0,0,0,0), ${th.accent}40 45%, rgba(255,255,255,.18) 50%, ${th.accent}30 55%, rgba(0,0,0,0));mix-blend-mode:screen;opacity:.7;will-change:transform;z-index:2}
.shine{position:absolute;top:-80px;left:0;width:520px;height:1680px;pointer-events:none;background:linear-gradient(100deg, transparent 35%, rgba(255,255,255,.22) 50%, transparent 65%);mix-blend-mode:overlay;opacity:.55;will-change:transform;z-index:3}
.fx{position:absolute;inset:0;width:1000px;height:1500px;pointer-events:none;z-index:2}
.top{position:absolute;left:0;right:0;top:0;height:620px;background:linear-gradient(180deg,rgba(4,4,7,.95) 0%,rgba(4,4,7,.78) 40%,rgba(4,4,7,0) 100%);z-index:3}
.bottom{position:absolute;left:0;right:0;bottom:0;height:620px;background:linear-gradient(0deg,rgba(4,4,7,.97) 0%,rgba(4,4,7,.78) 42%,rgba(4,4,7,0) 100%);z-index:3}
${isPixel ? '.card:after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 2px,transparent 2px 5px);pointer-events:none;z-index:4}' : ''}
.content{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:54px 58px 46px;z-index:5}
.kicker{display:flex;align-items:center;gap:14px;font-weight:800;font-size:23px;letter-spacing:5px;text-transform:uppercase;color:${th.accent};text-shadow:0 2px 12px rgba(0,0,0,.8)}
.kicker:before{content:"";flex:0 0 auto;width:48px;height:4px;background:${th.accent}}
h1{font-family:${th.titleFont};font-weight:900;font-size:${th.titleSize}px;line-height:${th.pixel ? 1.28 : 0.98};letter-spacing:${th.pixel ? '0.01em' : '0.005em'};margin-top:20px;max-width:880px;text-shadow:0 5px 34px rgba(0,0,0,.95),0 1px 0 rgba(0,0,0,.9);${th.pixel ? 'text-transform:uppercase;' : ''}}
h1 em{font-style:normal;color:${th.accent}}
.bottomContent{display:flex;flex-direction:column;gap:18px}
.badge{display:inline-flex;align-self:flex-start;align-items:center;gap:12px;background:${th.accent};color:#09090b;font-weight:900;font-size:44px;line-height:1;padding:16px 26px 17px;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.55);letter-spacing:-.015em;will-change:box-shadow,transform;transform-origin:left center}
.badge small{font-size:21px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.82}
.cta{display:flex;align-items:center;justify-content:space-between;gap:18px;border-top:2px solid rgba(255,255,255,.26);padding-top:20px}
.ctaText{font-weight:900;font-size:35px;line-height:1.15;letter-spacing:-.015em}
.cta .arrow{flex:0 0 auto;width:58px;height:58px;border-radius:50%;background:${th.accent};color:#09090b;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;will-change:transform}
.foot{font-weight:600;font-size:23px;line-height:1.35;color:rgba(255,255,255,.76);letter-spacing:.01em}
</style></head><body>
<div class="card" id="card">
  <img class="art a" id="artA" src="data:image/jpeg;base64,${a}" alt="">
  ${b ? `<img class="art b" id="artB" src="data:image/jpeg;base64,${b}" alt="">` : ''}
  ${cfg.glitch ? `<img class="art glitch" id="artGlitch" src="data:image/jpeg;base64,${a}" alt="">` : ''}
  <div class="glow" id="glow"></div>
  ${cfg.rays ? '<div class="rays" id="rays"></div>' : ''}
  ${cfg.ring ? '<div class="ring" id="ring"></div>' : ''}
  <div class="top"></div><div class="bottom"></div>
  ${cfg.scan ? '<div class="scan" id="scan"></div>' : ''}
  <div class="shine" id="shine"></div>
  <canvas class="fx" id="fx" width="1000" height="1500"></canvas>
  <div class="content">
    <div>
      <div class="kicker">${esc(kicker)}</div>
      <h1>${titleHtml}</h1>
    </div>
    <div class="bottomContent">
      ${badge ? `<div class="badge" id="badge">${badge}</div>` : ''}
      <div class="cta"><div class="ctaText">${esc(cta)}</div><div class="arrow" id="arrow">&#8594;</div></div>
      ${foot ? `<div class="foot">${esc(foot)}</div>` : ''}
    </div>
  </div>
</div>
<script>
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var artA = $('artA'), artB = $('artB'), artGlitch = $('artGlitch');
  var glow = $('glow'), rays = $('rays'), ring = $('ring'), scan = $('scan'), shine = $('shine');
  var badge = $('badge'), arrow = $('arrow'), card = $('card'), cv = $('fx'), ctx = cv.getContext('2d');
  var accent = '${th.accent}';
  var motion = '${motion}';
  var particlesMode = '${cfg.particles}';
  var hasCross = ${cross ? 'true' : 'false'};
  var isPixel = ${isPixel ? 'true' : 'false'};
  var W = 1000, H = 1500;
  var parts = [];
  for (var i = 0; i < 38; i++) {
    var rx = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;
    var ry = Math.abs(Math.sin(i * 78.233 + 1.7) * 24634.6345) % 1;
    parts.push({
      x: rx, y: ry, size: 2 + (i % 5) * (isPixel ? 2.4 : 1.25),
      cycles: 1 + (i % 2), phase: i * 1.37, hot: i % 5 === 0,
      orb: 0.015 + (i % 5) * 0.007, alpha: 0.25 + (i % 4) * 0.15
    });
  }
  window.setFrame = function (i, total) {
    var t = i / total;
    var ang = t * Math.PI * 2;

    if (hasCross) {
      var zA = 1.09 + 0.06 * Math.sin(ang);
      var zB = 1.13 - 0.05 * Math.sin(ang);
      artA.style.transform = 'scale(' + zA.toFixed(4) + ') translate(' + (1.5 * Math.sin(ang + 0.9)).toFixed(3) + '%, ' + (1.1 * Math.cos(ang)).toFixed(3) + '%)';
      if (artB) {
        artB.style.opacity = ((1 - Math.cos(ang)) / 2).toFixed(3);
        artB.style.transform = 'scale(' + zB.toFixed(4) + ') translate(' + (-1.3 * Math.sin(ang + 0.9)).toFixed(3) + '%, ' + (-0.9 * Math.cos(ang)).toFixed(3) + '%)';
      }
    } else {
      artA.style.transform = 'scale(' + (1.05 + 0.025 * Math.sin(ang * 2)).toFixed(4) + ') translate(' + (0.5 * Math.sin(ang)).toFixed(3) + '%,0%)';
    }

    if (rays) {
      rays.style.transform = 'translate(-50%,-50%) rotate(' + (t * 360).toFixed(2) + 'deg) scale(' + (1 + 0.04 * Math.sin(ang * 2)).toFixed(4) + ')';
      rays.style.opacity = (0.28 + 0.12 * (0.5 + 0.5 * Math.sin(ang * 2))).toFixed(3);
    }
    if (ring) {
      ring.style.transform = 'translate(-50%,-50%) rotate(' + (-t * 360).toFixed(2) + 'deg) scale(' + (1 + 0.035 * Math.sin(ang * 2)).toFixed(4) + ')';
      ring.style.opacity = (0.58 + 0.18 * Math.sin(ang * 2)).toFixed(3);
    }
    if (scan) {
      scan.style.transform = 'translateY(' + (-150 + 1800 * t).toFixed(1) + 'px)';
    }
    if (artGlitch) {
      if (i % 10 === 2 || i % 10 === 3) {
        var top = 12 + ((i * 37) % 68);
        artGlitch.style.opacity = '0.62';
        artGlitch.style.clipPath = 'inset(' + top + '% 0 ' + (100 - top - 9) + '% 0)';
        artGlitch.style.transform = 'translateX(' + Math.sin(i * 1.9).toFixed(1) * 16 + 'px) scale(1.05)';
      } else {
        artGlitch.style.opacity = '0';
      }
    }
    shine.style.transform = 'translateX(' + (-1100 + 2850 * t).toFixed(1) + 'px) rotate(16deg)';
    glow.style.opacity = (0.48 + 0.22 * Math.sin(ang)).toFixed(3);
    if (badge) {
      badge.style.transform = 'scale(' + (1 + 0.018 * Math.sin(ang * 2)).toFixed(4) + ')';
      badge.style.boxShadow = '0 12px 32px rgba(0,0,0,.55), 0 0 ' + (22 + 11 * Math.sin(ang * 2)).toFixed(0) + 'px ' + accent + '99';
    }
    if (arrow) arrow.style.transform = 'translateX(' + (4 * Math.sin(ang * 2)).toFixed(2) + 'px)';
    if (isPixel) card.style.filter = 'brightness(' + (0.985 + 0.035 * Math.sin(ang * 3)).toFixed(3) + ') contrast(' + (1.03 + 0.02 * Math.sin(ang * 2)).toFixed(3) + ')';

    ctx.clearRect(0, 0, W, H);
    for (var p = 0; p < parts.length; p++) {
      var q = parts[p], x, y, a;
      if (particlesMode === 'dust' || particlesMode === 'stars') {
        x = (q.x + q.orb * Math.sin(ang + q.phase) + 1) % 1;
        y = (q.y + 0.045 * Math.cos(ang + q.phase * 1.3) + 1) % 1;
        var pulse = particlesMode === 'stars' ? Math.pow(Math.max(0, Math.sin(ang * 2 + q.phase)), 2) : (0.45 + 0.55 * Math.max(0, Math.sin(ang + q.phase)));
        a = q.alpha * pulse;
      } else {
        x = (q.x + q.orb * Math.sin(ang * 2 + q.phase) + 1) % 1;
        y = ((q.y - t * q.cycles) % 1 + 1) % 1;
        a = q.alpha * (0.55 + 0.45 * Math.sin(ang + q.phase));
      }
      ctx.globalAlpha = Math.max(0, Math.min(1, a));
      ctx.fillStyle = q.hot ? '#fff3d6' : accent;
      if (isPixel) {
        ctx.fillRect(Math.round(x * W), Math.round(y * H), Math.round(q.size), Math.round(q.size));
      } else {
        ctx.beginPath();
        ctx.arc(x * W, y * H, q.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  };
})();
</script>
</body></html>`;
}
