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
