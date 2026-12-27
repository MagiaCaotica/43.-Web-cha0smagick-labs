# OPERACIÓN — datos, runbooks y seguridad

**Corte:** 26-dic-2026 · **Detalle histórico:** `docs/archive/` (`base-datos-*`,
`event-contract.md`, `entity-map.md`, `canonical-asset-inventory.md`,
`analytics-credential-runbook.md`, `action-cloudflare-headers.md`, `bot-deployment.md`,
`decision-gdpr-2026-11.md`, `mailerlite-dominio-2026-12-25.md`, `links-apps-y-libros.md`,
`reconciliacion-catalogo.md`).

## 1. Fuentes de verdad

| Tema | Fuente | Nota |
|---|---|---|
| Catálogo de apps | `data/play-catalog.json` | Única fuente de IDs y precios de lista de las 12 apps; se verifica con `scripts/verify_play_catalog.mjs` |
| Listados Play | `_play-listings.json` | Títulos, short y long en EN/ES (y zh-CN en Tarot) |
| Productos, ventas, tráfico | `data/cha0smagick.db` | SQLite; se reconstruye/actualiza con `scripts/db/ingest.py` + `scripts/db/ingest_docs_data.py` |
| Precios y canal (estructurado) | `data/pricing-study-2026-12-26.json`, `data/channel-snapshots-2026-12-26.json` | Cargan `app_pricing`, `competitor_prices`, `audience_snapshots` |
| Ofertas/bots | `scripts/bots/data/offers.json` | Ofertas reconciliadas; no prueba publicación ni venta |
| Documentación | `docs/README.md` | 8 docs activos + 2 generados; el resto en `docs/archive/` |

**Regla:** los hechos numéricos van a la DB/JSON; las decisiones y el porqué, a los
documentos activos. No crear un documento por cada tanda; actualizar `ESTADO.md`.

## 2. Base de datos (`data/cha0smagick.db`)

### 2.1 Comandos

```powershell
python scripts/db/ingest.py --summary        # reconstruye/actualiza ventas, GSC, GA4, keywords, reach, catálogo
python scripts/db/ingest_docs_data.py        # precios, competencia y snapshots de canal (idempotente)
```

- `ingest.py` lee, entre otros: `data/play-catalog.json`, `data/catalog-extra.json`,
  `data/reporting/quarterly-*.json`, `docs/keywords-annotated-*.csv`,
  `docs/archive/reach-leads-*.md`, `docs/archive/reach-x-*.md`,
  `data/reporting/play-console-snapshot-*.json`.
- `ingest.py --summary` termina con **verificación OK** si `play_sales = Σ play_monthly.charges`
  y `hotmart_sales = Σ hotmart_monthly.count`. La última ejecución (26-dic) quedó OK.
- **No hay PII**: no importa compradores, correos, nombres, ciudades ni códigos postales.
- `projects/salesreport_*.csv` existen en local (gitignored, business-sensitive); no se
  ingieren en la DB versionada (no añadir PII ni detalle de pedidos).

### 2.2 Tablas principales

| Tabla | Qué guarda |
|---|---|
| `products` | 12 apps, 9 libros, 2 bundles, 4 cursos (con precio y URL de checkout) |
| `app_metrics_snapshots` | Rating, rating_count, installs, precio de lista por app (snapshot 24-dic) |
| `app_reviews` | 41 reseñas escritas de Play (sin PII de compradores) |
| `play_sales` / `play_monthly` | 181 cargos jun–nov-2026 y resumen mensual; reembolsos = líneas `usd=0` |
| `hotmart_sales` / `hotmart_monthly` | 10 ventas 2026 y resumen mensual |
| `gsc_daily`, `gsc_monthly`, `gsc_query_snapshots`, `gsc_page_snapshots` | Search Console |
| `ga4_daily`, `ga4_channels`, `ga4_countries`, `ga4_events` | GA4 hasta 13-dic-2026 |
| `keywords` | 1.581 keywords (Keyword Planner, 26-nov-2026) |
| `reach_leads`, `x_posts`, `outreach_posts`, `outreach_blocked` | Reach Engine / X / outreach |
| `audience_snapshots` | Miembros por canal (incluye snapshot 26-dic de YouTube/IG/X/Higgsfield) |
| `app_pricing`, `competitor_prices` | Estudio de precios 26-dic (referencia; precios congelados) |
| `ingested_runs` | Auditoría de cada ejecución de `ingest.py` (última: 26-dic) |

Vista útil: `v_monthly_revenue` (ingresos netos mensuales por fuente).
Consultas de ejemplo y límites de los datos están en `docs/archive/base-datos-2026-12-25.md`.

## 3. Runbooks

### 3.1 GSC / GA4 / Play (accesos)

- **GSC:** OAuth activo desde 26-dic-2026 (cuenta `alekos20@gmail.com`, `sc-domain:cha0smagicklabs.com`); snapshot en `data/seo-snapshot-2026-12-26.json` (script `scripts/seo/gsc-snapshot.py`). Los tokens `.gsc*` están en `.gitignore`.
- **GA4:** cuenta `Cha0smagick Labs` (id 382217277) → propiedad `Cha0smagick Labs` (id 521860259) → flujo web id 13379182833, medición `G-V6LHCPN9TK`. El secreto de Measurement Protocol se creó el 26-dic-2026 y vive en `.env` (`GA4_MP_API_SECRET`) y en el Worker. No confundir con la propiedad BYAM (otra cuenta); el tráfico de Singapur es automatizado y se excluye del denominador (`scripts/cro-weekly.py`).
- **Play Console:** sin API/token activo en origen; precios, capturas, reseñas y avisos se revisan a mano en BrowserOS neo (cuenta `alekos20@gmail.com`, desarrollador Cha0smagick `7178773232285214747`). El catálogo se verificó el 24-dic; si se usa `--online`, comprobar HTTP 200 de las 12.
- **Play API (27-dic-2026):** el refresh token de `.gsc-play-token.json` caducó (`invalid_grant`); se reautorizó por OAuth con `.gsc-client.json` (redirect `http://localhost`) y se subieron 7 AAB a producción con `scripts/play-upload.mjs` (Goetia 41, Tarot 27, NOCTEM 32, PSI 13, Lucid 12, Eerie 10, Moon 14). Si vuelve a caducar, repetir el flujo OAuth con la cuenta `alekos20@gmail.com`.

### 3.2 Webhook Hotmart → GA4/MailerLite

- **En producción:** Cloudflare Worker `hotmart-ipn` → `https://hotmart-ipn.magiacaoticapractica.workers.dev/`
  (cuenta Cloudflare `b0e0d06a121b35fc434c56d3261da4fb`; código en `deploy/cloudflare/hotmart-ipn/worker.js`).
  Hotmart Tools → Webhook: ajuste 2.0.0 activo para todos los productos (16 eventos,
  incluidos `Purchase completed` y `Purchase approved`); el ajuste antiguo que apuntaba a
  `cha0smagicklabs.com` (405) quedó desactivado el 26-dic. Hotmart envía un email
  automático de que ese grupo quedo desactivado: **es esperado, no reactivar** (duplicaría
  eventos sobre los productos que tenía).
- **Verificación:** Hotmart envía el `hottok` (header `X-HOTMART-HOTTOK` o campo `hottok` del
  JSON); el Worker lo compara con `HOTMART_HOTTOK` (si no coincide, 401). El valor está en
  `.env` (`HOTMART_HOTTOK`) y en los secrets del Worker.
- **Qué hace:** en `PURCHASE_COMPLETE` con estado `APPROVED`/`COMPLETE` (no en
  `PURCHASE_APPROVED`, para no duplicar):
  1) envía `purchase` a GA4 Measurement Protocol (`GA4_MEASUREMENT_ID`, `GA4_MP_API_SECRET`);
  2) da de alta al comprador en MailerLite (upsert) y lo añade al grupo **Customers**
     (id `207932628942194290`; la API v2 no permite etiquetas por API).
- **Secrets del Worker:** `HOTMART_HOTTOK`, `GA4_MEASUREMENT_ID`, `GA4_MP_API_SECRET`,
  `MAILERLITE_API_KEY`, `MAILERLITE_CUSTOMERS_GROUP` (+ el antiguo `hotmart_secret`, sin uso).
- **Prueba sin efectos:** `POST https://hotmart-ipn.magiacaoticapractica.workers.dev/?dryrun=1`
  con JSON 2.0 y `hottok` válido → devuelve el `purchase` extraído y el estado de config.
  Validado 26-dic: GET 405, hottok malo 401, dry-run 200, `PURCHASE_APPROVED` ignorado.
- **Prueba real desde Hotmart (26-dic):** con la variable `IGNORE_SIDE_EFFECTS=true` en el
  Worker se pulsó Hotmart Tools → Webhook → Run test; los eventos simulados (incluido
  `Purchase completed`) devolvieron **200 - Processed** en el historial de Hotmart, lo que
  confirma que el `hottok` real llega y valida. La variable se retiró justo después
  (bindings actuales: solo los 5 secrets + `hotmart_secret` heredado).
- **Evento de prueba (26-dic):** se envió un `purchase` real con `transaction_id`
  `HP-DRYRUN-0001` (147 EUR, client_id `1386150273.1386003344`) que GA4 aceptó (204) y un
  alta de prueba en MailerLite que se borró. GA4 no permite borrar ese evento; si se
  revisan ingresos, excluir `HP-DRYRUN-0001`.
- **Legado:** `scripts/webhook-receiver.js` (receptor Node autoalojado) sigue en el repo
  solo como referencia; no es el que recibe los eventos.

### 3.3 Email / DNS

- **NO HACER hasta que exista buzón de dominio propio (decisión dueño 26-dic):** no añadir
  `cha0smagicklabs.com` a MailerLite (se eliminó el dominio añadido por error), no tocar
  DNS/SPF/DKIM/DMARC ni activar secuencias de email. MailerLite queda con 15 activos
  (12 EN + 3 ES), formularios incrustados y 2 automatizaciones de lead magnet activas.
  Retomar solo cuando el dueño tenga `hola@`/`contact@`. Histórico en
  `docs/archive/mailerlite-dominio-2026-12-25.md`.

### 3.4 Web, rendimiento y cabeceras

```powershell
node scripts/analytics/prod-smoke.mjs --concurrency 10
node scripts/analytics/lighthouse-audit.mjs --url https://cha0smagicklabs.com --form-factor desktop --no-field
node scripts/analytics/consent-browser-test.mjs --url https://cha0smagicklabs.com
```

- Cloudflare: cabeceras de seguridad/cache y CSP están descritas en
  `docs/archive/action-cloudflare-headers.md` (pendiente de aplicar en el panel).
- `verify_play_catalog.mjs` es el primer chequeo de `npm test` y **hoy falla** por 3 IDs
  fuera de catálogo (ver `ESTADO.md` O7); no es un fallo de esta limpieza.

### 3.5 Bots

- Telegram/Discord: `node scripts/bots/run-bots.js [telegram|discord|all]`; variables en
  `.env`; despliegue descrito en `docs/archive/bot-deployment.md`. No hay secretos en git.

## 4. Seguridad y privacidad

- **`.env`, `.gsc*`, `.play*`, `projects/salesreport_*.csv`, `projects/cookies*`** están
  gitignored; no commitear secretos ni datos de compradores.
- **Decisión GDPR (nov-2026):** se retiraron de la web `projects/clientes/*`,
  `projects/cookies*.json` y reseñas/métricas con datos personales; no se reintroducen.
  No publicar ni usar datos personales de compradores fuera de Hotmart/Play.
- **Analítica:** consent denied por defecto; no usar `purchase` si no existe el evento;
  `purchase_click` no es una compra (ver `docs/archive/event-contract.md`).
- **Contenido:** no prometer resultados mágicos, médicos, psicológicos ni financieros;
  no reseñas falsas, no afirmaciones de eficacia no verificadas.
- **Tokens:** si se filtran (p. ej. logs), rotarlos; no pedir credenciales por chat.

## 5. Activos y reconciliación

- **Catálogo:** `data/play-catalog.json` (12 apps) + `data/catalog-extra.json` (libros,
  bundles, cursos; se añadieron Magia del Caos EN/ES el 26-dic). `products` en DB = 27
  filas (12 apps + 9 libros + 2 bundles + 4 cursos).
- **Entidades y superficies:** `data/entity-map.json` (máquina) y `docs/entity-map.md`
  (humano, generado por `scripts/seo/build-entity-map.mjs`); la referencia de decisión
  `docs/geo-surface-decision.md` no está en el repo (solo en el comentario del script).
- **Inventario de activos:** resumen histórico en
  `docs/archive/canonical-asset-inventory.md`; el estado actual de números y documentos
  vive en `ESTADO.md` y la DB.
- **Enlaces y rutas:** las rutas cortas `/go/...` actuales no son por app: `/go/sigilo`
  redirige a la guía (`lead-magnet`), `/go/apps/` redirige al catálogo. Para la campaña
  hay que crear `/go/<app>-app` (ver `PLAN-VIDEO.md`).
- **Archivos de datos:** `data/` incluye JSONs de GSC/GA4/Play/catálogo y snapshots;
  `data/reporting/` guarda las instantáneas trimestrales; no editar a mano.

## 6. Comprobaciones rápidas

```powershell
# Documentación y catálogo
node scripts/verify_play_catalog.mjs
python scripts/aso/audit-listings.py

# Base de datos
python scripts/db/ingest.py --summary
python scripts/db/ingest_docs_data.py

# Documentos generados (cuando se toquen fuentes)
node scripts/seo/build-entity-map.mjs
node scripts/aso/build-aso-doc.mjs
python scripts/thin_articles_report.py   # salida a docs/archive/thin-articles-progress.md
```

Si algo de esto falla por un ID desconocido, un dato vencido o un token, anotarlo en
`ESTADO.md` (sección de acciones abiertas) en vez de crear un documento nuevo.
