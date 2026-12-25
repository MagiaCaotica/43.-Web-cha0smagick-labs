# Plan $5.000/mes — Apps primero, Hotmart igual de importante, curso bilingüe de Magia del Caos (25-dic-2026)

> **Estado: PLAN, pendiente de aprobación del dueño.** Por regla del proyecto no se produce
> contenido (curso, landing, emails) en el mismo turno en que se planea.
> Sustituye la meta de `docs/crecimiento-100-a-500-2026-12-25.md` (100 → 500 USD).
> Datos: `data/cha0smagick.db` (ingesta 25-dic), `docs/PLAN-UNICO.md`, `docs/keywords-gsc-viral-2026-12-24.md`,
> `docs/hotmart-viral-plan-2026-12.md`, `docs/aso-12-apps.md`, `PENDIENTE.md`.

## 0. La meta y la aritmética

**Meta: US$5.000 netos/mes** (lo que entra después de comisiones de Play y Hotmart).
Reparto acordado: **apps ~60 % (US$3.000)**, **Hotmart ~40 % (US$2.000)**; libros y
bundles dentro de Hotmart. Base de hoy: **~125 USD/mes** (Play 113,54 + Hotmart ~10,5 de media).

| Motor | Hoy | Meta | Cálculo |
|---|---:|---:|---|
| Play | 113,54 $/mes (30 cargos; 3,76 $ neto/cargo) | **3.000 $/mes** | 577 cargos × 5,20 $ neto (subir precio medio) o 500 × 6,00 $ |
| Hotmart | ~10,5 $/mes (0,75 ventas/mes) | **2.000 $/mes** | 10 curso insignia ($147 → ~130 netos) + 5 cursos ($67/$97) + 20 libros/bundles = ~35 ventas/mes |
| **Total** | **~125 $** | **5.000 $** | ×40 |

No es un plan de 30 días. La aritmética a 30 días con las fugas cerradas y el curso en
preventa da como mucho **400–700 $/mes**; los 5.000 $ son la meta de **12 meses** con
gates a 30 / 90 / 180 / 365 días (sección 6). Si un gate no se cumple, se replantea con
los datos delante, no se empuja a ciegas.

### Reparto de Hotmart a 2.000 $/mes

| Producto | Precio | Neto aprox. | Ventas/mes | Neto |
|---|---:|---:|---:|---:|
| **Curso insignia Magia del Caos (ES/EN)** | 147 $ | 130 $ | 10 | 1.300 $ |
| Curso Goetia | 97 $ | 86 $ | 3 | 258 $ |
| Curso Sigilo | 67 $ | 60 $ | 3 | 180 $ |
| Libros y bundles | 3,99–19,99 $ | ~11 $ | 20 | 220 $ |
| **Total** | | | **36** | **1.958 $** |

Con el precio de fundador (97 $, neto ~86 $) las 10 ventas del insignia dan 860 $; a
partir del mes 2 se pasa a 147 $. La comisión de afiliado del insignia al 60 % son ~77 $
por venta a precio de fundador y ~88 $ a precio lleno: es la oferta que hace mover a
microafiliados de magia (Hotmart mueve por comisión por venta, no por porcentaje).

### Reparto de apps a 3.000 $/mes

- Hoy: 7 apps a 3,99 $, 1 a 6,99 $, 4 a 9,99 $. Neto medio 3,76 $/cargo; 41 reseñas
  escritas en 9 de 12 apps; 3 apps sin reseñas; 4 apps hacen el 76 % del neto.
- Palanca 1 — **precio medio**: subir las 7 apps de 3,99 $ a 5,99 $ (neto ~5,09 $)
  y Astral Lab 6,99 → 7,99 $, en oleadas con lectura a 14 días. Regla dura: nunca por
  debajo de 3,99 $ y nunca a gratuita. Sube el neto/cargo de 3,76 a ~5,20 sin vender más.
- Palanca 2 — **ASO y reseñas**: 12/12 fichas alineadas web↔Play, listados localizados
  ES/EN/PT/DE/FR/IT, capturas y feature gráfico nuevos, prompt de reseña dentro de la
  app (cambio nativo fuera del repo), respuesta a todas las reseñas, códigos promo de Play.
- Palanca 3 — **más superficie**: 12 → 18–24 apps de pago en 12 meses (1–2/mes) sobre
  huecos de keyword validados (p. ej. sigilo pitagórico, sinastría, runas), cada una
  con ficha, página web, herramienta gratis relacionada y CTA interno.
- Palanca 4 — **web → Play**: rescate de CTR en página 1–2 (12 consultas a tiro, 27
  páginas con ≥90 impresiones y 0 clics), herramientas gratuitas (76) con CTA UTM a la
  app, y top 20 herramientas reescritas como imán de tráfico.
- Palanca 5 — **distribución**: Reach Engine semanal (Reddit/X), Telegram 2.752,
  microafiliados/creadores y anuncios de app solo con CAC < 30 % del neto del ticket.

---

## 1. Las fugas verificadas que se cierran en este plan

| # | Fuga (medida) | Tarea | Especialistas |
|---|---|---|---|
| L1 | Cursos ($97/$67) solo enlazados desde 2–3 páginas de 1.000+; la guía de caos (183 clics/6m) no enlaza Sigilo | F1 | `biz/landing-page-copywriter`, `domain/seo-specialist`, `core/frontend-developer` |
| L2 | Correo = **3 suscriptores**; sin captura en páginas top | F2 | `domain/email-deliverability-engineer`, `biz/customer-success-manager` |
| L3 | Sin bucle post-compra: 10 compradores Hotmart y 32/mes de Play sin pedir reseña ni ofrecer siguiente paso | F3 | `biz/customer-success-manager`, `biz/ventas` |
| L4 | Hotmart → GA4/MailerLite sin conectar (puerta G7); `purchase` no existe en GA4 | F4 | `core/webhook-engineer`, `qa/test-automator` |
| L5 | GSC: refresh token caducado (24-dic); decisiones a ciegas | F5 | `data/data-analyst` + acción del dueño |
| L6 | Play: 3 apps sin reseñas escritas; 41 en total; nombres web↔Play distintos; sin prompt de reseña | F6 | `domain/occult-app-developer`, `domain/mobile-app-developer`, `biz/landing-page-copywriter`, `devexp/visual-asset-generator` |
| L7 | CTR de búsqueda 1,37 % con 23.524 impresiones/28d; 27 páginas con ≥90 impresiones y 0 clics | F7 | `domain/seo-specialist`, `biz/content-marketer` |
| L8 | Social orgánico 81 sesiones y 0 clics de compra en 182d; Reach empezó el 25-dic | F8 | `biz/publicista`, `biz/ventas`, `browseros-neo` |
| L9 | Hotmart: 0 reseñas, 0 afiliados activos, ficha/Blueprint incompleta, categoría `Other`, order bump no renderiza | F9 | `biz/ventas`, `biz/landing-page-copywriter`, `biz/legal-advisor` |
| L10 | Apps: 7 a precio suelo, sin códigos promo (G10), sin anuncios probados | F6, A4 | `biz/assumption-mapping`, `data/data-analyst` |
| L11 | Sin curso insignia bilingüe de Magia del Caos | C1–C10 | ver sección 3 |
| L12 | Medición semanal no institucionalizada | D1 | `data/data-analyst`, `biz/project-manager` |

---

## 2. Atomic backlog — Fase 0 y Fase 1 (fugas, días 0–14)

Cada tarea tiene responsable (especialista), entregable y aceptación medible. No se
marca hecha sin la salida real.

### Fase 0 — Cimientos (días 0–2)

| ID | Tarea | Especialista | Entregable | Aceptación |
|---|---|---|---|---|
| 0.1 | Fijar meta 5.000 $ en `PLAN-UNICO` y este plan aprobado | `biz/project-manager` | Este doc + sección en PLAN-UNICO | Enlazado en PLAN-UNICO §10 |
| 0.2 | Renovar token GSC y capturar instantánea nueva | dueño + `data/data-analyst` | `data/seo-snapshot-YYYY-MM-DD.json` | `node .gsc.cjs sites` responde; ingesta la carga |
| 0.3 | Desplegar `scripts/webhook-receiver.js` (firma HMAC, idempotencia) y registrarlo en Hotmart | `core/webhook-engineer` | URL pública + secreto en `.env` | Compra de prueba 3,99 $ → evento `purchase` en GA4 y etiqueta `customer` en MailerLite; reenvío no duplica |
| 0.4 | UTM obligatorio en todo enlace a Hotmart/Play/curso | `biz/publicista` | Script/check de UTMs | 0 enlaces de campaña sin UTM en páginas tocadas |
| 0.5 | Añadir a la DB las tablas del embudo del curso (visitas landing, clics checkout, ventas) | `data/data-engineer` | `ingest.py` ampliado | `--summary` muestra el embudo |

### Fase 1 — Cerrar fugas (días 3–14)

| ID | Tarea | Especialista | Aceptación (a 30 días) |
|---|---|---|---|
| F1 | **Cursos en las páginas top**: bloque CTA nuevo curso en `chaos-magick-beginners-complete-guide`, `how-to-charge-sigil-correctly`, `how-to-create-magickal-servitor`, `goetic-magic-beginners-guide`, `planetary-magic-squares-sigil-creation`, `sigil-generator`, y los 10 artículos top del clúster. Copy honesto (sin claims falsos) | `biz/landing-page-copywriter` + `domain/seo-specialist` + `core/frontend-developer` | ≥1 `purchase_click` de curso desde cada una de las 6 páginas top |
| F2 | **Captura de correo**: formulario en 5 páginas top + 5 herramientas top; entrega del lead magnet existente (guía rápida ES/EN); activar secuencia `quickstart-to-buyer` en MailerLite; SPF/DKIM/DMARC | `domain/email-deliverability-engineer` | de 3 a ≥100 suscriptores; 0 quejas; secuencia activa con 3 correos |
| F3 | **Post-compra**: activar `post-purchase-upsell.json`; enviar `review-request` a los 10 compradores Hotmart (una vez, sin pedir 5 estrellas); enlace a `pages/leave-a-review.html` en entrega | `biz/customer-success-manager` | 10 contactados; ≥5 reseñas nuevas (Hotmart/Play) |
| F4 | **Webhook**: ver 0.3 | `core/webhook-engineer` | compra real visible en GA4 con producto y valor |
| F5 | **GSC**: dueño re-autoriza; `gsc` vuelve a funcionar | dueño + `data/data-analyst` | clics/impresiones frescos en DB |
| F6 | **ASO pack**: alinear nombres web↔Play (12), títulos≤30, subtítulo≤80, descripciones ES/EN + localizaciones, capturas y feature graphic, respuesta a 41 reseñas, 3 apps sin reseñas con página de petición, códigos promo Play (G10), prompt de reseña nativo a preparar fuera del repo | `domain/occult-app-developer`, `domain/mobile-app-developer`, `biz/landing-page-copywriter`, `devexp/visual-asset-generator`, `media/image-batch-processor` | 12/12 fichas alineadas; ≥10 reseñas nuevas en 30 días |
| F7 | **CTR SEO**: las 12 consultas a tiro y las 27 páginas con impresiones y 0 clics: title, meta, respuesta directa; medir 14/28 días | `domain/seo-specialist` + `biz/content-marketer` | CTR 28d ≥2,5 % sin perder clics |
| F8 | **Reach y Telegram**: rutina semanal (lunes barrido Reddit/X + 3–5 respuestas, viernes rank ASO), 2 posts/semana en Telegram con UTM, calendario enero | `biz/publicista`, `biz/ventas` | 4 semanas de registro; sesiones referidas >0; ≥40 clics a la web |
| F9 | **Hotmart**: reclutar 20 microafiliados; corregir Blueprint/categoría; revisar order bump; pedir reseñas a compradores; kit de afiliado (copys, capturas, enlaces con UTM) | `biz/ventas`, `biz/landing-page-copywriter`, `biz/legal-advisor` | 20 invitados; 5 afiliados activos; 10 reseñas |
| F10 | **Precio apps**: 7 apps 3,99 → 5,99 $ y Astral 6,99 → 7,99 $ en oleadas de 14 días con lectura de unidades y neto | `biz/assumption-mapping`, `data/data-analyst` | neto/cargo ≥5,00 $ sin caída de neto total |

---

## 3. Curso insignia bilingüe de Magia del Caos (días 3–45)

### 3.1 Ficha del producto

| Campo | Decisión |
|---|---|
| Título ES | **Magia del Caos: El Sistema Completo** — Del primer sigilo al dominio |
| Título EN | **Chaos Magick: The Complete System** — From first sigil to mastery |
| Formato | Curso online en Hotmart, a ritmo propio, **ES y EN nativos** |
| Precio | **147 $** (neto ~130 $); **precio fundador 97 $** para las primeras 50 ventas o 14 días (lo que ocurra primero), sin urgencia falsa |
| Comisión afiliado | **60 %** (~88 $/venta a 147 $), abierto en el Market |
| Certificado | Sí (Hotmart nativo) |
| Incluye | 11 módulos (0–10) · 52 lecciones · 11 quizzes de módulo (10 preguntas) + examen final (20) · Workbook PDF ES/EN (150+ pp) · 18 plantillas · 24 figuras SVG · glosario ES/EN · protocolo de 30 días |
| No incluye | Los 9 libros (order bump / bundle aparte) |
| Garantía | 7 días según la política unificada del sitio |

### 3.2 Programa (11 módulos: 0–10, 52 lecciones)

Cada lección: lectura (~800–1.400 palabras) + 1 práctica + 1 ítem de quiz + 1 plantilla.
Tono: método honesto y etiquetado (operativo / empírico / interpretativo), sin prometer
resultados; seguridad y salud tratadas como doctrina.

| # | Módulo | Lecciones (n) | Contenido clave | Especialistas |
|---|---|---|---|---|
| 0 | **Start Here** | 3 | cómo usar el curso; diario y libreta; reglas de seguridad y límites; qué puede y qué no puede el método | `occult/magia-caos`, `soc/psicologo` |
| 1 | **Fundamentos y mapa del territorio** | 5 | Spare; OCC y las cinco generaciones de la magia del caos; "nada es verdad, todo está permitido"; Kia, psique, gnosis y paradigma; creencia como herramienta; cómo leer la bibliografía | `occult/ocultista`, `soc/antropologo`, `soc/filologo` |
| 2 | **Intención y lenguaje: el sigilo** | 6 | frase de intención; reducción clásica; Spare; rueda/rosa; alfabetos (6); cuadrados planetarios/kamea (con planeta, día y hora); shoaling; mantigación; errores frecuentes | `occult/magia-caos`, `occult/ocultista` |
| 3 | **Gnosis: tecnología de la atención** | 6 | los 8 actos mágicos de Carroll; gnosis inhibitoria y excitatoria; respiración; postura de muerte; privación sensorial; tambor y movimiento; gnosis sexual (adultos, con consentimiento y límites); dosis y seguridad | `occult/magia-caos`, `soc/psicologo` |
| 4 | **Carga, lanzamiento y banishing** | 5 | activación y erasure; olvido; launch; shoal; cierre y banishing; retorno a la vida cotidiana; qué hacer con la obsesión | `occult/magia-caos` |
| 5 | **Servidores, egreggores y alfabeto del deseo** | 5 | diseño de servidor; tareas y contrato; alimentación; ciclo de vida; casos de fallo; disolución; egreggor de grupo | `occult/magia-caos`, `occult/ocultista` |
| 6 | **Ritual: del guion a la práctica** | 5 | arquitectura del ritual; herramientas y altar; calendario (día, hora planetaria, luna); color, vela, incienso; palabra y voz; crear tu propio sistema; ritual en grupo | `occult/ocultista`, `occult/magia-caos` |
| 7 | **Adivinación dentro del caos** | 5 | tarot, I Ching, runas, péndulo; sincronicidad y calibración; usar la adivinación como feedback; sesgos y autoengaño | `occult/ocultista`, `soc/psicologo` |
| 8 | **Magia aplicada: vida, obra y dinero** | 4 | bucle intención → acción → revisión; hábitos y proyectos; trabajo y dinero con ética; relaciones y salud (límites y derivación) | `occult/magia-caos`, `biz/ventas` (aplicación práctica), `soc/etico` |
| 9 | **Método experimental y resolución de fallos** | 4 | diario, hipótesis y base rates; replicación; cuando no funciona; protocolo de crisis; ética y límites | `occult/magia-caos`, `sci/estadistico`, `soc/psicologo` |
| 10 | **Maestría** | 4 | experimento de 30 días; diseñar tu propio sistema; enseñar a otros; examen final y cierre | `occult/magia-caos`, `biz/content-marketer` |

**Evaluación:** 11 quizzes nativos de 10 preguntas (uno por módulo), nota
mínima 80 %, reintento sí, respuestas mezcladas; examen final de 20 preguntas; certificado.

**Entregables descargables (ES/EN):** workbook PDF del curso, diario de 30 días,
hoja de sigilo, planificador de rituales (día/hora planetaria), ficha de servidor,
checklist de banishing, registro de adivinación, plantilla de experimento.

### 3.3 Producción — tareas atómicas

| ID | Tarea | Especialista | Aceptación |
|---|---|---|---|
| C1 | **Validación barata** (antes de escribir 52 lecciones): landing waitlist ES/EN + 2 posts Telegram + 1 correo; 7 días | `biz/assumption-mapping`, `biz/landing-page-copywriter`, `biz/ventas` | ≥150 inscritos o ≥10 preventas fundador → producir; si no, rehacer oferta/precio antes |
| C2 | **Currículo y fuentes**: `chaos-course/outline.json`; bibliografía real; etiquetas operativo/empírico/interpretativo; disclaimers y contraindicaciones | `occult/magia-caos`, `occult/ocultista`, `soc/antropologo`, `soc/filologo`, `soc/psicologo` | Outline aprobado; 0 afirmaciones de eficacia no etiquetadas; ≥25 fuentes verificables |
| C3 | **Contenido ES/EN por módulo** (11 módulos, 52 lecciones): `chaos-course/content/{es,en}/mNN.html`; español e inglés nativos, no traducción automática | `occult/magia-caos`, `occult/ocultista`, `biz/content-marketer`, `media/guionista`, `soc/filologo`, `qa/ai-writing-auditor`, `biz/content-quality-editor` | Por módulo: recuento de palabras, 0 patrones IA (`ai-writing-auditor`), revisión de método y de fuentes, ejercicios incluidos |
| C4 | **Quizzes y examen**: `quiz-mc.json` ES/EN (rotación A/B/C/D, una correcta por pregunta, distractores de errores típicos) | `occult/magia-caos`, `qa/qa-expert`, `qa/test-automator` | 110 preguntas de módulo + 20 finales por idioma; validación automática de formato |
| C5 | **Workbook PDF ES/EN** + figuras + portada: script `scripts/build-chaos-course-pdf.py` (reportlab, patrón de `build-sigil-pdf.py`), 24 SVG, 18 plantillas | `devexp/latex-engineer`/`media/book-visual-auditor`, `media/book-cover-designer`, `devexp/visual-asset-generator`, `core/frontend-developer` | PDF ≥150 pp por idioma; sin desbordes; índice y enlaces; revisión visual y `book-visual-auditor` |
| C6 | **Landings ES/EN**: `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html` (hreflang), schema Course/Product/FAQ, precios y moneda, checkout, garantía, FAQ | `biz/landing-page-copywriter`, `domain/seo-specialist`, `core/frontend-developer`, `core/ui-designer`, `qa/accessibility-tester`, `qa/ui-ux-tester` | 200 local y en producción; copy con 1 CTA por sección; móvil verificado; axe sin errores críticos |
| C7 | **Hotmart**: crear producto bilingüe, 52 lecciones en 11 módulos (0–10; ES y EN), 11 quizzes, examen, certificado, checkout en moneda local, cupón, afiliados 60 %, categoría Spirituality, Blueprint 100 % | `domain/payment-integration` (por Hotmart), `browseros-neo`, `biz/ventas` | Producto activo; compra de prueba y reembolso verificados; ficha completa |
| C8 | **Máquina de venta**: secuencia waitlist (5 correos), lanzamiento fundador (14 días), post-compra + upsell, abandono; ES/EN | `domain/email-deliverability-engineer`, `biz/customer-success-manager`, `biz/landing-page-copywriter` | Secuencias activas en MailerLite; tags y UTMs |
| C9 | **Lanzamiento**: Telegram (4 toques), X (hilo + 3), Reddit (donde las reglas lo permitan, con divulgación), 20 microafiliados, 10 compradores previos | `biz/ventas`, `biz/publicista`, `browseros-neo` | ≥20 ventas fundador en 14 días y ≥10 reseñas Hotmart en 30 días |
| C10 | **Legal y confianza**: términos, reembolso, disclaimer de método, privacidad, no promesas de resultados | `biz/legal-advisor`, `qa/gdpr-ccpa-compliance` | Páginas enlazadas desde landing y curso; copy revisado |
| C11 | **QA final y salida**: compra real + reembolso; enlaces; certificado; PDF abierto; sitemap/llms | `qa/test-automator`, `qa/qa-expert` | Todo verificado y registrado en la DB |

---

## 4. Motor de apps (Fase 3, días 15–365)

| ID | Tarea | Especialista | Aceptación |
|---|---|---|---|
| A1 | **Auditoría de listings Play** (12 apps): título≤30, subtítulo≤80, descripción corta/larga, capturas, feature graphic, localización ES/EN/PT/DE/FR/IT, respuesta a reseñas | `domain/occult-app-developer`, `biz/landing-page-copywriter`, `devexp/visual-asset-generator`, `media/image-batch-processor` | 12/12 fichas actualizadas; ranking de 3 keywords/app medido semanalmente |
| A2 | **Prompt de reseña nativo** en top 6 apps (In-App Review API) + petición tras primera sesión útil; build y rollout en Play Console (fuera del repo) | `domain/mobile-app-developer` | 6 apps publicadas con prompt; +50 % valoraciones en 60 días |
| A3 | **Nuevas apps**: pipeline de 6–12 apps de pago (4,99–9,99 $) desde huecos validados: sigilo pitagórico, sinastría, runas, etc.; 1 cada 3–4 semanas | `domain/occult-app-developer`, `biz/assumption-mapping`, `research/market-researcher`, `biz/landing-page-copywriter`, `devexp/visual-asset-generator` | 1 app/mes publicada; cada una ≥50 $/mes netos a los 90 días |
| A4 | **Precio y promociones**: oleadas de subida (ver F10), calendario de promos honesto, códigos promo de Play para creadores/reseñas | `biz/assumption-mapping`, `data/data-analyst` | neto/cargo ≥5,20 $; neto total no cae |
| A5 | **Herramientas → app**: top 20 herramientas + 20 nuevas con lógica de app; CTA única a la app con UTM; medir clics | `core/frontend-developer`, `domain/occult-app-developer`, `domain/seo-specialist`, `qa/performance-engineer` | sesiones de herramientas ×3 en 6 meses; `app_store_click` ≥200/mes |
| A6 | **Distribución**: Reach semanal (Reddit/X), creadores/YouTube/TikTok (afiliados), Telegram, reseñas en blogs | `biz/publicista`, `biz/ventas`, `browseros-neo` | 20 creadores contactados; ≥1 reseña externa/mes |
| A7 | **Anuncios (solo con gate)**: Google App campaign de prueba 100 $ en 1 app y 1 país si el embudo web supera 4 % y CAC < 30 % del neto | `biz/assumption-mapping`, `data/data-analyst` | CAC medido; escalar solo si cumple |
| A8 | **Web→Play CRO**: fichas de app (18 landings) con CTA a Play, comparativas, FAQ; medir `app_store_click` | `biz/landing-page-copywriter`, `domain/seo-specialist` | tasa ficha→clic Play ≥4 % |

---

## 5. Motor Hotmart (libros, otros cursos, afiliados) — días 15–365

| ID | Tarea | Especialista | Aceptación |
|---|---|---|---|
| H1 | **Escalera de oferta**: app → libro 3,99–9,99 → bundle 19,99 → curso Sigilo 67 → curso Goetia 97 → insignia 147; cada página enlaza el siguiente escalón | `biz/ventas`, `biz/landing-page-copywriter` | cada producto enlaza al menos un producto superior; medir clic/compra |
| H2 | **Order bump y upsell** en checkout Hotmart (Codex 4,99 / biblioteca 19,99) | `biz/ventas`, `browseros-neo` | bump visible y comprado ≥10 % de los checkouts |
| H3 | **Reseñas y prueba social** Hotmart: 0 → 10 reseñas reales el primer mes; mostrar las reales en landings | `biz/customer-success-manager`, `biz/landing-page-copywriter` | ≥10 reseñas verificadas |
| H4 | **Afiliados**: 20 microafiliados, kit de copy, seguimiento por UTMs; 60 % en insignia y Sigilo; 50 % en libros | `biz/ventas`, `biz/publicista`, `biz/legal-advisor` | 5 afiliados con ≥1 venta/mes |
| H5 | **Contenido de apoyo**: 12 piezas que venden el curso desde el problema (sin claims) | `biz/content-marketer`, `qa/ai-writing-auditor` | 12 piezas; tráfico atribuido |

---

## 6. Gates (revisión con la DB)

| Gate | Día | Apps neto/mes | Hotmart neto/mes | Total | Qué se decide |
|---|---|---:|---:|---:|---|
| G0 | 0 | 114 $ | 11 $ | ~125 $ | línea base |
| G1 | 30 | ≥300 $ | ≥150 $ (preventa/waitlist) | ≥450 $ | ¿Las fugas mueven la aguja? Si no, arreglar oferta/precio |
| G2 | 90 | ≥700 $ | ≥400 $ (curso lanzado, ≥20 ventas) | ≥1.100 $ | ¿El curso convierte? ¿Las reseñas suben instalaciones? |
| G3 | 180 | ≥1.400 $ | ≥900 $ | ≥2.300 $ | ¿Escalar nuevas apps y afiliados? |
| G4 | 365 | ≥3.000 $ | ≥2.000 $ | **≥5.000 $** | meta |

Si a los 90 días el curso tiene visibilidad y no vende, se testea precio/posición
(`research/ab-test-analysis`); si las apps no suben con ASO, la decisión pasa a
nuevas apps y/o anuncios con CAC validado; no se insiste en lo que no da señal.

---

## 7. Supuestos de riesgo (assumption-mapping)

| Supuesto | Categoría | Evidencia | Prioridad | Experimento barato | Valida si |
|---|---|---|---|---|---|
| Hay demanda para un curso de 97–147 $ en esta audiencia | Valor | Débil (cursos previos: 0 ventas) | Alta | Waitlist + preventa fundador 7 días (C1) | ≥150 inscritos o ≥10 preventas |
| Subir las apps de 3,99 a 5,99 no hunde las unidades | Valor | Media (7 apps a precio suelo) | Alta | Oleada en 2 apps, 14 días (F10) | neto total ≥ actual |
| Las reseñas ASO suben instalaciones/ventas | Valor | Media (Play ordena por instalaciones y valoración) | Alta | Prompt nativo + peticiones (F6/A2), 60 días | +50 % valoraciones y +30 % cargos en apps tratadas |
| Se puede producir el curso bilingüe a calidad en 30–45 días | Factibilidad | Media (2 cursos previos, 949 artículos) | Alta | Módulo 1 ES/EN primero y revisión | Pasa auditoría y revisión sin reescribir |
| El webhook y MailerLite funcionan con la cuenta actual | Viabilidad | Fuerte (API operativa, receiver escrito) | Media | Compra de prueba 3,99 $ (0.3) | evento en GA4 + tag |
| 577 cargos/mes de apps en 12 meses | Valor/Factibilidad | Débil: hoy 30/mes | Alta | Gates G1–G3 cada 90 días | cargos ×2 por gate |

---

## 8. Mapa de especialistas aplicados (todos los que aplican)

| Área | Especialistas |
|---|---|
| Estrategia y priorización | `biz/product-manager`, `biz/assumption-mapping`, `biz/growth-loops`, `biz/project-manager`, `research/market-researcher`, `research/competitive-analyst`, `research/ab-test-analysis` |
| Curso (contenido y método) | `occult/magia-caos`, `occult/ocultista`, `biz/content-marketer`, `media/guionista`, `soc/filologo`, `soc/antropologo`, `soc/psicologo`, `soc/etico`, `sci/estadistico` |
| Edición y calidad de contenido | `qa/ai-writing-auditor`, `biz/content-quality-editor`, `media/book-visual-auditor` |
| Producto editorial | `media/book-cover-designer`, `devexp/latex-engineer`, `devexp/visual-asset-generator`, `media/image-batch-processor` |
| Web, copy y SEO | `biz/landing-page-copywriter`, `biz/publicista`, `domain/seo-specialist`, `core/frontend-developer`, `core/ui-designer`, `qa/accessibility-tester`, `qa/ui-ux-tester`, `qa/performance-engineer` |
| Apps | `domain/occult-app-developer`, `domain/mobile-app-developer`, `core/mobile-developer`, `biz/assumption-mapping`, `devexp/visual-asset-generator`, `qa/test-automator` |
| Ventas y ciclo de vida | `biz/ventas`, `biz/customer-success-manager`, `domain/email-deliverability-engineer`, `core/webhook-engineer`, `biz/telegram-ads-analyst` (solo si se paga publicidad) |
| Legal y confianza | `biz/legal-advisor`, `qa/gdpr-ccpa-compliance`, `domain/payment-integration` |
| Datos y medición | `data/data-engineer`, `data/data-analyst`, `lang/sql-pro` |
| QA de cierre | `qa/qa-expert`, `qa/test-automator` |

**MCP/herramientas:** `browseros-neo` (Hotmart, Play Console, GSC, Reddit/X), `duckdb`
(consultar `data/cha0smagick.db`), `excel` (exportes), `open-design` (diseño de landings y
presentaciones si hace falta), `opentv`/`remotion` (solo si se decide vídeo promo; fuera
del alcance inicial). No hay MCP de ventas que resuelva esto.

**Lo que NO se hace (para no repetir el error):** más artículos SEO genéricos, más
diseño sin distribución, ni prometer resultados mágicos.

---

## 9. Calendario de ejecución propuesto

| Días | Trabajo | Salida |
|---|---|---|
| 0–2 | Fase 0: aprobar plan, GSC, webhook, UTMs, DB del curso | Agujero de medición cerrado |
| 3–7 | Fase 1 (fugas) + C1 waitlist/preventa | Landing waitlist ES/EN viva; primer dato de demanda |
| 3–14 | F1–F10 en paralelo por especialistas | Fugas verificadas cerradas |
| 8–35 | C2–C5: currículo, 11 módulos ES/EN, quizzes, PDF, plantillas | Curso completo en repo |
| 35–42 | C6–C7: landings + Hotmart (producto, quizzes, certificado, afiliados) | Producto comprable |
| 42–56 | C8–C11: secuencias, lanzamiento fundador, QA | ≥20 ventas fundador; ≥10 reseñas a 30 días |
| 60–365 | A1–A8 y H1–H5 por oleadas con gates | Run-rate hacia 5.000 $ |

---

## 10. Aprobación

Con la aprobación de este plan se ejecuta en este orden: **Fase 0 → C1 (waitlist) →
F1–F10 → C2–C11 → A/H**. Cada tarea se marca en `PLAN-UNICO` con su evidencia
(commit, URL, salida de comando o fila de la DB).
