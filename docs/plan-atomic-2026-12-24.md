# Plan atómico — Herramientas gratuitas + captura SEO (2026-12-24)

**Objetivo:** convertir las herramientas gratuitas en el mejor producto de entrada de Cha0smagick Labs (precisión, confianza, utilidad real, diseño cuidado y siguiente paso claro hacia app/libro) y recuperar clics en páginas que ya impresionan. Cada tarea es verificable y se marca aquí con evidencia.

**Fuentes:** apps Android en `D:\1. APPS ANDROID`; GSC `data/seo-snapshot-2026-12-23.json` (cerrado al 22-dic); reseñas reales `data/play-reviews-2026-12-24.json`; informe SEO `docs/keywords-gsc-viral-2026-12-24.md`.

## 0. Inventario app → web

- [x] **0.1** Inventario descriptivo en `docs/app-logic-to-web-tools-2026-12-24.md` (astralchart, Magickal Seals, zenercards, Lunar, I Ching, Rider-Waite, Völva, NOCTEM, Goetic altar y resto).
- [x] **0.2** `WorldCities.kt` (321 ciudades) → `js/world-cities.js` + `data/world-cities.json`. Parseo: 321/321, 0 líneas fallidas.

## 1. Núcleo astronómico web (lógica de `astralchart`)

- [x] **1.1** `js/astro-core.js`: Sol, Luna (términos Meeus/ELP de `PlanetaryCalculator.kt`), Ascendente/MC (`HouseCalculator.kt`), GMST, conversión local→UTC con zona IANA y fallback de offset.
- [x] **1.2** Test de regresión contra `HouseCalculator.kt`: 1965-09-10 14:16 UTC+7 Bangkok → ASC 281.6593°, MC 200.1663°, RAMC 198.6209°. **Pasa** (diferencia < 0.0001).
- [x] **1.3** `tools/astrology-sign-calculator.html`: selector de ciudad con datalist (321), Sol/Luna/Ascendente/MC con grados, nota de precisión, CTA única a Natal Chart ($6.99, 4.7★/3 ratings), sin CTA de Moon Phases, sin “Swiss Ephemeris”, testimonio real de Rolando. Probado en navegador local: Bangkok → ASC Capricornio 11°40′, MC Libra 20°10′, Sol Virgo 17°22′, Luna Piscis 8°07′.
- [x] **1.4** `js/atomic-tools.js` + `data/atomic-tools.json` + `tools/full-birth-chart.html`, `rising-sign-calculator.html`, `moon-sign-calculator.html` (y `es/tools/full-birth-chart.html`): usan `AstroCore` y ciudad; campos conectados; resultado con grados y UTC. Probado en local: Bangkok → Sol/Luna/Ascendente/MC/fase lunar correctos.
- [x] **1.5** Textos de precisión corregidos en las páginas tocadas (sin promesa de Swiss Ephemeris; límites de hora/ciudad visibles).

## 2. Herramientas, estadística y confianza

- [x] **2.1** `js/zener-trainer.js` + `tools/zener-esp-trainer.html`: z-score, percentil, Cohen's h, p exacta, agregado de sesiones; corregido bug que mezclaba ensayos con sesiones en localStorage; símbolos SVG limpios en tarjeta y botones. Probado en local: 25 ensayos, panel visible, 4/25 → p 0.7660, z −0.50, percentil 30.9%, h −0.10.
- [x] **2.2** Limpieza global de testimonios fabricados en `tools/` y `es/tools/`: 16 sustituidos por reseñas reales de Google Play y 7 eliminados (sin reseña escrita). `rg "verified purchaser|comprador verificado"` → **0**.
- [x] **2.3** CTA corregidas en las páginas revisadas (Natal Chart $6.99; Moon/ESP/Sigil $3.99; enlaces Play con UTM).

## 2B. Auditoría visual quirúrgica (nueva, 24-dic)

- [x] **2B.1** Auditoría automática de 80 páginas: 80/80 con un solo H1, 0 `U+FFFD`, 79/79 no-índice con `toolkit.css`; 43 atómicas + 37 propias. Informe en `docs/design-audit-tools-2026-12-24.md`.
- [x] **2B.2** Capa visual compartida `css/tool-polish.css` enlazada en 79 páginas de herramientas: tipografía, foco visible, controles 16 px/46 px, tablas, acordeones, citas reales, resultados con `tabular-nums`, responsive.
- [x] **2B.3** Revisión profunda: `astrology-sign-calculator.html`, `sigil-generator.html` (Y como vocal + grosor + PNG 1200 px, portado de la app), `zener-esp-trainer.html`, `full-birth-chart.html` / `rising` / `moon-sign` (atomic).
- [~] **2B.4** Revisión visual página a página del resto de herramientas propias (lista y criterio en `docs/design-audit-tools-2026-12-24.md` §4). Pendiente en próximas pasadas; las 43 atómicas ya heredan la capa compartida.

## 3. SEO P0: capturar impresiones existentes

- [x] **3.1** Páginas con 0 clics: title/meta/quick-answer actualizados en `sigils…guide-4`, `astrology-apps-compared`, `nasa-jpl-vs-swiss-ephemeris-accuracy`, `how-long-sigil-takes-to-work`, `72-goetia-demons-complete-list`, `astral-projection-safety…`, `the-78-tarot-cards-complete-reference-list`, `goetia-cabinet-classification`, `lucid-dreaming-alarm-guide`, `evp-vs-spirit-box-comparison-guide`, `birth-chart-app-accuracy-comparison` (rune-casting y astrology-apps ya tenían quick-answer; se revisó su title/meta).
- [x] **3.2** Consultas a tiro: quick-answer/bloques en `goetic-magic-beginners-guide` (ya existía), `sigil-binding-unbinding…`, `spirit-box-frequency-settings` (ya existía), `evp-recording-complete-guide`, `astrology-sign-calculator` (chiron FAQ + ascendant/big three), `celtic-cross`, `death-card-tarot-meaning` (ya tenía quick-answer).
- [x] **3.3** Verificado en producción el 24-dic tras el despliegue de Pages (`cc0c516c`): 200 y contenido nuevo en `/tools/astrology-sign-calculator.html`, `/css/tool-polish.css`, `/js/astro-core.js`, `/tools/zener-esp-trainer.html`, `/tools/sigil-generator.html`, `/blog/72-goetia-demons-complete-list.html`. Ventana de medición: 7-ene-2027 (14 días).

## 4. Cierre

- [x] **4.1** Tests y verificaciones locales: `verify-all` (0 errores, 0 `U+FFFD`, 79/79 polish, 0 testimonios falsos), `node --check` de JS, JSON válidos, pruebas de navegador local de astrología, full-birth-chart, zener y sigil.
- [x] **4.2** Commit `cc0c516c` en `main` + push; comprobado en vivo con HTTP 200 y texto nuevo en las URLs tocadas (ver 3.3).
- [x] **4.3** `docs/PLAN-UNICO.md` §10 actualizado con la Fase N; próxima fecha de medición: **23-ene-2027** (misma muestra GSC/SERP/GA4 + revisión de las 12 páginas de CTR).

---

## Estado

| Fecha | Hecho | Evidencia |
|---|---|---|
| 2026-12-24 | Plan creado | este archivo |
| 2026-12-24 | Inventario apps, motor astro, herramientas, testimonios y capa visual | `docs/app-logic-to-web-tools-2026-12-24.md`, `docs/design-audit-tools-2026-12-24.md`, verificación local 0 errores |
| 2026-12-24 | SEO P0 de títulos, metas y respuestas directas | 11 páginas + `celtic-cross.html`; ver informe de diseño/seo |
| 2026-12-24 | Producción verificada y plan cerrado hasta la próxima medición | commit `cc0c516c`, HTTP 200 + contenido nuevo en 6 URLs comprobadas; próxima lectura 23-ene-2027 |


## 5. Cohesión visual y oráculos web (segunda pasada 24-dic)

- [x] **5.1** Botones de compartir unificados en todo el sitio: círculos de icono 48 px (44 móvil), dorado sobre negro, SVG inline en 170 anclas de 34 plantillas, iconos en JS y barra de compartir de herramientas; `style.css/.min.css`, `conversion.js/.min.js`, `sw.js` a v10 y versiones de asset bumpeadas en 1.051 HTML.
- [x] **5.2** 5 apps web gratuitas con datos de las apps: `moon-phase-oracle`, `i-ching-reading`, `rider-waite-tarot-reading`, `futhark-rune-oracle`, `goetic-altar`; 78 imágenes de tarot optimizadas (2,0 MB); enlazadas en `tools/index.html`, `sitemap.xml` y `llms.txt`.
- [x] **5.3** Verificación local de las 5 herramientas con BrowserOS neo (resultado, imágenes, búsqueda Goetia) y cero errores de sintaxis/JSON.
- [~] **5.4** Revisión visual manual del resto de herramientas existentes (sigue en `docs/design-audit-tools-2026-12-24.md` §4).
- Informe: `docs/visual-cohesion-oracles-2026-12-24.md`.
- [x] **5.5** Caja de compartir centrada y completa en todo el sitio: fila centrada (`justify-content:center`, margen del botón a 0 para compensar reglas inline antiguas de `.share-section a`), 10 redes en todas las páginas (X, Facebook, Telegram, WhatsApp, Instagram, TikTok, Reddit, Pinterest, LinkedIn, Email) + copiar enlace por JS; unificados los 78 blogs con marcado antiguo (`.share`, `.share-section`, `.share-links` duplicado); `conversion.min.js` corregido para que el texto salga en el idioma de la página y la barra guarde el nuevo formato. Verificado en local: 430 páginas con `.share-buttons`, 0 sin SVG, 0 sin red, centros alineados (833=833).
