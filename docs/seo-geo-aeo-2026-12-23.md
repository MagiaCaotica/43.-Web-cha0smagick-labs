# SEO, GEO y AEO — lectura real al 23-dic-2026

**Conclusión en una línea:** el sitio recibe más impresiones que nunca, pero no las convierte en clics ni en citas de IA. En los últimos 28 días las impresiones suben **+31,4%** y los clics bajan **-2,4%**; el 25% de las impresiones es astrología en página 3-5 que solo aporta el 3,7% de los clics. Google muestra AI Overview en las consultas importantes y **el dominio no aparece citado en ninguna**. La última semana sí mejora (106 clics y posición 14,5 frente a 89 y 22,9), impulsada por sigilo planetario, carga de sigilos, servitores y evocación goética.

---

## 0. Fuentes, fecha de corte y límites

| Fuente | Ventana | Fecha de captura | Evidencia |
|---|---|---|---|
| Search Console (service account `projects/playstore.json`) | Datos cerrados al **2026-12-22** | 2026-12-23 ~19:00 local | `data/seo-snapshot-2026-12-23.json` |
| GA4 Data API (propiedad `GA4_PROPERTY_ID`) | 28d (25-nov–22-dic) y 90d (24-sep–22-dic) | 2026-12-23 | `data/ga4-ai-referrals-2026-12-23.json` |
| Auditoría HTTP/HTML en vivo y repo | 1.285 HTML, sitemap, robots, llms | 2026-12-23 | este informe |
| SERP Google en-US, sesión con cuenta del propietario | 12 consultas, 20 resultados | 2026-12-23 ~20:00 local | `data/serp-ai-visibility-2026-12-23.json` |
| GA4 eventos/embudo | 28d | 2026-12-23 | `python scripts/cro-weekly.py 28` |

**Límites que condicionan la lectura:**

- GSC oculta consultas raras: la dimensión `query` devolvió 2.614 filas que solo explican **33 de 322 clics (10%)** y 8.546 de 23.524 impresiones (36%). El análisis de consultas es direccional; el de páginas es completo.
- GSC no expone impresiones ni citas de AI Overviews.
- **Bing SERP no se pudo verificar hoy**: la sesión real de Bing devolvió solo cabecera y filtros sin resultados orgánicos; el RSS de Bing devolvió resultados no relacionados. No hay API de Bing Webmaster configurada.
- **Perplexity no se pudo verificar**: muro de autenticación ("Sign up and repeat your request").
- No se modificó ninguna página ni dato del sitio en esta labor.

---

## 1. Buscadores: qué dice Google hoy

### 1.1 Totales por ventana

| Ventana | Clics | Impresiones | CTR | Pos. media |
|---|---:|---:|---:|---:|
| Últimos 7d (16–22 dic) | **106** | 6.179 | 1,72% | **14,5** |
| 7d anteriores (9–15 dic) | 89 | 6.434 | 1,38% | 22,9 |
| **Últimos 28d (25-nov–22-dic)** | **322** | **23.524** | **1,37%** | **24,5** |
| 28d anteriores (28-oct–24-nov) | 330 | 17.907 | 1,84% | 21,6 |
| 90d (24-sep–22-dic) | 1.038 | 54.914 | 1,89% | 21,6 |
| 90d anteriores (26-jun–23-sep) | 311 | 9.760 | 3,19% | 19,5 |
| Diciembre 1–22 | 273 | 19.231 | 1,42% | 22,6 |
| Noviembre 1–22 | 259 | 14.305 | 1,81% | 21,5 |
| Año 2026 completo | 1.377 | 65.356 | 2,11% | 21,2 |

Lectura:

- **Crecimiento estructural:** 90d vs. 90d anteriores: clics ×3,3 e impresiones ×5,6. El sitio no está estancado.
- **Deterioro del último mes:** +31,4% de impresiones, -2,4% de clics, CTR de 1,84% a 1,37% y posición media 2,9 puestos peor.
- **La última semana rompe la tendencia:** +19 clics (+21,3%), CTR +0,34 pp y posición 8,4 puestos mejor. El 28d mezcla semanas malas (finales de noviembre) con la recuperación de diciembre.

### 1.2 Tendencia semanal (lunes–domingo)

| Semana | Clics | Impresiones | CTR |
|---|---:|---:|---:|
| 19-oct | 150 | 6.499 | 2,31% |
| 26-oct | 118 | 4.929 | 2,39% |
| 2-nov | 99 | 3.986 | 2,48% |
| 9-nov | 83 | 3.884 | 2,14% |
| 16-nov | 59 | 5.908 | 1,00% |
| 23-nov | 54 | 4.706 | 1,15% |
| 30-nov | 72 | 5.759 | 1,25% |
| 7-dic | 67 | 5.959 | 1,12% |
| **14-dic** | **122** | 6.168 | **1,98%** |
| 21-dic (2 días) | 22 | 2.061 | 1,07% |

El techo de clics fue octubre (150/semana). Noviembre perdió la mitad. La semana del 14-dic es la mejor desde la del 26-oct.

### 1.3 Quién sube y quién cae (28d vs. 28d anteriores)

| Página | Clics ahora | Clics antes | Δ clics | Impresiones ahora | Pos. ahora |
|---|---:|---:|---:|---:|---:|
| `blog/planetary-magic-squares-sigil-creation` | 22 | 4 | **+18** | 362 | 13,5 |
| `blog/how-to-charge-sigil-correctly` | 19 | 8 | **+11** | 263 | 5,2 |
| `blog/servitor-guide-2026` | 8 | 0 | **+8** | 114 | 10,0 |
| `blog/goetia-evocation-basics` | 6 | 0 | **+6** | 111 | 10,6 |
| `blog/the-72-goetia-spirits-complete-ranked-list` | 7 | 7 | 0 | 386 | 11,3 |
| `blog/chaos-magick-beginners-complete-guide` | 12 | 58 | **-46** | 264 (era 1.142) | 26,0 (era 9,0) |
| `blog/ghost-hunting-apps-comparison-android` | 2 | 16 | **-14** | 326 | 19,9 |
| `blog/goetic-magic-beginners-guide` | 22 | 32 | **-10** | 829 | 8,3 |
| `tools/digital-pendulum` | 2 | 11 | **-9** | 77 | — |
| `/tools/` | 3 | 10 | **-7** | 145 | 23,1 |
| `/` (home) | 5 | 11 | **-6** | 45 | — |
| `blog/iching-changing-lines-guide` | 1 | 6 | **-5** | 101 | — |

### 1.4 El hallazgo que explica el mes: astrología infla impresiones y hunde CTR

| Página | Clics 28d | Impresiones 28d | CTR | Pos. 28d | Pos. 7d |
|---|---:|---:|---:|---:|---:|
| `tools/astrology-sign-calculator` | 8 | **4.607** | 0,17% | 37,3 | **15,0** |
| `blog/astrology-apps-android-guide` | 2 | 862 | 0,23% | 59,0 | 50,5 |
| `tools/full-birth-chart` (nueva, 20-dic) | 2 | 206 | 0,97% | 26,8 | 26,8 |
| `astrology-apps-compared` (noindex) | 0 | 225 | 0% | 20,9 | **12,6** |
| **Familia astrología** | **12** | **5.900** | **0,20%** | — | — |

La familia astrología es el **25,1% de las impresiones** del sitio y solo el **3,7% de los clics**. La calculadora de signo pasó de 1.665 a 4.607 impresiones, pero en posiciones 30-37; en la última semana ya promedia **posición 15,0 con 709 impresiones y 1 clic**. Está a las puertas de página 1 y es la mayor oportunidad de tráfico del sitio, pero hoy es la responsable principal de que la posición media global empeore y el CTR caiga.

### 1.5 Diagnóstico por cluster

**Chaos magick — la caída no es del algoritmo, coincide con un cambio de título.** La guía cayó de 14 clics/343 impr (semana del 9-nov, pos 8,9) a 5 clics/75 impr (semana del 16-nov, pos 15,5) y sigue en 2 clics/54 impr (semana del 14-dic, pos 26,1). El **19-nov** (commit `395cf2ac`) se cambió el `<title>` de `Chaos Magick for Beginners: Complete Guide (2026)` a `Chaos Magick for Beginners: The Free Complete Guide`; el **15-dic** (`ae8b8681`) pasó a `Chaos Magic for Beginners: Complete Guide (2026)`. No hay otros cambios de title/H1 en la ventana. La correlación temporal es fuerte; no prueba causalidad, pero la acción obvia es restaurar el título original y medir 14 días.

**Goetia — sigue siendo el activo más sólido.** `goetic-magic-beginners-guide` mantiene 22 clics y 829 impresiones en posición 8,3 (bajó de 32 clics/pos 6,6). `the-72-goetia-spirits-complete-ranked-list` está en 7 clics/386 impr, pos 11,3; en 7d sube a 5 clics/91 impr y pos 9,5. El hub de 72 espíritus está indexado y es la URL correcta; la copia en raíz (`/the-72-goetia-spirits-complete-ranked-list.html`) no existe en disco y Google no la reconoce (inerte).

**Sigilo — los ganadores y el generador.** `planetary-magic-squares-sigil-creation` (22 clics, +18) y `how-to-charge-sigil-correctly` (19 clics, CTR 7,2%, pos 5,2) crecen sin contenido nuevo. El generador (`tools/sigil-generator`) hace 17 clics/268 impr con posición 42,4 en 28d, pero en 7d está en **posición 15,2 con CTR 15,4%** sobre 39 impresiones: señal buena con muestra pequeña. En la SERP de `sigil generator` no aparece en el top leído y el onebox de GSC da 13 clics/90d y posición 14,7 (+160% clics): está empujando, aún lejos del top 5.

**Spirit box — ranking alto, CTR roto por AI Overview.** `spirit-box-frequency-settings`: 8 clics, 404 impresiones, CTR 1,98%, posición 6,6. En la SERP real de hoy hay AI Overview que responde **100–150 ms (rango 50–350 ms)**; nuestra página se titula **"200 ms Slices"** y no está citada. La hipótesis del informe de 26-nov se confirma: el AI Overview se lleva el clic. Además, nuestra recomendación numérica no coincide con el consenso que la IA está citando.

**Español — superficie sin tracción.** 50 URLs ES en sitemap producen **147 impresiones y 2 clics** en 28d (pos 36,2). `/es/tools/iching` acumula 106 impresiones y 0 clics en posición 42,6. España como país (incluyendo páginas EN) sí trae 12 clics/378 impresiones (CTR 3,2%, pos 27,6). El contenido ES todavía no rankea; no conviene ampliarlo hasta arreglar indexación/hreflang e intención.

### 1.6 Canibalización e indexación

- **Canibalización muy reducida:** de 191 consultas con más de una URL (informe 26-nov) a **66 consultas con >1 URL** en el top 1.000 de query-page y solo **3 con ≥50 impresiones**: `astrology calculator`, `best astrology app`, `birth chart calculator`.
- **Riesgo en astrología:** `astrology-apps-compared` está `noindex, follow` con canonical a `blog/astrology-apps-android-guide` desde el 17-dic, pero **la página noindex sigue rankeando mejor** (7d: 73 impr, pos 12,6) que la canónica (7d: 82 impr, pos 50,5). Si Google la expulsa antes de que la guía suba, se pierde la única URL que hoy está en página 2 para "best astrology app".
- **Indexación:** 15 URLs inspeccionadas; 13 `PASS / Enviada e indexada` (home, guías, generador, best-occult, spirit box, péndulo, ES, llms.txt, nueva full-birth-chart). `the-72-goetia...` en raíz no existe; `ghost-hunting-apps-android-2026` tampoco existe en disco y Google no la conoce. No hay error de indexación en las páginas vivas clave.
- **Datos estructurados:** 1.175 de 1.285 HTML tienen JSON-LD; 1.005 FAQPage, 312 HowTo, 930 BreadcrumbList, 665 Article, 349 VideoObject, 1.038 Organization. Base excelente.
- **Higiene:** 85 páginas sin meta description, 32 sin canonical, 48 sin H1, 3 con más de un H1, 28 títulos duplicados que afectan a 73 páginas.

---

## 2. GEO y AEO: visibilidad real en motores generativos

### 2.1 Muestra SERP Google (23-dic, en-US, 12 consultas)

| Consulta | AI Overview | ¿Nos cita? | Posición orgánica observada |
|---|---|---|---|
| best occult apps android | Sí (generativa) | **No** (cita Thelema 93, Reddit, Spells8) | Página 1, ~#5-6 |
| sigil generator | Ficha videojuego | No | Fuera del top leído (GSC 90d: pos 14,7) |
| goetic magic | Sí (generativa) | **No** (Wikipedia) | Página 1 (GSC 90d: pos 8,4) |
| astrology calculator | Sí (generativa) | **No** (Cafe Astrology, Astro-Seek) | Pos 15 en 7d / 37 en 28d |
| best astrology app | Sí (generativa) | **No** (TimePassages, CHANI, AstroSage) | No visible; noindex pos 12,6 / guía 50,5 |
| chaos magick | Sí (generativa) | **No** (Wikipedia, Reddit, Quora) | Pos 26 (era 9) |
| spirit box sweep rate | Sí (generativa) | **No** (responde 100–150 ms) | Página 1, ~#4-5 |
| planetary magic squares sigils | Sí (generativa) | **No** (learnreligions, Substack, Scribd, YouTube) | Pos 5,5 en 7d |
| sigil maker | Ficha videojuego | No | Fuera del top leído (GSC 90d: 11 clics) |
| 72 goetia spirits | Sí (generativa) | **No** (Wikipedia, fandom, YouTube) | Fuera del top leído |
| best ghost hunting app | Sí (generativa) | **No** (Ghost Hunting Tools, Ghost Finder, Reddit) | Fuera del top leído |
| Cha0smagick Labs (marca) | No | — | **#1** con sitelinks + Instagram |

**Resumen GEO:** en las 11 consultas no-marca hay AI Overview o ficha de entidad; en 9 son respuestas generativas. **Citas al dominio: 0/11.** Presencia orgánica en página 1 confirmada hoy: 4 de 11 (best occult apps, goetic magic, spirit box, planetary squares; chaos magick cayó). La marca sí está consolidada como entidad en Google (#1 con sitelinks), pero no se traduce en citas de IA.

### 2.2 Superficie técnica GEO/AEO (verificada en vivo hoy)

| Elemento | Estado | Observación |
|---|---|---|
| `robots.txt` | Permite todos los bots de IA listados | GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, CCBot, Applebot-Extended |
| Acceso de bots a `/llms.txt` | **200** para GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Googlebot | Sin bloqueo de CDN/servidor |
| `/llms.txt` | 200, 142 KB, 1.064 enlaces | Indexado en GSC (URL Inspection PASS, crawl 21-dic) |
| `/llms-full.txt` | 200, 295 KB | — |
| Enlaces desde HTML a `llms.txt` | **0 páginas** | No hay `<link rel="alternate">` ni enlace de footer |
| Sitemap | 1.113 URLs, todas con `lastmod` de diciembre; 50 ES | `/llms.txt` no está en sitemap |
| Schema | 91,4% de páginas con JSON-LD | FAQPage, HowTo, Article, Breadcrumb, Organization, VideoObject |
| Consistencia de catálogo | **Inconsistente** | Home meta: "10 books"; OG/Twitter: "7 chaos magick books"; cuerpo: "Ten PDF books"; `llms.txt`: "9 books EN / 10 ES"; `llms.txt` cabecera "71 tools" vs sección "70" (reales: 70 tools, 9 libros EN) |
| Cabeceras de seguridad | Sin CSP/HSTS (`Server: GitHub.com`) | No es SEO, sigue abierto de la auditoría anterior |

### 2.3 Tráfico real de IA y buscadores no-Google (GA4)

| Canal / fuente | 28d (25-nov–22-dic) | 90d |
|---|---:|---:|
| **AI Assistant (canal GA4)** | **6 sesiones** | **17 sesiones** |
| `chatgpt.com` (fuente) | 9 sesiones | 24 sesiones |
| `perplexity` | 1 | 3 |
| `copilot.com` | 0 | 1 |
| Bing (`bing` + `cn.bing` + `yahoo` + `yandex`) | 33 | 172 |
| DuckDuckGo | 24 | 85 |
| Ecosia | 12 | 11 |
| Brave | 0 | 4 |
| Organic Search total | 151 sesiones | 660 sesiones |
| Sesiones totales | 422 | 1.639 |

Lectura:

- La IA ya trae tráfico medible, pero es marginal: **6 sesiones en 28d = 4,0% de las sesiones de búsqueda orgánica y 1,4% del total**. `chatgpt.com` es la fuente dominante.
- **El bloque Bing/DuckDuckGo/Ecosia pesa más que la IA**: ~69 sesiones en 28d, aproximadamente **46% de las sesiones que GA4 atribuye a Organic Search** (151). Aunque GSC solo mide Google, Bing familia es un canal real que hoy no se está midiendo con queries.
- El embudo de la semana (28d): 422 sesiones → 353 sin Singapur (69 de automatización) → 18 `purchase_click` → 18 `begin_checkout`; sigue pendiente cerrar la atribución de venta.

---

## 3. Hallazgos priorizados

1. **Crecimiento sin captura:** +31,4% de impresiones y -2,4% de clics en 28d. El sitio se muestra más, pero se pulsa menos porque las impresiones nuevas son de página 3-5 (astrología) en SERPs con AI Overview.
2. **Astrología es el 25% de las impresiones y el 3,7% de los clics.** La calculadora ya está en posición 15 en 7d con 709 impresiones/semana; empujarla a top 10 es la mayor oportunidad inmediata de clics. El `noindex` de `astrology-apps-compared` está mal sincronizado: la noindexada rankea 12,6 y la canónica 50,5.
3. **La caída de chaos magick coincide con el cambio de título del 19-nov.** Se cambió el title exacto que acompañaba a posición 9 y 343 impresiones/semana; luego se volvió a cambiar el 15-dic sin recuperar. Restaurar y medir.
4. **AI Overviews dominan las consultas informativas y no nos citan (0/11).** El caso más claro es `spirit box sweep rate`: pos 6,6 con CTR 1,98%, AI Overview responde 100–150 ms y nuestra página dice 200 ms. Para GEO hay que dar la respuesta corta y numérica que la IA pueda copiar, y dejar de contradecir el consenso sin explicarlo.
5. **GEO técnico muy por encima de la media, con dos agujeros:** `llms.txt` no está enlazado desde ninguna página HTML y los recuentos de catálogo (7/9/10 libros, 70/71 herramientas) son inconsistentes entre home, OG, Twitter y `llms.txt`. Para un motor generativo, un dato contradictorio sobre tu propio catálogo resta autoridad.
6. **Bing familia es un canal real y no medido:** ~69 sesiones/28d en GA4 frente a 6 de IA. No hay Bing Webmaster ni SERP verificable; conviene cerrar esa brecha.
7. **El bloque de ganadores funciona sin contenido nuevo:** sigilo planetario, cómo cargar un sigilo, servitores y evocación goética suman +43 clics netos en 28d. Es el patrón a replicar (actualizar, enlazar, CTA y fecha), no a diluir en más artículos.
8. **Deuda de higiene acotada:** 85 sin description, 32 sin canonical, 48 sin H1, 28 títulos duplicados (73 páginas). No es lo que mueve la aguja hoy, pero hay que limpiarlo en las páginas con tráfico.

---

## 4. Plan de acción afinado (a partir de los datos de hoy)

### P0 — Parar la fuga (próximos 7 días)

| # | Acción | Evidencia que lo motiva | Criterio de aceptación |
|---|---|---|---|
| 0.1 | **Restaurar el título original de la guía de caos**: `Chaos Magick for Beginners: Complete Guide (2026)` (y comprobar H1). No tocar más durante 14 días. | Caída de 14c/343i pos 8,9 a 2c/54i pos 26 tras el cambio de title del 19-nov. | En 14 días: "chaos magick" vuelve a pos ≤10 en 7d y ≥15 clics/28d en la página. |
| 0.2 | **Arreglar la consolidación de astrología:** revertir `noindex`/canonical de `astrology-apps-compared` mientras la guía esté en pos 50; optimizar la comparativa para "best astrology app" y "apps like Co-Star/The Pattern". Solo noindexar cuando la guía esté en top 20 para la consulta. | Noindex pos 12,6 vs canónica pos 50,5 (7d); 73 impresiones/0 clics que se perderían. | Una sola URL en top 20 para "best astrology app"; la otra noindexada solo después. |
| 0.3 | **Corregir el primer bloque de `spirit-box-frequency-settings`:** respuesta directa de 40–60 palabras con el rango 100–150 ms como base (y cuándo usar 200 ms), título/H1 alineados. | AI Overview responde 100–150 ms y no cita; CTR 1,98% en pos 6,6. | Primer bloque con 100–150 ms y 200 ms contextualizado; CTR de la página ≥3% en 28d a 20-ene. |
| 0.4 | **Unificar el recuento del catálogo** en home (meta, OG, Twitter, cuerpo), `llms.txt` y `llms-full.txt`: 12 apps, 70 herramientas, 9 libros EN, 10 títulos ES. | Home dice 10 y 7 libros; `llms.txt` 71 y 70 tools. | `grep` sin "7 chaos magick books" ni "71 free online" en home/llms; un solo número por tipo. |

### P1 — GEO/AEO y Bing (semanas 2–4)

| # | Acción | Evidencia | Aceptación |
|---|---|---|---|
| 1.1 | **Enlazar `llms.txt`** con `<link rel="alternate" type="text/plain" href="/llms.txt">` en la home y enlace visible en footer de páginas clave; añadir `/llms.txt` y `/llms-full.txt` al sitemap. | 0 páginas enlazan `llms.txt`; GSC ya lo tiene indexado. | Etiqueta y enlace en producción; 200 en los bots; sitemap actualizado. |
| 1.2 | **Bloques citables en las 5 páginas que ya están en página 1** (best-occult-apps, goetic-magic, spirit-box, planetary-squares, sigil-generator): respuesta directa de 40–70 palabras + tabla comparativa de 3–5 filas con criterios y alternativas nombradas + fecha de actualización. | 0/11 citas; los AI Overviews citan comparativas, foros y Wikipedia. | Bloque visible en las 5; registrar semanalmente si aparecen citados en las 12 consultas de muestra. |
| 1.3 | **Abrir Bing Webmaster Tools** (importar GSC) y revisar queries/indexación; mantener IndexNow en cada cambio. | ~69 sesiones/28d de Bing+DDG+Ecosia en GA4; sin datos de queries. | Panel Bing operativo y primera lectura de queries guardada. |
| 1.4 | **Limpiar higiene en el top 50 de páginas con tráfico:** description, canonical y H1. | 85/32/48 páginas afectadas en total. | 0 incidencias en las 50 páginas con más impresiones. |

### P2 — Crecimiento y consolidación (30–60 días)

| # | Acción | Evidencia | Aceptación |
|---|---|---|---|
| 2.1 | **Empujar la calculadora de astrología a top 10** (título, intención "calculator" vs "birth chart", enlaces internos desde la guía y home, FAQ visible). No crear más URLs de astrología. | 709 impr/1 clic en 7d en pos 15; 25% de las impresiones del sitio. | pos ≤10 en 7d y CTR ≥2% en 28d. |
| 2.2 | **Replicar el patrón ganador** en sigilo planetario, carga de sigilo, servitor 2026 y goetia evocation basics: actualizar fecha, enlaces internos desde los hubs, tabla/respuesta citable y CTA de producto. | +18, +11, +8, +6 clics en 28d sin contenido nuevo. | Las 4 mantienen o suben clics/28d; ≥15 clics cada una. |
| 2.3 | **Auditar las 50 URLs ES** (`hreflang`, canonical, intención) antes de traducir nada más; arreglar `/es/tools/iching` (106 impr, 0 clics). | ES: 147 impr/2 clics; España país: 12 clics/378 impr. | Las URLs ES con impresiones mejoran CTR o se consolidan; 0 nuevas ES hasta entonces. |
| 2.4 | **Registro mensual SEO/GEO** con este mismo método: GSC por ventanas, muestra SERP Google, GA4 AI Assistant/Bing, `llms.txt` y schema. | Sin serie no se puede atribuir. | Primer corte el 23-ene-2027, mismo archivo `docs/seo-geo-aeo-AAAA-MM-DD.md`. |

**Lo que NO se debe hacer ahora:**

- No publicar artículos nuevos de astrología ni de "what is chaos magick" hasta consolidar lo que ya tiene impresiones.
- No cambiar títulos de páginas que están en top 10 sin hipótesis y ventana de medición (el caso caos es la lección).
- No gastar en contenido ES nuevo mientras 50 URLs ES no pasen de 2 clics.
- No seguir tratando las impresiones de astrología como crecimiento: son visibilidad sin captura.

---

## 5. Archivos de esta lectura

- `data/seo-snapshot-2026-12-23.json` — GSC: totales, diario, consultas, páginas, query-page, país, dispositivo, ES, inspecciones.
- `data/ga4-ai-referrals-2026-12-23.json` — GA4: fuentes, canales, fuentes de IA y buscadores no-Google.
- `data/serp-ai-visibility-2026-12-23.json` — muestra SERP Google con AI Overviews y presencia del dominio.
- `docs/seo-geo-aeo-2026-12-23.md` — este informe.

**Próximo paso concreto:** aprobar P0 (0.1–0.4) y ejecutarla en una sola tanda; no hace falta plan nuevo para 0.1/0.3/0.4 (son cambios puntuales), y 0.2 requiere decidir si se revierte el noindex o se mantiene la guía como única URL.

---

## 6. Ejecución del plan — 23-dic-2026

Aprobado P0–P2 y publicado en `main` (commits `7879002c` y `70499deb`), verificado en producción tras el despliegue de GitHub Pages.

| Bloque | Hecho | Verificación en vivo |
|---|---|---|
| 0.1 | Título de la guía de caos restaurado a `Chaos Magick for Beginners: Complete Guide (2026)` | `<title>` en producción = original |
| 0.2 | `astrology-apps-compared.html`: `noindex` retirado, canonical propio, H1/title alineados, bloque Quick Answer, sección "Apps like Co-Star and The Pattern", JSON-LD Article + FAQPage | `robots: index, follow`; canonical self; Quick Answer visible |
| 0.3 | Spirit box: title/H1/description a 100–150 ms, Quick Answer + tabla, FAQ y schema `dateModified` actualizados | `<title>Best Spirit Box Sweep Rate: 100-150 ms (2026)</title>`; 14 menciones a 100-150 ms |
| 0.4 | Recuentos unificados en home y `llms.txt`/`llms-full.txt`: 12 apps, 70 herramientas, 9 libros EN, 10 títulos ES; `scripts/gen_llms.py` corregido | home y llms sin "7 chaos books", "10 PDF books" ni "71 free" |
| 1.1 | `<link rel="alternate" type="text/plain" href="/llms.txt">` y enlace visible en home + 11 páginas clave; `llms.txt` y `llms-full.txt` en sitemap; generador de sitemap actualizado | sitemap 1.116 URLs con ambos llms; etiqueta y enlace en producción |
| 1.2 | Bloques citables (respuesta 40–70 palabras + tabla 3–4 filas + fecha) en best-occult, goetic guide, spirit box, planetary squares y sigil generator | Quick Answer visible en las 5; JSON-LD válido |
| 1.3 | Bing Webmaster: sitio verificado con `BingSiteAuth.xml`; sitemap enviado; AI Performance revisado | verificado; sitemap "Submitted – Processing"; AI Performance BETA: 0 citas (sitio recién añadido, datos hasta 48 h) |
| 1.4 | Top 50 páginas por impresiones: 0 incidencias de description/canonical/H1 | `scripts/seo/verify-final.mjs` + auditoría local |
| 2.1 | Calculadora de astrología: Quick Answer, enlace interno desde home ("Start Here"), precio de la app corregido a $6.99, FAQ visible | enlaces y bloque en producción |
| 2.2 | Ganadores: Quick Answer + tabla + fecha en how-to-charge, servitor 2026, goetia-evocation y planetary; enlaces internos desde la guía de caos | bloques visibles; CTA de producto ya existentes |
| 2.3 | Auditoría de las 50 URLs ES del sitemap: 0 incidencias de hreflang/canonical/title/H1; `/es/tools/iching` reorientada a "I Ching gratis: tirada online de 3 monedas" + Quick Answer | 50/50 sin incidencias; página ES actualizada |
| 2.4 | Registro mensual: próxima lectura con el mismo método el 23-ene-2027 | este informe como base |

**IndexNow:** 200 OK, 15 URLs del despliegue enviadas a Bing/Yandex/Seznam.

**Pendiente de ventana:** medir 14 días para 0.1 y 0.2 (título de caos y consolidación de astrología); revisar en 48 h los informes de Bing Webmaster (Search Performance y AI Performance). No se tocó ninguna página que estuviera en top 10 fuera de las acciones aprobadas.
