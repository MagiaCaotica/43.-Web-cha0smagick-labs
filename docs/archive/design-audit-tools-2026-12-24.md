# Auditoría visual de herramientas gratuitas — 24-dic-2026

**Criterio aplicado (core/ui-designer):** jerarquía en tres niveles (qué es → configura → resultado), contraste real sobre fondo negro, controles táctiles ≥44 px, inputs a 16 px para evitar zoom en iOS, foco visible, tablas y acordeones legibles, resultado como protagonista, CTA honesto y cita real. Sin decoración porque sí.

## 1. Auditoría automática de las 80 páginas de herramientas

- `tools/*.html` + `es/tools/*.html` (sin `index.html`): **80 páginas**.
- **43** usan el motor atómico (`atomic-tools.css` + `toolkit.css`); **37** son herramientas propias con CSS propio.
- **80/80** tienen un solo `<h1>`; **0** caracteres de reemplazo `U+FFFD`; **79/79** no-índice cargan `toolkit.css`.
- **Limpieza de prueba social:** había 23 bloques `funnel-testimonial` con testimonios fabricados (“verified purchaser”) en herramientas. Ahora **0** coincidencias de “verified purchaser” / “comprador verificado”: 16 sustituidos por reseñas reales de Google Play (autor, fecha, estrellas y enlace) y 7 eliminados porque su app no tiene reseña escrita (I Ching, Lucid Dream, NOCTEM).

## 2. Cambios visuales aplicados

### Capa compartida — `css/tool-polish.css` (79 páginas)
- Tipografía: balance de titulares, `text-wrap: pretty` en párrafos/listas/tablas, suavizado y selección en color de marca.
- Controles: inputs/selects a 16 px y 46 px de alto; foco visible; botones deshabilitados con estado claro; `-webkit-tap-highlight-color: transparent`.
- Tablas comparativas: sin bordes pesados, cabecera dorada, filas separadas por líneas sutiles, `check/cross` con contraste legible, última fila de precio destacada.
- Acordeones FAQ: `summary` de 46 px, marcador `+ / −` limpio, borde divisorio y panel con fondo propio.
- Testimonios: cita con filete dorado, fondo degradado suave y autor en monoespaciada con enlace a Google Play.
- Resultados: tarjetas de resultado con superficie propia, cifras en `tabular-nums` y sombra contenida.
- Móvil: contenedores a 1rem, tabla a 0,8rem, grids de resultados 2 columnas.

### Herramientas revisadas a fondo (paso a paso)

| Herramienta | Problema detectado | Cambio visual/funcional |
|---|---|---|
| `tools/astrology-sign-calculator.html` | CTA final equivocada (Moon Phases, $3.99), FAQ con precio incorrecto, “Swiss Ephemeris” falso, testimonio fabricado, iconos `??`, sin ciudad | Motor real Sol/Luna/Ascendente/MC; 321 ciudades con datalist; tarjetas con símbolos `☉ ☽ ASC`; notas de precisión; CTA única a Natal Chart ($6.99, 4.7★, 3 ratings); cita real de Rolando; FAQ sin afirmaciones falsas |
| `tools/full-birth-chart.html` + `rising-sign-calculator`, `moon-sign-calculator` | El formulario pedía ciudad y la ignoraba; texto vendía “aproximación” | Motor `AstroCore` en `atomic-tools.js`; campos conectados; hero/meta actualizados; precisión visible; fallback honesto si la ciudad no está en el listado |
| `tools/sigil-generator.html` | Sin controles de personalización, solo SVG, emojis en botones de ejemplo | Checkbox “Y como vocal” (semántica de la app), deslizador de grosor, export PNG 1200 px + SVG, marco y SVG con sombra/radio; botones de ejemplo legibles |
| `tools/zener-esp-trainer.html` | Emojis de colores como símbolos; colores azul/rojo/verde ajenos a la marca; historial roto al mezclar ensayos con sesiones; sin z/percentil/efecto | Símbolos SVG monocromos dorados; paleta de marca; panel de resultados con z, percentil y Cohen's h; resumen agregado de sesiones; estilo `.pooled-stats` |
| Resto de herramientas propias (33) | Heredan `toolkit.css`; algunas con tablas/acordeones densos y CTA de testimonios falsos | `tool-polish.css` global + testimonios reales; sin cambios de lógica ni de IDs |

## 3. Verificación

- Local (HTTP 8765): `tools/astrology-sign-calculator.html` con 1965-09-10 14:16 Bangkok → ASC 281.6593° (Capricornio 11°40′), MC 200.1663° (Libra 20°10′), Sol Virgo 17°22′, Luna Piscis 8°07′.
- Local: `tools/full-birth-chart.html` con los mismos datos → resultado completo con Sol, Luna, Ascendente, Medio Cielo, fase lunar y hora UTC/Asia/Bangkok.
- Local: `tools/zener-esp-trainer.html` → 25 ensayos, resultados visibles, z/percentil/Cohen's h/agregado correctos.
- `node --check` en `js/astro-core.js`, `js/world-cities.js`, `js/atomic-tools.js`, `js/zener-trainer.js`.
- Test de regresión `tools/astrology` contra el vector de `HouseCalculator.kt`: ASC 281.6593° ✓, MC 200.1663° ✓.

## 4. Lista de seguimiento (siguientes pasadas, una por una)

Estado: `[x]` pasada global + revisión profunda; `[~]` pasada global aplicada, falta revisión visual página a página.

- [x] `astrology-sign-calculator.html`
- [x] `full-birth-chart.html`, `rising-sign-calculator.html`, `moon-sign-calculator.html` (motor + copia; los dos últimos están en ES bajo `/tools/` y mantienen su diseño atómico)
- [x] `sigil-generator.html`
- [x] `zener-esp-trainer.html`
- [~] `viking-runes.html`, `rune-drawer.html`, `iching.html`, `iching-changing-lines.html`, `tarot-yes-no.html`, `lunar-phase.html`, `spell-builder.html`, `goetic-spirit-selector.html`, `planetary-hours.html`, `planetary-kamea-sigil.html`, `sigil-charging-timer.html`, `gnosis-timer.html`, `reality-check-tracker.html`, `candle-color-calculator.html`, `moon-voc.html`, `digital-pendulum.html`
- [~] Páginas de juego/entretenimiento con tablas y botones propios (`beat-the-dealer.html`, `roulette-lab.html`, `inwo-illuminati.html`, `pentex-werewolf.html`, `schrecknet-nosferatu.html`, `pixellibre.html`, `verbo-hecho-codigo.html`, `synthetic-gods.html`, `tengwar-transcriber.html`, `dashboard-colombia.html`)
- [~] 43 herramientas atómicas (heredan `atomic-tools.css` + `toolkit.css` + `tool-polish.css`; revisar una a una sus formularios/resultados en la próxima pasada)

**Criterio para marcar `[x]` en las pendientes:** abrir en local con 390 px y 1440 px, comprobar que no hay scroll horizontal, que el resultado se ve sin hacer scroll tras enviar, que todos los controles miden ≥44 px, que el foco es visible, que no hay emojis decorativos en el resultado principal y que la cita y el CTA apuntan a la app/libro correctos.
