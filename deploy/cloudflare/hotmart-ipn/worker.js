/**
 * Cloudflare Worker hotmart-ipn — Hotmart Webhook 2.0 -> GA4 Measurement Protocol + MailerLite group "Customers".
 *
 * Secrets (Cloudflare Worker -> Settings -> Variables and Secrets):
 *   HOTMART_HOTTOK            verification hottok from Hotmart (Tools -> Webhook -> Authentication)
 *   GA4_MEASUREMENT_ID        G-V6LHCPN9TK
 *   GA4_MP_API_SECRET         Measurement Protocol API secret (GA4 stream -> Secretos de la API)
 *   MAILERLITE_API_KEY        MailerLite API token
 *   MAILERLITE_CUSTOMERS_GROUP group id "Customers" (buyers)
 *
 * Only PURCHASE_COMPLETE with status APPROVED/COMPLETE triggers side effects, so the
 * PURCHASE_APPROVED event Hotmart sends for the same order does not double count.
 * Test without side effects: POST /?dryrun=1 with a valid hottok and a 2.0 payload.
 */
const GA4_URL = 'https://www.google-analytics.com/mp/collect';
const ML_API = 'https://connect.mailerlite.com/api';

function pickPurchase(p) {
  const d = (p && p.data) || {};
  if (d.purchase) {
    const pur = d.purchase;
    const buyer = d.buyer || {};
    const prod = d.product || {};
    return {
      status: String(pur.status || '').toUpperCase(),
      orderId: pur.transaction || '',
      value: Number(pur.price?.value ?? pur.full_price?.value ?? 0),
      currency: pur.price?.currency_value || 'USD',
      productId: prod.id != null ? String(prod.id) : String(pur.items?.[0]?.product_id ?? ''),
      productName: prod.name || pur.items?.[0]?.name || '',
      buyerEmail: buyer.email || '',
      buyerName: buyer.name || '',
    };
  }
  // legacy shape used by scripts/webhook-receiver.js
  const o = d.order;
  if (o) {
    return {
      status: String(o.status || '').toUpperCase(),
      orderId: o.id || '',
      value: Number(o.total_price?.value ?? 0),
      currency: o.total_price?.currency || 'USD',
      productId: String(o.items?.[0]?.product_id ?? ''),
      productName: o.items?.[0]?.name || '',
      buyerEmail: o.buyer?.email || '',
      buyerName: o.buyer?.name || '',
    };
  }
  return null;
}

async function sendGA4(env, t) {
  const clientId = Math.floor(Math.random() * 2147483647) + '.' + Math.floor(Math.random() * 2147483647);
  const body = {
    client_id: clientId,
    events: [{
      name: 'purchase',
      params: {
        transaction_id: t.orderId,
        value: t.value,
        currency: t.currency,
        affiliation: 'Cha0smagick Labs',
        items: [{
          item_id: t.productId || 'hotmart',
          item_name: t.productName || 'Hotmart product',
          price: t.value,
          quantity: 1,
          currency: t.currency,
        }],
      },
    }],
  };
  const url = GA4_URL + '?measurement_id=' + encodeURIComponent(env.GA4_MEASUREMENT_ID) + '&api_secret=' + encodeURIComponent(env.GA4_MP_API_SECRET);
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('GA4 ' + r.status + ': ' + (await r.text()).slice(0, 200));
  return { clientId, status: r.status };
}

async function addBuyerToMailerLite(env, t) {
  const headers = {
    Authorization: 'Bearer ' + env.MAILERLITE_API_KEY,
    'content-type': 'application/json',
    Accept: 'application/json',
  };
  const body = { email: t.buyerEmail, fields: t.buyerName ? { name: t.buyerName } : {} };
  if (env.MAILERLITE_CUSTOMERS_GROUP) body.groups = [env.MAILERLITE_CUSTOMERS_GROUP];
  const r = await fetch(ML_API + '/subscribers', { method: 'POST', headers, body: JSON.stringify(body) });
  const text = await r.text();
  if (!r.ok) throw new Error('MailerLite ' + r.status + ': ' + text.slice(0, 200));
  let sub = {};
  try { sub = JSON.parse(text).data || {}; } catch (e) {}
  return { subscriberId: sub.id || null };
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

    const url = new URL(request.url);
    const raw = await request.text();
    let payload;
    try { payload = JSON.parse(raw); } catch (e) { payload = Object.fromEntries(new URLSearchParams(raw)); }

    const hottok = request.headers.get('x-hotmart-hottok') || payload?.hottok || url.searchParams.get('hottok');
    if (!env.HOTMART_HOTTOK || hottok !== env.HOTMART_HOTTOK) {
      return new Response('Unauthorized', { status: 401 });
    }

    if (env.IGNORE_SIDE_EFFECTS === 'true') {
      console.log('hotmart-ipn ignored', JSON.stringify({ event: payload?.event, keys: Object.keys(payload || {}), hasHottok: Boolean(payload?.hottok) }));
      return Response.json({ ok: true, ignored: 'IGNORE_SIDE_EFFECTS' });
    }

    const event = String(payload?.event || '');
    if (event !== 'PURCHASE_COMPLETE') {
      return Response.json({ ok: true, ignored: event || 'no-event' });
    }

    const t = pickPurchase(payload);
    if (!t || !['APPROVED', 'COMPLETE'].includes(t.status)) {
      return Response.json({ ok: true, ignored: 'status ' + (t && t.status ? t.status : 'unknown') });
    }
    if (!t.buyerEmail) return Response.json({ ok: true, ignored: 'no buyer email' });

    if (url.searchParams.get('dryrun') === '1') {
      return Response.json({
        ok: true,
        dryrun: true,
        purchase: t,
        config: {
          ga4: Boolean(env.GA4_MEASUREMENT_ID && env.GA4_MP_API_SECRET),
          mailerlite: Boolean(env.MAILERLITE_API_KEY),
          customersGroup: env.MAILERLITE_CUSTOMERS_GROUP || null,
        },
      });
    }

    const out = { ok: true, orderId: t.orderId };
    const [ga, ml] = await Promise.allSettled([sendGA4(env, t), addBuyerToMailerLite(env, t)]);
    out.ga4 = ga.status === 'fulfilled' ? ga.value : { error: String(ga.reason?.message || ga.reason) };
    out.mailerlite = ml.status === 'fulfilled' ? ml.value : { error: String(ml.reason?.message || ml.reason) };
    if (out.ga4.error || out.mailerlite.error) console.error('hotmart-ipn partial failure', JSON.stringify(out));
    return Response.json(out);
  },
};
