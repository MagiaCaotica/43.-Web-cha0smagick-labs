# Plan: cobrar astral y goetia con lo que ya existe

Fecha: 30 nov 2026 · Base: `Keyword Stats 2026-11-26` (3 CSV, 1.579 kw, cuenta Google Ads Colombia) + Search Console `sc-domain:cha0smagicklabs.com` 1 ago–29 nov 2026 + SERP manual (Google, gl=co / gl=us).

## Objetivo

Que las búsquedas caras de astral y goetia terminen en Astral Lab ($6.99) y Arcana Goetia ($3.99). Sin escribir un blog nuevo: ya hay 16 páginas de astral y 251 keywords de goetia cubiertas.

## Qué dice el dato (deduplicado por tema)

El CSV asigna a cada alias el volumen del tema completo (8 alias de "astral projection" reportan 50K cada uno). Sumar la columna infla ~6x. Estas cifras ya están deduplicadas por firma (volumen + puja).

| Cluster | Temas únicos | Búsq/mes | Puja (COP) | Puja máx USD | Crecimiento 3m |
|---|---|---|---|---|---|
| Astral | 36 | 95.800 | 505–29.622 | $7,40 | +900% |
| Goetia | 19 | 114.300 | 567–44.591 | $11,15 | +900% |
| Astrología | 59 | 1.358.300 | 106–27.769 | $6,90 | 0% |
| Sigilo / caos | 13 | 13.200 | 864–13.019 | $3,25 | 0% |

Astrología: el volumen está en dos términos de 500K/mes con puja de 106–968 COP ($0,03–$0,24). Es tráfico, no caja. El dinero del cluster está en marcas ajenas ("co star birth chart", 50K/mes, puja 1.905–6.782) que no se pueden poseer.

## Línea base medida (no supuesta)

- 1.018 clics / 42.531 impresiones en 4 meses (8,5 clics/día), CTR 2,39%.
- 10 páginas concentran 642 clics (63%).
- Astral: 16 páginas EN publicadas entre el 23 y el 30 de noviembre. Suman ~250 impresiones. "astral projection" no aparece como consulta en GSC.
- ES: `blog/es-proyeccion-astral-principiantes.html` → 63 impresiones, posición 25,6 (página 3). `blog/es-goetia-invocar.html` → sin impresiones visibles.
- Astrología: `blog/astrology-apps-android-guide.html` → posición 7,3 con 118 impresiones y **0 clics**. `astrology-apps-compared.html` → posición 63,7 con 260 impresiones y 0 clics.

## Diagnóstico

1. El producto ya está en la página (Astral Lab aparece en la guía ES con precio). El cuello de botella no es oferta ni contenido: es autoridad e intención.
2. Astral no rankea porque tiene una semana de vida, no porque falte material.
3. La página de astrología que está en posición 7,3 se llama "guía Android" y compite por "best astrology apps": gana impresiones y pierde todos los clics por desajuste de título.
4. La guía ES de goetia —la keyword más cara del nicho— solo ofrece el pack de libros, no la app.

## Fases

| # | Acción | Archivos | Verificación |
|---|---|---|---|
| 0 | Medir indexación de las 16 URLs astral (URL Inspection), enlazarlas desde 3 páginas de autoridad, IndexNow, guardar baseline | `docs/analisis-keywords-2026-11-26.md` (nuevo anexo), `scripts/` | 16/16 indexadas o lista de fallos con nombre |
| 1 | Goetia ES: CTA Arcana Goetia $3.99 (primario) + pack $29.99 (secundario); `goetia` al inicio del title | `blog/es-goetia-invocar.html` | `node scripts/seo/verify-money-pages.mjs` → PASS; title ≤62 car. |
| 2 | Astral ES: FAQ + tabla de técnicas + CTA Astral Lab arriba y abajo; enlaces desde `/es/index.html` y las páginas ES del cluster | `blog/es-proyeccion-astral-principiantes.html`, `es/index.html` | mismo script PASS; 1 solo H1; canonical intacto |
| 3 | CTR astrología: una URL por intención. La guía pasa a "Astrology Apps for Android: guía" y `astrology-apps-compared.html` queda como página de comparación con CTA Astral Lab | `blog/astrology-apps-android-guide.html`, `astrology-apps-compared.html` | titles distintos, ≤62 car.; sin canibalización en GSC a 28 días |
| 4 | Cierre: informe GSC a 28 días con posición de "proyección astral", "goetia", "astral projection" y clics UTM a Play | `docs/` | tabla antes/después con números reales |

## No se hace

- 20 artículos nuevos de astral: hay 16, de hace una semana.
- Traducir las 949 páginas del blog.
- Reescribir las 206 keywords de sigilo: 13.200 búsquedas/mes, techo bajo; ya dan 171 clics y sostienen el sitio.
- Comprar enlaces o usar contenido generado en masa.

## Riesgos

- **Los volúmenes son de la cuenta de Colombia.** El sitio publica en inglés global. Si el mercado objetivo es US/UK, estas cifras no sirven y hay que repetir con la geo correcta.
- **#1 no se garantiza.** La SERP ES de "proyección astral" es débil (wikiHow, Wikipedia traducida, Fandom, Studocu), pero Google puede preferir autoridad de marca. Realista: top 10 en 4–8 semanas, top 3 en 3–6 meses.
- **CPC no es ingreso.** Son pujas de anunciantes. El ingreso real es $3.99–$6.99 × conversión, y hoy no hay ni un dato de conversión de app.
- Los 16 artículos de astral comparten plantilla. Si Google los lee como contenido a escala, ninguno sube.

## Criterio de aceptación

- 2 páginas ES con CTA de app y `verify-money-pages.mjs` en PASS.
- 16 URLs de astral indexadas y con al menos 1 enlace interno entrante cada una.
- Informe GSC a 28 días con posición y clics reales, no estimaciones.

## Resultado de la ejecución (30 nov 2026)

| Fase | Estado | Evidencia |
|---|---|---|
| 0 | **hecho** | URL Inspection: 11/16 indexadas; 5 fallos nombrados (2 rastreadas sin indexar, 3 descubiertas sin rastrear). Enlaces nuevos desde `lucid-dreaming.html` (5), `index.html` (1) y la guía de caos (1). IndexNow: 200 OK, 23 URLs. Baseline en `docs/analisis-keywords-2026-11-26.md`. |
| 1 | **hecho** | `verify-money-pages.mjs` PASS. Title de 54 car. CTA Arcana Goetia $3.99 + pack $29.99 con `money-cta` y UTMs. |
| 2 | **hecho** | 2 bloques CTA, tabla de 3 técnicas, 2 FAQ nuevas, 1 solo H1, canonical intacto. `es/index.html` ya enlazaba la guía y las dos páginas ES del cluster ya la enlazaban: no se duplicó. |
| 3 | **hecho** | Guía 48 car. sin "best"; comparativa 52 car. con CTA Astral Lab. Títulos distintos. |
| 4 | pendiente | Medición el 4 ene 2027; el método está escrito en el anexo del análisis. |

### Desviaciones (declaradas)

- **Título de la guía de astrología:** `Astrology Apps for Android: How to Choose (2026)` en lugar del literal "…: guía". La página es inglesa; mezclar idiomas en el `<title>` habría sido peor que la desviación.
- **Solicitar indexación en GSC:** el botón del panel de inspección no fue interactuable desde la sesión del navegador (elemento sin área de clic, dentro de un componente de la UI). No se fingió la acción; los 5 fallos quedan medidos y nombrados, y se empujan por enlaces + IndexNow.
- **`es/index.html` no se tocó:** ya tenía la tarjeta de la guía de astral desde antes. Añadir otra habría sido ruido.
