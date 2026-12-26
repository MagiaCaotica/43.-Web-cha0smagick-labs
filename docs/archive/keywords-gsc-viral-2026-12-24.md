# Keywords, GSC y viralización — lectura al 24-dic-2026

**Conclusión en una línea:** el sitio ya no tiene un problema de visibilidad bruta (23.524 impresiones/28d, +31,4% vs. el mes anterior), sino de **captura**: el CTR cayó a 1,37% y la mitad de la demanda visible es astrología y consultas informativas que Google responde con AI Overviews. La mayor palanca inmediata no es escribir más artículos, sino **rescatar CTR en páginas que ya están en página 1-2** y **convertir las herramientas de mayor impresión en artefactos compartibles**; el social proof real de Google Play (41 reseñas escritas, 56 valoraciones, 4,8★ de media) ya está colocado en las páginas de app y en el home (24-dic).

---

## 0. Fuentes, ventana y límites

| Fuente | Ventana | Captura | Dónde |
|---|---|---|---|
| Search Console (`sc-domain:cha0smagicklabs.com`) | 28d (25-nov–22-dic), 7d vs 7d previos, 90d | Instantánea cerrada 22-dic, guardada 23-dic | `data/seo-snapshot-2026-12-23.json` |
| Google Ads Keyword Planner (3 CSV, cuenta COP) | 1-nov-2025–31-oct-2026 | 26-nov-2026 | `Keyword Stats 2026-11-26 at 08_*.csv` |
| Google Play Console (reseñas, valoraciones) | Histórico completo | 24-dic-2026, sesión del propietario vía BrowserOS neo | `data/play-reviews-2026-12-24.json` |
| Lectura SERP/AI Overviews y GA4 | 23-dic-2026 | 12 consultas; 28d/90d | `docs/seo-geo-aeo-2026-12-23.md`, `data/ga4-ai-referrals-2026-12-23.json` |

**Límites que condicionan la lectura:**

- **GSC no se pudo refrescar en vivo hoy:** el refresh token de `.gsc.cjs` devolvió `invalid_grant` (expirado/revocado). No hay datos del 23-dic; se analiza la instantánea del 23-dic (datos cerrados al 22-dic).
- La instantánea local de GSC guarda **1.000 filas de consultas** (tope de la API para ese corte); no suma los totales. En el informe del 23-dic, la exportación completa de consultas (2.614 filas) explicaba solo 33 de 322 clics (10%) y el 36% de las impresiones. Las consultas raras quedan ocultas por GSC. **Los datos de páginas sí son completos.**
- El Keyword Planner da volúmenes redondeados y mezcla países/idiomas; sus cifras de 5.000 o 50.000 son **techo direccional, no tráfico esperado**. No usar como promesa.
- No hay acceso API a Play Console (token `androidpublisher` revocado); las reseñas se leyeron en la consola con BrowserOS neo. Los datos de esta lectura no incluyen intención de compra ni retención.
- No se ha lanzado ningún cambio SEO nuevo el 24-dic salvo la colocación del social proof; los efectos de las acciones del 23-dic no son medibles aún.

---

## 1. Qué dice GSC hoy

### 1.1 Totales

| Ventana | Clics | Impresiones | CTR | Pos. media |
|---|---:|---:|---:|---:|
| 28d (25-nov–22-dic) | **322** | **23.524** | **1,37%** | 24,5 |
| 28d anteriores | 330 | 17.907 | 1,84% | 21,6 |
| 7d (16–22 dic) | **106** | 6.179 | **1,72%** | **14,5** |
| 7d anteriores | 89 | 6.434 | 1,38% | 22,9 |
| 90d | 1.038 | 54.914 | 1,89% | 21,6 |
| 90d anteriores | 311 | 9.760 | 3,19% | 19,5 |

La recuperación de la **última semana** (CTR +0,34 pp, posición 8,4 puestos mejor, +19 clics) confirma que las acciones del 23-dic van en la dirección correcta, pero el 28d sigue dominado por el deterioro de noviembre. El 90d sí es crecimiento estructural (clics ×3,3, impresiones ×5,6).

### 1.2 Demanda visible por clúster (consultas de la instantánea, 28d)

| Clúster | Consultas | Clics | Impresiones | CTR |
|---|---:|---:|---:|---:|
| Astrología / carta natal / horóscopo | 366 | 5 | 1.617 | **0,31%** |
| Goetia | 35 | 2 | 158 | **1,27%** |
| Sigilo | 45 | 11 | 194 | **5,67%** |
| Tarot | 32 | 1 | 80 | 1,25% |
| Espíritu / ghost / EVP / paranormal | 67 | 1 | 229 | **0,44%** |
| ESP / Zener / psíquico / visión remota | 32 | 2 | 99 | 2,02% |
| Luna / fase lunar | 87 | 0 | 176 | **0,00%** |
| Caos / magick | 37 | 3 | 195 | 1,54% |
| Servitor / egregor | 5 | 1 | 8 | 12,50% |

Lectura: **astrología y luna traen impresiones, no clics**; sigilo y servitor convierten; goetia tiene la mejor mezcla de volumen + posición pero el CTR está roto (1,3%). La consulta que más impresiona es `astrology calculator` (101 impr, 1 clic, pos 67,1) y la que más duele es `best astrology app` (94 impr, 0 clics, pos 55,8).

### 1.3 Consultas a tiro (posición 4–20, ≥10 impresiones, 28d)

| Consulta | Impr. | Clics | CTR | Pos. |
|---|---:|---:|---:|---:|
| `goetic magic` | 78 | 1 | 1,28% | **9,9** |
| `chiron calculator` | 26 | 0 | 0% | 13,2 |
| `liber null` | 23 | 1 | 4,35% | 9,5 |
| `binding sigil` | 23 | 0 | 0% | 15,9 |
| `best sweep rate for spirit box` | 21 | 0 | 0% | **8,0** |
| `evp recorder` | 18 | 0 | 0% | 12,0 |
| `death tarot card reversed card keywords` | 16 | 0 | 0% | 16,9 |
| `best online tools to measure paranormal anomalies` | 15 | 0 | 0% | 13,1 |
| `72 demons of solomon ranking` | 12 | 0 | 0% | 12,6 |
| `ascendant sign calculator` | 12 | 0 | 0% | 18,8 |
| `21 celtic spread each card meaning` | 10 | 0 | 0% | **6,0** |
| `calculate ascendant` | 10 | 0 | 0% | 13,8 |

Estas 12 consultas suman **264 impresiones y 2 clics**. Son el mejor retorno por hora de trabajo: ya están rankeadas, solo falta que el título/meta y el primer bloque respondan exactamente a la búsqueda. `goetic magic` y `best sweep rate for spirit box` son además consultas con AI Overview: cuando la respuesta directa y numérica es correcta, el AI Overview puede citar la página (hoy no la cita).

### 1.4 Páginas que más rinden vs. páginas que se fugan

**Top por clics (28d, páginas completas):**

| Página | Clics | Impr. | CTR | Pos. |
|---|---:|---:|---:|---:|
| `/blog/goetic-magic-beginners-guide` | 22 | 829 | 2,65% | 8,3 |
| `/blog/planetary-magic-squares-sigil-creation` | 22 | 362 | 6,08% | 13,5 |
| `/blog/how-to-charge-sigil-correctly` | 19 | 263 | 7,22% | 5,2 |
| `/tools/sigil-generator` | 17 | 268 | 6,34% | 42,4 |
| `/blog/chaos-magick-beginners-complete-guide` | 12 | 264 | 4,55% | 26,0 |
| `/tools/astrology-sign-calculator` | 8 | **4.607** | **0,17%** | 37,3 |
| `/blog/spirit-box-frequency-settings` | 8 | 404 | 1,98% | 6,6 |
| `/blog/servitor-guide-2026` | 8 | 114 | 7,02% | 10,0 |
| `/blog/the-72-goetia-spirits-complete-ranked-list` | 7 | 386 | 1,81% | 11,3 |
| `/blog/how-to-create-magickal-servitor` | 7 | 230 | 3,04% | 14,1 |
| `/blog/goetia-evocation-basics` | 6 | 111 | 5,41% | 10,6 |

**Páginas con ≥90 impresiones y 0 clics (28d) — 27 en total; las 16 con mejor posición / más tráfico:**

| Página | Impr. | Clics | Pos. |
|---|---:|---:|---:|
| `/blog/sigils-theory-and-technique-how-to-make-a-sigil-guide-4` | 444 | 0 | 16,4 |
| `/astrology-apps-compared` | 225 | 0 | 20,9 |
| `/blog/nasa-jpl-vs-swiss-ephemeris-accuracy` | 223 | 0 | 13,7 |
| `/blog/how-long-sigil-takes-to-work` | 102 | 0 | **6,1** |
| `/blog/72-goetia-demons-complete-list` | 96 | 0 | 12,6 |
| `/blog/astral-projection-safety-what-can-actually-go-wrong` | 96 | 0 | 14,7 |
| `/blog/rune-casting-methods-tips-beginners` | 94 | 0 | **7,5** |
| `/blog/the-78-tarot-cards-complete-reference-list` | 94 | 0 | 19,8 |
| `/blog/goetia-cabinet-classification` | 92 | 0 | **6,5** |
| `/blog/lucid-dreaming-alarm-guide` | 91 | 0 | **8,9** |
| `/blog/evp-vs-spirit-box-comparison-guide` | 87 | 0 | **8,7** |
| `/blog/birth-chart-app-accuracy-comparison` | 79 | 0 | **10,0** |
| `/blog/iching-reading-methods-coins-yarrow-sticks` | 78 | 0 | 44,6 |
| `/blog/astral-projection-for-beginners` | 78 | 0 | 42,3 |
| `/es/tools/iching` | 106 | 0 | 42,6 |
| `/tools/viking-runes` | 90 | 0 | 39,7 |

Una página en **posición 6,1 con 102 impresiones y 0 clics** no es un problema de ranking: es título/meta que no coincide con la intención, o un AI Overview que se lleva el clic. Lo mismo aplica a posición 6,5, 7,5, 8,7 y 8,9.

**Páginas que no deben tocarse sin hipótesis:** las de top por clics (goetic guide, planetary squares, charge sigil, servitor, evocation basics) funcionan; el cambio de título de la guía de caos del 19-nov es la lección de que un cambio de title en una ganadora puede costar 10-46 clics al mes.

### 1.5 Móviles de la última semana (7d vs 7d previos)

Suben: `birth chart calculator` (+26 impr, 1 clic, pos 30,3), `chiron calculator` (+22, pos 14,1), `natal chart reader` (+16, pos **7,6**), `natal chart calculator` (+12, pos 40,8), `goetic` (+9, pos 42,8), `best ghost app` (+10, pos 21,4), `21 celtic spread each card meaning` (+6, pos 6,0), `evp recorder` (+5, pos 9,6), `liber null` (+9, pos 5,4), `cusp astrology calculator` (+6, pos 21,1).

Caen (ruido de semana, no accidentes): `sigil` (24→1 impr), `astrology app` (17→0), `free astrology app` (16→0), `chaos magic` (19→4), `sun moon rising sign calculator free` (17→2), `unbinding sigil` (18→4). No hay cambio de título/canonical en esas páginas el 22-dic; no tratar como caída estructural.

---

## 2. Palabras de búsqueda: mapa de demanda (Keyword Planner, 26-nov)

**1.579 keywords únicas**; suma 2.379.900 búsquedas medias/mes; mediana 50/mes.

| Volumen medio/mes | Keywords |
|---|---:|
| ≥10.000 | 20 |
| 1.000–9.999 | 66 |
| 100–999 | 172 |
| 10–99 | 1.278 |
| ≤10 | 43 |

### 2.1 Qué demanda el mercado (y qué no debemos perseguir de frente)

- **Cola alta (50k–500k):** `birth star chart calculator` (500k), `star chart birth chart` (500k); `goetia` y `ars goetia` (50k), `astral projection` (50k), `astral dreaming` (50k), `natal star chart` (50k), `co star natal chart` (50k), `free birth star chart` (50k), `psychic projection` (50k), `astral travel` (5k), `astral plane` (5k), `astral projection meaning/definition` (5k). Son términos de **definición/calculadora web**, con SERPs de autoridades (Wikipedia, Astro-Seek, Co-Star) y AI Overview. No son objetivos directos para una app de pago; sirven como vocabulario de apoyo en FAQ y comparativas.
- **Núcleo de intención de producto (1k–5k):**
  - `chaos magick` 5.000; `magic of chaos` 5.000; `chaos magic` 5.000.
  - `sigil magick` 5.000; `sigil maker` 5.000; `how to make a sigil` 5.000; `how do i make a sigil` 5.000; `how to create a sigil` 500.
  - `servitor` 5.000; `40k servitor` 5.000; `servitor warhammer` 5.000; `servitor 40k` 5.000 (la mayor parte es Warhammer 40k: **no perseguir**).
  - `72 demon of solomon` 5.000; `goetia demon` 5.000; `ars goetia demon` 5.000; `ars goetia` 50.000; `ars of goetia` 50.000.
  - `lucid dreaming app` 5.000; `moon phase app` 5.000; `moon cycle app` 5.000; `lunar phase app` 5.000; `phases of moon app` 5.000; `moon phase widget iphone` 5.000.
  - `astral projection how to` 5.000; `astral travel how to` 5.000; `astral projection guided meditation` 5.000.
  - `star chart astrology` 5.000; `star chart reading` 5.000; `full star chart` 5.000; `moon phase widget` 5.000; `moon cycle widget` 5.000.

### 2.2 Intención "app" (la más cercana a la venta)

| Keyword | Vol. medio/mes | Competencia | Comentario |
|---|---:|---|---|
| `lucid dreaming app` | 5.000 | Baja | aparece en CSV con -90% trimestral: comprobar tendencia |
| `moon phase app` | 5.000 | Baja | +900% trimestral; empuja a `/apps/lunar-phase-calculator` |
| `moon cycle app` | 5.000 | Baja | ídem |
| `lunar phase app` | 5.000 | Baja | ídem |
| `phases of moon app` | 5.000 | Baja | ídem |
| `best moon phase app` | 500 | Baja | listicle/comparativa |
| `moon tracker app` | 500 | Baja | ídem |
| `birth chart app` | 500 | Baja | empuja Natal Chart |
| `natal chart app` | 500 | Baja | ídem |
| `best birth chart app` | 500 | Baja | ídem |
| `astrology birth chart app` | 500 | Baja | ídem |
| `sigil generator app` | 50 | Desconocida | volumen bajo; el embudo real es `sigil maker` (5k) → herramienta → app |
| `sigil maker app` | 50 | Baja | ídem |

**Cruce con GSC:** las consultas de app apenas aparecen en la instantánea (`esp trainer app` 3 impr, `esp training app` 3, `zener card test online` 1 clic, `best ghost app` 18 impr, `best astrology app` 94 impr, `app lunar calendar` …). Es decir, **el Keyword Planner ve demanda de app que GSC no está capturando**: las páginas de app y las comparativas no rankean para "… app" o están fuera del top 50. Ahí hay una oportunidad de reescritura de títulos/meta/FAQ en páginas existentes (`apps/lunar-phase-calculator.html`, `apps/astral-lab.html`, `apps/dream-machine.html`, `apps/psi-gym.html`, `apps/chaos-sigil-generator.html`), no de crear URLs nuevas.

### 2.3 Brecha entre Keyword Planner y GSC

De 1.579 keywords, **1.242 con volumen ≥50 no tienen ninguna consulta equivalente en las 1.000 filas visibles de GSC** (28d). La mayor parte son términos de 50k–500k de astrología/astral/proyección, más `sigil magick`, `how to make a sigil`, `72 demon of solomon`, `servitor` (40k), `moon phase app`, `astral projection how to`, etc. Dos interpretaciones:

1. **Hueco real de contenido/optimización** en app-intent y en "how to" de sigilo/astro: el sitio tiene páginas, pero no están en el top visible para esas variantes.
2. **Sesgo de muestreo de GSC**: las consultas raras no se muestran; la ausencia en 1.000 filas no prueba ausencia de impresiones. Por eso la prioridad son las consultas que **sí** aparecen en pos. 4–20 (sección 1.3) y las páginas con impresiones 0 clics (1.4), no las 1.242 ausentes.

---

## 3. Auditoría SEO / GEO / AEO

### 3.1 Lo que ya está bien

- `llms.txt` y `llms-full.txt` existen, están enlazados desde 11+ páginas y en sitemap; robots permite GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended.
- 91,4% de páginas con JSON-LD (FAQPage, HowTo, Article, BreadcrumbList, Organization, VideoObject); 1.000+ FAQPage.
- Marca consolidada: `Cha0smagick Labs` es #1 con sitelinks; el dominio ya aparece en página 1 para 4 de 11 consultas no-marca según la muestra SERP del 23-dic.
- El sitio tiene un sistema de share card en herramientas `/tools/*` (barra + PNG 1080×1080 con código de referido).

### 3.2 Lo que fuga captura

1. **CTR de páginas en pos. 6–10 con 0 clics** (sección 1.4). Causas probables: title/meta no coinciden con la intención; el resultado aparece como fragmento destacado/AI Overview; o la página rankea por una consulta lateral y el título no lo refleja. Diagnóstico obligatorio por página: consulta real en GSC → comparar con `<title>`, meta description y H1; reescribir con la promesa exacta y medir 14 días.
2. **Astrología y luna: impresiones sin clics.** La calculadora de signo (`/tools/astrology-sign-calculator`) tiene 4.607 impresiones en 28d con CTR 0,17% y posición 37,3; en 7d la posición mejora a ~15 pero el CTR sigue cerca de 0. La página nueva `/tools/full-birth-chart` está en posición 26,8 con 206 impr/2 clics. El problema no es solo ranking: es que la SERP de "astrology calculator" está copada por AI Overview + Cafe Astrology/Astro-Seek. Para ganar clic hay que **ganar la cita en el AI Overview** (respuesta numérica + definición + fecha) o capturar long-tail de calculadora con intención precisa (`chiron calculator`, `ascendant sign calculator`, `big three calculator`, `cusp astrology calculator`), donde ya hay posiciones 13–33 sin clics.
3. **AEO desalineado en spirit box:** `best sweep rate for spirit box` pos 8,0 con 0 clics; el AI Overview responde 100–150 ms. La página ya se corrigió el 23-dic a 100–150 ms; hay que esperar la recrawleada y medir CTR. Igual con `goetic magic` (pos 9,9, 1 clic): la respuesta debe abrir con una definición corta y citable, no con introducción de marca.
4. **La AI no cita al dominio (0/11 consultas de la muestra del 23-dic).** Para GEO no basta el schema: hay que dar **unidades de respuesta autocontenidas** (tabla comparativa con 3–5 alternativas nombradas, cifra, fecha, fuente) y ser la fuente de la cifra. Las páginas que ya están en top 10 (`goetic`, `spirit-box`, `planetary squares`, `how-to-charge-sigil`) son las candidatas; no crear URLs nuevas.
5. **Bing/otros buscadores pesan más que la IA:** ~69 sesiones/28d de Bing+DDG+Ecosia frente a 6 de AI Assistant (GA4, 28d). Bing Webmaster ya está verificado y el sitemap enviado el 23-dic; hay que revisar Search Performance y AI Performance a 48 h y mantener IndexNow en cada despliegue.
6. **ES sin captura:** 50 URLs ES en sitemap; `/es/tools/iching` 106 impresiones y 0 clics en pos. 42,6; España como país trae 12 clics/378 impr. Antes de traducir más: intención, título y enlazado interno en las que ya tienen impresiones.

### 3.3 Qué mirar para IA/GEO en cada página

- Primer párrafo = respuesta directa (40–70 palabras) con la cifra o definición; sin rodeos.
- Una tabla o lista de 3–5 filas con alternativas nombradas (Co-Star, The Pattern, Cafe Astrology, Astro-Seek; o apps de tarot/runas).
- Fecha visible `dateModified` y autor; `llms.txt` referencia la página; enlaces internos desde el hub del clúster.
- Consistencia de datos de catálogo (12 apps, 70 herramientas, 9 libros EN, 10 ES): cualquier número contradictorio resta autoridad ante un motor generativo.
- No añadir `aggregateRating`/`review` schema propio sin política clara; las reseñas ya se muestran con enlace a Google Play (fuente verificable), que es lo que exige la ley de protección al consumidor y las políticas de Google.

---

## 4. Oportunidades de viralización

**Realidad:** no hay "viralidad" sin un artefacto que la gente quiera compartir. El sitio ya tiene la base (barra de compartir + tarjeta PNG con ref en `/tools/*`). Las oportunidades están en conectarla a lo que ya recibe impresiones y a las reseñas nuevas.

| Oportunidad | Evidencia | Acción concreta | Métrica |
|---|---|---|---|
| **Tarjeta de resultado en las herramientas de más impresión** | `/tools/astrology-sign-calculator` 4.607 impr; `/tools/spell-builder` 325; `/tools/sigil-generator` 268; `/tools/viking-runes` 90; `/tools/iching-changing-lines` 88 | El `cm-share-bar` se inyecta en `/tools/<slug>.html`, pero el CTA queda al final del host. Moverlo justo bajo el resultado y hacer que el texto de la tarjeta incluya el resultado (signo, sigilo, hexagrama) | evento `share_artifact` / sesiones con `utm_source=tool` |
| **Ampliar el share artifact a herramientas raíz** | Rankings altos en páginas raíz: `/celtic-cross.html` 187 impr/2 clics pos 7,5; `/birth-chart-app.html`, `/sigil-maker.html`, `/goetic-sigil.html`, `/i-ching-app.html` | `viralToolSlug()` solo reconoce `/tools/...`; extender la condición a estas páginas o enlazarlas a su versión `/tools/` con el share ya activo | shares y referidos desde raíz |
| **Reseñas de Google Play como contenido social** | 41 reseñas escritas, 9 apps con reseñas; Alistair (practicante), Macarena, Gonzalo, Laura; 4,5–5,0★ | Convertir 6-8 citas en tarjetas cuadradas 1080×1080 (regla Instagram: cuadrado desde el inicio) con estrellas, app y enlace; publicar en Pinterest/Instagram/Telegram; fijar la de Alistair en la home y en la ficha de Sigil Maker (ya está) | guardados/compartidos; clics a Play con utm_campaign=review_card |
| **Bucle diario estacional** | Luna/fase lunar: 87 consultas visibles, 176 impr, 0 clics; astrología 366 consultas; eventos recurrentes (luna llena, retrógrados, Wheel of Year) | “Carta del día / fase de hoy / runa del día” con imagen compartible y enlace de vuelta; una página de evento por efeméride ya existente, no una nueva cada día | tráfico directo/recurrente, suscripciones al lead magnet |
| **Prueba social cerca del CTA de compra** | Hoy 10 apps con rating; 9 con reseñas; el home y las 9 fichas ya llevan bloque verificado | Añadir en las fichas sin reseñas (I Ching, Lucid Dream) una invitación honesta a ser el primero en valorar; no inventar citas | tasa de clic a Play (evento `purchase_click`) y conversión de instalación (pendiente de atribución) |
| **Comunidad como canal de amplificación** | 1.998 en canal, 717 en coven; Telegram activo | Publicar 1 reseña + 1 resultado de herramienta por semana; pedir a los lectores que respondan con su resultado; usar el mismo PNG del share como plantilla | clics desde Telegram (utm_source) |

**Lo que no es viralización:** publicar más artículos generados en masa, comprar reseñas, inventar testimonios o abrir cuentas nuevas sin comunidad. El activo escaso hoy es la confianza verificable (Google Play), no el número de URLs.

---

## 5. Cómo escalar los términos principales

### 5.1 Prioridad por clúster

| Prioridad | Clúster | Por qué | Términos que empujar | Página(s) que ya existen |
|---|---|---|---|---|
| **P0** | Goetia | 22 clics/829 impr en la guía; `goetic magic` pos 9,9; 4,8★ y 4 reseñas | `goetic magic`, `72 demons of solomon ranking`, `ars goetia rituals`, `72 demons of goetia list`, `goetia demon` | `/blog/goetic-magic-beginners-guide`, `/blog/the-72-goetia-spirits-complete-ranked-list`, `/blog/ars-goetia...`, `/blog/goetia-evocation-basics`, `/apps/arcana-goetia` |
| **P0** | Sigilo | Mejor CTR del sitio (5,67%); flagship 5,0★/24 ratings/15 reseñas; `sigil maker` 5k | `sigil generator`, `sigil maker`, `binding sigil`, `chaos magick sigils`, `how to charge a sigil`, `sigil magick`, `how to make a sigil` | `/tools/sigil-generator`, `/blog/how-to-charge-sigil-correctly`, `/blog/planetary-magic-squares-sigil-creation`, `/apps/chaos-sigil-generator` |
| **P1** | Spirit box / paranormal | Posiciones 6–13 sin clics; AI Overview activo; `evp recorder` 12,0; `best ghost app` 18 impr | `best sweep rate for spirit box`, `evp recorder`, `best online tools to measure paranormal anomalies`, `best ghost app` | `/blog/spirit-box-frequency-settings`, `/blog/evp-recording-complete-guide`, `/blog/ghost-hunting-apps-comparison-android`, `/apps/noctem-tools` |
| **P1** | Astrología / carta natal | 25% de impresiones, CTR 0,31%; `chiron calculator` 13,2; `natal chart reader` 7,6 en 7d; `birth chart calculator` sube | `chiron calculator`, `ascendant sign calculator`, `big three calculator`, `cusp astrology calculator`, `natal chart reader`, `best astrology app`, `apps like co star/the pattern` | `/tools/astrology-sign-calculator`, `/tools/full-birth-chart`, `/astrology-apps-compared`, `/blog/astrology-apps-android-guide`, `/apps/astral-lab` |
| **P1** | Luna / fase lunar | App-intent de 5k/mes; 4 reseñas; pos. 6,5 en `how-long-sigil` no aplica; luna 0 clics | `moon phase app`, `moon cycle app`, `lunar phase app`, `moon phase widget`, `best moon phase app` | `/apps/lunar-phase-calculator`, `/blog/moon-phases-spell-timing-guide`, `/blog/lunar-phase-magic-guide` |
| **P2** | Tarot / runas / I Ching / ESP / sueño | Volumen menor pero búsquedas de app y posiciones top; 4,5★ Rider, 5,0★ ESP | `best tarot app android`, `rider waite tarot app`, `esp trainer app`, `zener card test online`, `viking rune oracle app`, `i ching gratis` | `/apps/unofficial-rider-waite-tarot`, `/apps/psi-gym`, `/apps/norse-rune-oracle`, `/apps/iching-oracle`, `/es/tools/iching` |

### 5.2 Plan 30/60/90 días

**Semana 1 (P0, sin contenido nuevo):**

1. **Rescate de CTR en 10 páginas** (sección 1.4): para cada una, identificar la consulta principal en GSC, reescribir `<title>` y meta description con la promesa exacta, y asegurar que el H1 y el primer párrafo responden a esa consulta. No cambiar las 4 páginas ganadoras. Medir CTR y clics a 14 días; una sola variable por página.
2. **Responder las 12 consultas a tiro** (sección 1.3) dentro de las páginas ya posicionadas: bloque inicial de 40–70 palabras, tabla si aplica, FAQ y enlaces internos desde el hub del clúster. Empezar por `goetic magic` (78 impr), `best sweep rate for spirit box` (21, pos 8), `evp recorder` (18), `chiron calculator` (26), `21 celtic spread each card meaning` (10, pos 6).
3. **Embudo de herramienta → app:** en las calculadoras de astrología/luna/año, añadir CTA de app contextual + bloque de 3 reseñas verificadas (ya existe en las fichas). Medir `purchase_click`.
4. **Verificación Bing** a 48 h y enviar cambios con IndexNow (ya hay script en el repo).

**Semanas 2–4 (P1):**

5. **Reescritura de intención "app" en las 5 fichas clave** (`lunar-phase`, `astral-lab`, `dream-machine`, `psi-gym`, `chaos-sigil`): title/description/FAQ con `… app`, `Android`, `offline`, `one-time` y el rating real; sin cambiar la URL ni el H1 de las que ya rankean. Comparar con los términos de 500–5.000/mes de la sección 2.2.
6. **Consolidar astrología:** mantener `astrology-apps-compared` y la guía como un solo embudo (sin canibalizar), decidir canonical/noindex solo cuando la guía esté en top 20; mientras, enlazar la calculadora y la guía desde la home y desde la ficha de Natal Chart.
7. **Ampliar share artifact** a páginas raíz de herramientas y mejorar el texto de la tarjeta PNG; lanzar 2 piezas semanales de reseñas (cuadrado 1080×1080, nunca recortado de vertical) en Pinterest/Instagram/Telegram.
8. **Medir AI Overviews:** repetir la muestra de 12 consultas (script/informe del 23-dic) y contar citas; objetivo realista: 1–2 citas nuevas en 30 días, no “viralidad”.

**Días 45–90 (P2):**

9. **Autoridad temática, no cantidad:** refrescar las 12 páginas ganadoras (fecha, datos, enlaces internos, CTA), retirar/consolidar thin content y resolver las 85 description / 32 canonical / 48 H1 pendientes en páginas con impresiones.
10. **Internacionalización:** cuando `/es/tools/iching` y las 5 URLs ES con impresiones suban de CTR/posición, traducir el siguiente lote; no antes.
11. **Experimentos de conversión:** posición del bloque de reseñas (arriba de CTA vs. antes del footer — ya hay variantes en home y fichas), tarjeta de share con/sin resultado, y precio/garantía (fuera de esta auditoría).
12. **Bing/DDG como canal propio:** optimizar títulos para Bing, revisar Search Performance y AI Performance, y medir sesiones no-Google en GA4 (hoy ~69/28d, más que la IA).

### 5.3 KPIs de la siguiente lectura (objetivo 23-ene-2027)

| KPI | Base 22-dic | Objetivo 60d |
|---|---:|---:|
| Clics 28d | 322 | ≥450 |
| CTR 28d | 1,37% | ≥1,9% |
| Clics clúster goetia/sigilo | 22+... (top 5 páginas) | mantener y +20% |
| Consultas pos 4–20 con CTR 0% | 10 de 12 | reducir a ≤5 |
| Páginas ≥90 impr con 0 clics | 27 | reducir a ≤14 |
| Citas en AI Overview (muestra 12) | 0 | ≥1–2 |
| Reseñas escritas Google Play | 41 (9 apps) | ≥50 y ≥10 apps con reseña |
| Sesiones Bing/DDG/Ecosia 28d | ~69 | ≥100 |
| `share_artifact` / sesiones referidas por share | sin dato actual | línea base + seguimiento |

**Próximo paso concreto:** ejecutar la semana 1 (rescate de CTR + 12 consultas a tiro + CTA app→Play en calculadoras) y repetir esta lectura el 23-ene-2027 con GSC renovado (el token actual está revocado; hay que reautorizar `.gsc.cjs`).
