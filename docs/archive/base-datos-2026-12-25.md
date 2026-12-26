# Base de datos de negocio — `data/cha0smagick.db` (25-dic-2026)

Una sola base SQLite con todo el dato de negocio que ya estaba repartido en JSON/CSV/MD.
Se rellena con **un script** que solo lee ficheros del repo (no gasta créditos ni llama APIs).

```powershell
python scripts/db/ingest.py            # crea o actualiza data/cha0smagick.db
python scripts/db/ingest.py --summary  # además imprime el resumen de negocio
```

- **Incremental e idempotente**: cada fila tiene clave natural; relanzar no duplica y solo
  agrega lo nuevo o actualiza lo que cambió en la fuente. Comprobado: segunda ejecución
  seguida → `filas nuevas: 0 | filas actualizadas: 0`.
- **Autoverificación**: al final comprueba que `play_sales` = Σ `play_monthly.charges`
  (181) y `hotmart_sales` = Σ `hotmart_monthly.count` (10) y que las tablas clave no estén
  vacías. Si falla, sale con código 1.
- **Auditoría**: cada ejecución deja una fila en `ingested_runs`.
- **Sin PII**: no importa compradores, correos ni nombres de clientes. El repo es público y
  GitHub Pages sirve la raíz, así que `data/cha0smagick.db` es descargable como el resto de
  `data/`: contiene ingresos agregados y ventas sin identidad del comprador.

## Fuentes que lee

| Fuente | Tablas |
|---|---|
| `data/play-catalog.json` | `products` (apps), `app_metrics_snapshots` |
| `books/index.html` (JSON-LD ItemList) | `products` (libros) |
| `data/catalog-extra.json` (cursos y bundles, precios/checkout de `books/index.html`) | `products` |
| `data/play-reviews-*.json` | `app_reviews` |
| `data/reporting/quarterly-*.json` (**solo la última instantánea**: trae el histórico corregido) | `play_sales`, `play_monthly`, `hotmart_sales`, `hotmart_monthly`, `gsc_daily`, `gsc_monthly`, `ga4_daily`, `ga4_channels`, `ga4_countries`, `ga4_events`, `audience_snapshots`, `content_monthly` |
| `data/seo-snapshot-*.json` (bloque `28d`) | `gsc_query_snapshots`, `gsc_page_snapshots` |
| `data/outreach-*.json` | `outreach_posts`, `outreach_blocked` |
| `docs/keywords-annotated-*.csv` | `keywords` |
| `docs/reach-leads-*.md` | `reach_leads` |
| `docs/reach-x-*.md` | `x_posts` |
| `data/reporting/play-console-snapshot-*.json` | `play_console_windows` |

## Tablas

| Tabla | Clave | Qué guarda |
|---|---|---|
| `products` | `product_id` | Catálogo: 12 apps, 9 libros, 2 cursos, 2 bundles (25 filas) |
| `app_metrics_snapshots` | `captured_at, package` | Título, precio, rating, valoraciones, reseñas escritas, instalaciones (nivel) |
| `app_reviews` | `package, author, review_date, content_hash` | 41 reseñas escritas de Play |
| `play_sales` | `sale_date, package, country, occurrence` | 181 cargos con importe neto en USD |
| `play_monthly` | `month` | Cargos, reembolsos y neto por mes |
| `hotmart_sales` | `sale_date, product, occurrence` | 10 ventas 2026 con moneda, bruto y neto |
| `hotmart_monthly` | `month` | Agregado mensual |
| `gsc_daily` / `gsc_monthly` | `day` / `month` | Clics, impresiones, CTR, posición |
| `gsc_query_snapshots` | `snapshot_date, query` | 1.000 consultas del corte 28d |
| `gsc_page_snapshots` | `snapshot_date, page` | 585 páginas del corte 28d (`path` sin dominio) |
| `ga4_daily` | `day` | Sesiones, usuarios, vistas, clics de compra, checkout, clics a Play |
| `ga4_channels` / `ga4_countries` | `captured_at, ...` | Canales y países de la ventana del informe |
| `ga4_events` | `captured_at, event` | Eventos GA4 de la ventana |
| `audience_snapshots` | `captured_at, channel, metric` | Telegram (canal/coven/Labs) y correo por grupo |
| `content_monthly` | `month, source` | Páginas HTML publicadas por mes según el informe |
| `outreach_posts` / `outreach_blocked` | `source_date, ...` | Publicaciones y bloqueos de outreach |
| `reach_leads` | `source_date, thread_url` | 4 publicados, 8 candidatos, 9 descartados (25-dic) |
| `x_posts` | `url` | 17 piezas de @Cha0smagickLABS del 25-dic |
| `keywords` | `source_date, keyword, occurrence` | 1.581 keywords anotadas (volumen, CPC, cluster, cobertura, veredicto) |
| `play_console_windows` | `captured_at, app` | Ingreso por app de la lectura manual de Play Console (12-nov a 10-dic) |
| `ingested_runs` | `id` | Log de ejecuciones de la ingesta |

Vista de conveniencia: `v_monthly_revenue` (une Play y Hotmart por mes).

## Consultas de ejemplo

```sql
-- Ingresos netos por mes y fuente
SELECT month, source, ROUND(usd_net, 2) AS usd_net, units
FROM v_monthly_revenue ORDER BY month, source;

-- Top apps por neto y unidades
SELECT app, COUNT(*) AS cargos, ROUND(SUM(usd), 2) AS neto
FROM play_sales GROUP BY app ORDER BY neto DESC;

-- Páginas con impresiones y 0 clics en el último corte
SELECT path, impressions, position
FROM gsc_page_snapshots
WHERE snapshot_date = (SELECT MAX(snapshot_date) FROM gsc_page_snapshots)
  AND clicks = 0 AND impressions >= 90
ORDER BY impressions DESC;

-- Keywords de mayor volumen sin cobertura
SELECT keyword, volume_month, cluster, page, verdict
FROM keywords WHERE coverage != 'cubierta'
ORDER BY volume_month DESC LIMIT 20;

-- Audiencia
SELECT channel, metric, value FROM audience_snapshots
ORDER BY captured_at DESC LIMIT 10;
```

Desde OpenCode se puede consultar con el MCP `duckdb` (ya configurado) o con
`python -c "import sqlite3; ..."`.

## Cómo agregar datos nuevos

1. Deja el fichero nuevo junto a los de su familia, con la fecha en el nombre
   (`quarterly-YYYY-MM-DD.json`, `seo-snapshot-YYYY-MM-DD.json`, `outreach-YYYY-MM-DD.json`,
   `play-reviews-YYYY-MM-DD.json`, `keywords-annotated-YYYY-MM-DD.csv`,
   `reach-leads-YYYY-MM-DD.md`, `reach-x-YYYY-MM-DD.md`, `play-console-snapshot-YYYY-MM-DD.json`).
2. Ejecuta `python scripts/db/ingest.py --summary`.
3. Si es una fuente nueva, añade su tabla y su función `ingest_*` en `scripts/db/ingest.py`
   y llámala en `main()`. Las claves naturales llevan la fecha cuando el dato es un snapshot.

## Qué queda fuera (a propósito)

- Los JSON derivados que se recalculan solos (`tool-funnels.json`, `entity-map.json`,
  `link-graph.json`, `seo-snapshot` salvo queries/pages, `ga4-ai-referrals`, `serp-ai-visibility`).
- `data/guerrilla/` (ignorado en git y con correos de terceros).
- Datos de compradores (nombre, correo, país de compra individual): privacidad.
- Los markdown de estrategia (`docs/`): son texto, no filas; se referencian desde aquí.
