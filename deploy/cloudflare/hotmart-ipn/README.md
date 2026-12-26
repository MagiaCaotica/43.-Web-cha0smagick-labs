# Cloudflare Worker `hotmart-ipn`

Recibe el webhook 2.0 de Hotmart, verifica el `hottok` y, en `PURCHASE_COMPLETE`
(estado `APPROVED`/`COMPLETE`):

1. envía `purchase` a GA4 Measurement Protocol;
2. da de alta al comprador en MailerLite y lo añade al grupo **Customers**.

URL: `https://hotmart-ipn.magiacaoticapractica.workers.dev/`

## Secrets (Worker → Settings → Variables and Secrets)

| Nombre | Valor |
|---|---|
| `HOTMART_HOTTOK` | Hotmart → Tools → Webhook → Authentication → hottok |
| `GA4_MEASUREMENT_ID` | `G-V6LHCPN9TK` |
| `GA4_MP_API_SECRET` | GA4 → flujo web → Secretos de la API de Measurement Protocol |
| `MAILERLITE_API_KEY` | token de API de MailerLite |
| `MAILERLITE_CUSTOMERS_GROUP` | id del grupo `Customers` de MailerLite |

## Probar sin efectos

```powershell
$body = '{"event":"PURCHASE_COMPLETE","data":{"product":{"id":"9422942","name":"Curso"},"buyer":{"email":"qa@example.com","name":"QA"},"purchase":{"status":"APPROVED","transaction":"HP-DRYRUN","price":{"value":147,"currency_value":"EUR"}}},"hottok":"<HOTMART_HOTTOK>"}'
Invoke-RestMethod -Method Post -Uri 'https://hotmart-ipn.magiacaoticapractica.workers.dev/?dryrun=1' -ContentType 'application/json' -Body $body
```

- GET → 405 · hottok incorrecto → 401 · `PURCHASE_APPROVED` → 200 `ignored` ·
  dry-run → 200 con `purchase` y `config`.
- Para probar desde Hotmart (Tools → Webhook → Run test) sin efectos, añade la variable
  `IGNORE_SIDE_EFFECTS=true` al Worker: valida el hottok y responde 200 sin escribir en
  GA4 ni MailerLite. Quitarla después de la prueba.

## Desplegar cambios

`wrangler deploy` desde esta carpeta (o pegar `worker.js` en el editor del Worker en
el dashboard). El binding antiguo `hotmart_secret` se conserva pero no se usa.
