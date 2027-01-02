/**
 * Cloudflare Worker lector-cielos-bono - puente Hotmart Webhook 2.0 -> Apps Script (bono apps Lector de Cielos).
 *
 * Hotmart POST -> este Worker responde 200 al instante y reenvia el evento al Apps Script
 * (doPost necesita el hottok que Hotmart manda en la cabecera X-HOTMART-HOTTOK; Apps Script
 * no expone cabeceras, asi que se pasa como query param h).
 *
 * URL: https://lector-cielos-bono.magiacaoticapractica.workers.dev
 *
 * TARGET incluye el ?k= (secreto del Apps Script). No es suficiente para falsificar una compra:
 * el Apps Script exige tambien h = hottok de Hotmart.
 */
const TARGET = 'https://script.google.com/macros/s/AKfycby9UuPNxMIP5mBGFYa44xTy308bvSH7owN7ojKRCvjmHjWXYj5WKMhX9FZHhxyPhT0_/exec?k=5a5472227a2c077a';

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'POST') return new Response('ok', { status: 200 });
    const body = await request.text();
    const hottok = request.headers.get('X-HOTMART-HOTTOK') || '';
    const url = TARGET + '&h=' + encodeURIComponent(hottok);
    ctx.waitUntil(
      fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body }).catch(() => null)
    );
    return new Response('ok', { status: 200 });
  },
};
