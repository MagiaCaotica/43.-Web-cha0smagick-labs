# Cloudflare Worker `lector-cielos-bono`

Bono de apps de Lector de Cielos (Hotmart -> Google Play).

Recibe el webhook 2.0 de Hotmart, responde **200** al instante y reenvía el POST al Apps Script
`Lector de Cielos - Bono apps` pasando el hottok (cabecera `X-HOTMART-HOTTOK`) como query param `h`.
El Apps Script valida `k` (secreto) y `h` (hottok), asigna 1 código por app al comprador,
le envía el email y registra la asignación en la hoja de Drive.

URL: `https://lector-cielos-bono.magiacaoticapractica.workers.dev`

Hotmart -> Tools -> Webhook: configuración "Lector de Cielos - bono apps", eventos
Purchase approved + Purchase completed, todos los productos.

No hay secretos de Cloudflare: el worker no usa variables de entorno; `TARGET` va en el código
(el `k` del Apps Script no basta para falsificar una compra sin el hottok de Hotmart).

Desplegar: pegar `worker.js` en el editor del Worker (dashboard) o `wrangler deploy` desde esta carpeta.
