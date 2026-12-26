# Documentación — Cha0smagick Labs

**Empieza aquí.** Esta carpeta está ordenada por **fuente de verdad**, no por fechas.
Los documentos activos son pocos; el histórico está en `docs/archive/` (solo para
consultar el detalle, no para operar). Última limpieza: **26-dic-2026**.

## Documentos activos

| Doc | Qué contiene | Cuándo usarlo |
|---|---|---|
| [`ESTADO.md`](ESTADO.md) | Estado actual del negocio, KPIs, decisiones vigentes, acciones abiertas (dueño vs agente/consola) | Al empezar una sesión o antes de tocar algo |
| [`PLAN-UNICO.md`](PLAN-UNICO.md) | Plan maestro vigente: meta 5.000 US$/mes, aritmética, fases, gates G0–G4, backlog atómico | Para priorizar y aceptar tareas |
| [`PLAN-VIDEO.md`](PLAN-VIDEO.md) | Campaña de 28 días aprobada: vídeo corto con Google Flow, Telegram + Shorts + Reels, $0 medios | Para producir y medir la campaña |
| [`PRECIOS.md`](PRECIOS.md) | Estudio completo de precios de las 12 apps (26-dic). Precios actuales **congelados** por decisión del dueño | Como referencia; no ejecutar subidas sin nueva decisión |
| [`APPS.md`](APPS.md) | Catálogo de apps, estado de listings, pipeline de apps nuevas, herramientas web | Para tocar apps, ASO o pipeline |
| [`CRECIMIENTO.md`](CRECIMIENTO.md) | Audiencia, SEO/GEO, keywords, distribución (Telegram, Reddit, X, Facebook), creadores/afiliados | Para cualquier acción de marketing o contenido |
| [`CURSOS.md`](CURSOS.md) | Hotmart: productos, precios, cupones, afiliados, QA, legal y pendientes de los cursos | Para tocar cursos, landings o Hotmart |
| [`OPERACION.md`](OPERACION.md) | Base de datos, runbooks, eventos, seguridad/privacidad, activos y reconciliación | Para scripts, datos, infraestructura y accesos |

### Referencias generadas (no editar a mano)

| Archivo | Generado por | Nota |
|---|---|---|
| [`aso-12-apps.md`](aso-12-apps.md) | `scripts/aso/build-aso-doc.mjs` | Fichas ASO detalladas ES/EN |
| [`entity-map.md`](entity-map.md) | `scripts/seo/build-entity-map.mjs` | Entidades y superficies (humano); JSON en `data/entity-map.json` |

## Datos y verdad operativa

- **Catálogo de apps:** `data/play-catalog.json` (fuente única de verdad; lo verifica
  `node scripts/verify_play_catalog.mjs`).
- **Base de negocio:** `data/cha0smagick.db` (SQLite). Se actualiza con
  `python scripts/db/ingest.py --summary` y `python scripts/db/ingest_docs_data.py`.
  Ver `OPERACION.md`.
- **Precios y canal (datos estructurados):** tablas `app_pricing`, `competitor_prices`,
  `audience_snapshots` en la DB; fuentes en `data/pricing-study-2026-12-26.json` y
  `data/channel-snapshots-2026-12-26.json`.
- **Regla:** los datos y métricas van a la DB / JSON; las decisiones y el porqué van a
  los documentos activos; no se crean documentos nuevos por cada tanda. Actualizar
  `ESTADO.md` al cerrar una fase y `PLAN-UNICO.md` si cambia el plan.

## Archivo y limpieza (26-dic-2026)

- **Activo:** este índice + 8 documentos + 2 generados.
- **Archivado:** los 55 `.md` anteriores de `docs/` (planes viejos, análisis fechados,
  playbooks y logs) más `PENDIENTE.md`, `PROJECT-BIBLE.md` (ago-2026) y planes de
  `.opencode/plans/` en `docs/archive/`. Nada se ha perdido: el histórico está en
  `docs/archive/` y en `git log`.
- **Purgado:** `projects/docs/archive/snapshots/*.md` (snapshots de navegador),
  `docs/thin-articles-progress.md` (progreso generado y caducado) y artefactos de
  trabajo obsoletos. `.firecrawl/` se conserva porque `scripts/seo/link-opportunities.mjs`
  lo usa como corpus offline.
- **Fuentes de ingesta que viven en el archivo:** `docs/archive/reach-leads-*.md` y
  `docs/archive/reach-x-*.md` los lee `scripts/db/ingest.py`; no borrarlos.

## Convenciones

- Fechas `AAAA-MM-DD`; acciones atómicas con responsable y criterio de aceptación.
- No prometer resultados mágicos, no inventar testimonios, no comprar reseñas.
- Precios: mínimo 3,99 US$, máximo 9,99 US$, pago único, sin suscripciones ni anuncios.
- No cambiar precios en Play Console sin decisión del dueño (hoy: **congelados**).
- Si algo requiere tocar código: plan en `.opencode/plans/<slug>.md` y luego build.
- El histórico de decisiones se queda en `git log` y `docs/archive/`; no se copia aquí.
