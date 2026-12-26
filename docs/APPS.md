# APPS — catálogo, ASO y pipeline

**Corte:** 26-dic-2026 · **Fuente de verdad del catálogo:** `data/play-catalog.json`
(verificado 24-dic-2026) · **Fichas detalladas:** [`aso-12-apps.md`](aso-12-apps.md)
(generado por `scripts/aso/build-aso-doc.mjs`; no editar a mano) · **Precios:** [`PRECIOS.md`](PRECIOS.md)
(precios actuales **congelados** por decisión del dueño).

## 1. Catálogo actual (12 apps)

| App | Paquete | Precio US$ | Rating (n) | Installs | Página |
|---|---|---:|---|---|---|
| Chaos Sigil Maker & Generator | `com.app.goetiansealsgeneratorapp` | 3,99 | 5,00 (24) | 50+ | `apps/chaos-sigil-generator.html` |
| Arcana Goetia: 72 Spirits & Sigils | `com.cha0smagick.sigilgeneratorfinal` | 3,99 | 4,83 (6) | 50+ | `apps/arcana-goetia.html` |
| Dream Machine: Lucid Dreams | `com.cha0smagick.dreammachine` | 3,99 | 5,00 (1) | 10+ | `apps/dream-machine.html` |
| PSI GYM / ESP Test | `com.cha0smagicklabs.zenercards` | 3,99 | 5,00 (4) | 10+ | `apps/psi-gym.html` |
| VÖLVA / Norse Rune Oracle | `com.japps.norse_oracle` | 3,99 | 5,00 (2) | 10+ | `apps/norse-rune-oracle.html` |
| Moon Phases & Lunar Calendar | `com.lunarapp.app` | 3,99 | 4,25 (4) | 10+ | `apps/lunar-phase-calculator.html` |
| I Ching: 64 Hexagrams | `com.app.ichingoracle` | 3,99 | sin rating (0) | 10+ | `apps/iching-oracle.html` |
| Astral Lab: Natal Chart | `com.cha0smagicklabs.astralchart` | 6,99 | 4,67 (3) | 5+ | `apps/astral-lab.html` |
| Tarot Rider-Waite: Full Deck | `com.cha0smagick.unofficialraiderwaite` | 9,99 | 4,50 (10) | 10+ | `apps/unofficial-rider-waite-tarot.html` |
| NOCTEM: Ghost Hunting Toolkit | `com.cha0smagicklabs.noctemapp` | 9,99 | 5,00 (1) | 10+ | `apps/noctem-tools.html` |
| Eerie Roads: Paranormal Map | `com.cha0smagicklabs.eerieroads` | 9,99 | 5,00 (1) | 1+ | `apps/eerieroads.html` |
| Lucid Dream: Astral Projection | `com.cha0smagicklabs.luciddreamer` | 9,99 | sin rating (0) | 0+ | `apps/lucid-dream.html` |

- Todos en producción, con listado EN y ES (Tarot añade zh-CN); **0 problemas de límites**
  (título ≤30, short ≤80, long ≤4000). Verificado con `scripts/aso/audit-listings.py`.
- Ratings/installs son los del catálogo verificado el 24-dic-2026; **no** son datos de
  Play Console en vivo. Las cifras de ventas están en `OPERACION.md` / DB.
- Las promos de PSI GYM (2,99) y Lucid Dream (8,99) se consideran etapa cerrada: el
  precio de lista es el vigente; retirar cualquier promo activa en Play Console.
- **Ojo (verificación de catálogo):** `node scripts/verify_play_catalog.mjs` falla hoy
  por 3 IDs fuera de catálogo: `com.cha0smagicklabs.archeokit` y
  `com.cha0smagicklabs.oracos` en `data/play-reviews-2026-12-24.json`, y
  `com.cha0smagicklabs.ufotoolkit` en `apps/ufo-toolkit.html`, `apps/index.html`,
  `es/apps/ufo-toolkit-laboratorio-uap.html`. No introducir esos IDs en páginas nuevas;
  decisión del dueño en `ESTADO.md` (O7).

## 2. ASO y fichas

- Títulos y descripciones actuales en `_play-listings.json` y `aso-12-apps.md`; los
  títulos largos que propone el doc ASO antiguo no caben en Play: usar los listados
  reales.
- Prioridad de conversión: **reseñas** (41 escritas; 9 de 12 apps con alguna; objetivo
  50 y ≥10 apps), capturas/feature gráfico, y claridad de la promesa (“offline”,
  “one-time”, “no ads/account”).
- Prompt nativo de reseña (A2) y pedir reseña a compradores en día 3: pendiente de Play
  Console / build.
- No prometer resultados mágicos ni “IA que adivina”; el diferencial es offline, pago
  único y privacidad.

## 3. Pipeline de apps nuevas

Regla: 1 app cada 3–4 semanas, pago único 3,99–9,99 US$, offline, sin cuentas ni ads;
validar hueco con Keyword Planner/GSC antes de programar. No duplicar las 12 actuales.

| # | Candidata | Precio objetivo US$ | Motivo / hueco |
|---|---|---:|---|
| 1 | **Geomancia** (16 figuras, escudo de 12 casas, jueces) | 4,99 | sistema tradicional con estructura fija; no hay app en catálogo |
| 2 | **Sinastría** (comparar dos cartas natales) | 7,99 | Astral Lab calcula una; falta comparación |
| 3 | **Sigilo pitagórico** | 4,99 | flujo guiado; el generador actual usa 6 alfabetos y kameas |
| 4 | **Diseñador de bindrunas** | 4,99 | VÖLVA lee runas; falta componer bindrunas |
| 5 | **Péndulo de calibración** | 4,99 | histórico local + modo avión |
| 6 | **Gestor de servidores** | 4,99 | registro del ciclo de vida (curso/libros) |
| 7 | **Diario de ritual / grimorio offline** | 6,99 | plantillas de 10 campos, export PDF, cifrado local |
| 8 | **Runas: tiradas avanzadas + diario** | 4,99 | versión avanzada de VÖLVA |

**Gates antes de construir:** (1) ≥1 keyword con volumen razonable y competencia
baja/media; (2) diferencial que los top cobran por suscripción y aquí es offline pago
único; (3) 1 pantalla principal + cálculo local + historial/export, sin backend ni
cuentas; (4) precio 4,99–9,99 y garantía 7 días; (5) máximo 3–4 semanas de build + ficha
+ página web + herramienta gratis con CTA. Primer candidato: validar Geomancia
(`geomancy app`, `geomancia app`) y abrir plan `.opencode/plans/geomancia.md`.

## 4. Apps → herramientas web gratuitas

- 76 herramientas web; 73 con enlace directo a Play y 59 con UTM (`web`/`tool`). Las 3
  restantes (`full-birth-chart`, `moon-phase-calendar`, `zodiac-cusp-calculator`) enlazan
  a páginas de app, no directo a Play.
- La herramienta gratis es el lead magnet y la prueba; el CTA a la app debe ser único y
  visible. Evitar dos apps compitiendo en la misma página (auditoría de cohesión visual,
  24-dic: CTA primario único; precio y rating reales juntos).
- No inventar testimonios en herramientas: usar reseñas reales de Play con autor, fecha
  y enlace (`data/play-reviews-2026-12-24.json`).
- Detalle histórico de portado y auditorías de diseño: `docs/archive/app-logic-to-web-tools-2026-12-24.md`,
  `docs/archive/design-audit-tools-2026-12-24.md`, `docs/archive/visual-cohesion-oracles-2026-12-24.md`.

## 5. Enlaces útiles

- Catálogo: `data/play-catalog.json` · listados: `_play-listings.json`
- Auditoría ASO: `scripts/aso/audit-listings.py`; generar doc: `scripts/aso/build-aso-doc.mjs`
- Verificación de IDs: `node scripts/verify_play_catalog.mjs` (sin `--online`; usar
  `--online` solo si se quiere comprobar HTTP 200 de las 12).
- Precios y márgenes: [`PRECIOS.md`](PRECIOS.md). Vídeo y campaña: [`PLAN-VIDEO.md`](PLAN-VIDEO.md).
