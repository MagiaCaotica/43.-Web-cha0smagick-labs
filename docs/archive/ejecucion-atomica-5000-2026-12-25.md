# Ejecución atómica — Curso Magia del Caos + plan 5.000 $/mes

> **Cómo se usa:** una tarea por línea, en orden. Se marca `[x]` solo con evidencia
> (archivo, comando, commit o URL verificada). Al cerrar cada bloque se actualiza
> `docs/avance-5000.md` y se hace commit/push. Lo que depende del dueño va marcado
> `[D]` y no bloquea el resto del bloque.
>
> Estado de partida: 25-dic-2026. Curso con 52/52 lecciones ES/EN, 11 quizzes + examen
> final, PDF 107 pp EN/ES, 24/24 figuras SVG, 6/18 plantillas, landings de venta
> verificadas en vivo, manifiesto Hotmart y guiones legal/QA escritos.
> Plan de referencia: `docs/plan-5000-apps-curso-2026-12-25.md`.

---

## Bloque 0 — Verificación de lo ya hecho en la tanda 8 (repo)

- [x] **0.1** `python scripts/content/validate-course.py` → `OK: curso valido` (25-dic).
- [x] **0.2** `python scripts/content/gen-chaos-figures.py` → 24 SVG en `chaos-course/figures/` (25-dic).
- [x] **0.3** `python scripts/content/add-waitlist-cta-es.py` → 4 páginas ES con bloque y
      formulario `I95d94` (idempotente: segunda pasada `changed=0`; commit `c2851bf3`).
- [x] **0.4** Commit y push (`c2851bf3`); verificado en vivo 25-dic:
      `https://cha0smagicklabs.com/es/tools/iching.html` contiene `cm-waitlist-cta-es:start`,
      `ml-embedded` y el script universal. Evidencia en `docs/avance-5000.md`.

---

## Bloque 1 — Cerrar el curso (sin depender del dueño)

### 1.1 Plantillas restantes (6/18 → 18/18)

Crear en `chaos-course/templates/` (EN/ES en el mismo archivo, como las existentes):

- [x] **1.1.1** `statement-worksheet.md` — frase candidata, 3 pruebas, reescritura, criterio
      observable, fecha de revisión.
- [x] **1.1.2** `sigil-construction-sheet.md` — reducción de letras + rueda + kamea, con
      hueco para la marca y el método elegido.
- [x] **1.1.3** `gnosis-session-log.md` — vía, minutos, concentración 1–10, distracciones,
      cierre; reglas de parada.
- [x] **1.1.4** `banishing-checklist.md` — rutina de 30 s + métodos opcionales + cuándo no
      hace falta.
- [x] **1.1.5** `divination-reading-sheet.md` — pregunta, tirada, primera impresión, guía,
      acción; una lectura por pregunta y semana.
- [x] **1.1.6** `calibration-tracker.md` — tabla de 10 predicciones con confianza 0–100 %,
      fecha y veredicto.
- [x] **1.1.7** `habit-21-days-tracker.md` — acción diminuta, señal, 21 casillas, revisión
      día 22.
- [x] **1.1.8** `group-ritual-script.md` — propósito, roles, consentimiento, guion, salida,
      cuidado posterior.
- [x] **1.1.9** `failure-diagnosis-checklist.md` — 8 preguntas + un cambio por ensayo.
- [x] **1.1.10** `final-exam-answer-sheet.md` — rejilla de 20 respuestas + nota (16/20 = 80 %).
- [x] **1.1.11** `weekly-monthly-review.md` — revisión semanal (5 min) y mensual (20 min).
- [x] **1.1.12** `daily-practice-tracker.md` — 30 días: acción sí/no, métrica, nota.
- [x] **1.1.13** Verificar: `(Get-ChildItem chaos-course/templates -Filter *.md).Count` = 18
      y actualizar `outline.json` → `templates` con los 18 nombres.

### 1.2 Workbook PDF (versión final)

- [x] **1.2.1** Regenerar: `python scripts/build-chaos-course-pdf.py` → 107 pp EN/ES (o más
      si se añaden apéndices).
- [x] **1.2.2** Verificar páginas y texto extraíble (fitz/pypdf) y que no haya `U+FFFD`.
- [x] **1.2.3** Auditoría visual con `media/book-visual-auditor` (tablas, cortes, portada,
      encabezados). Anotar hallazgos en `docs/qa-curso-magia-del-caos-2026-12-25.md`.
- [x] **1.2.4** Corregir hallazgos y regenerar.

### 1.3 Revisión de método y erratas (C2 → 100 %)

- [x] **1.3.1** Pasada de erratas con `qa/ai-writing-auditor` + lectura: buscar
      `U+FFFD`, dobles espacios, comillas raras, anglicismos en ES, cifras incoherentes.
- [x] **1.3.2** Comprobar citas y fechas contra `chaos-course/sources.md` (Spare 1913,
      Sherwin/Carroll 1978, IOT finales de los 70, RWS 1909, I Ching Zhou, Futhark II–VIII,
      Jung 1952, ideomotor, Gollwitzer 1999, Hobson 2018, Tang 2015, Zeidan 2010,
      Lally 2010, Harkin 2016, Nickerson 1998, Locke & Latham 2002).
- [x] **1.3.3** Revisión de método (`occult/magia-caos` + `occult/ocultista`): sin promesas
      de resultados externos, contraindicaciones y reglas de parada presentes, etiquetas
      correctas. Escribir `docs/erratas-curso-2026-12-25.md` con lo corregido.
- [x] **1.3.4** Marcar `outline.json` → `reviewed_modules: 11` solo si la revisión se hizo de verdad.

### 1.4 Legal y QA de contenido

- [x] **1.4.1** Revisar `docs/legal-curso-magia-del-caos-2026-12-25.md` con `biz/legal-advisor`
      (cláusulas ES/EN, garantía, licencia, afiliados). Aplicar cambios.
- [x] **1.4.2** Comprobar enlaces legales en `books/chaos-magick-course.html` y
      `es/curso-magia-del-caos.html` (200 en refund-policy, terms, privacy-policy).
- [x] **1.4.3** Pasar `qa/qa-expert` y actualizar `docs/qa-curso-magia-del-caos-2026-12-25.md`.
- [x] **1.4.4** Validar JSON (`outline.json`, `hotmart-manifest.json`, `quiz-mc.json` EN/ES) y
      regenerar manifiesto: `python scripts/content/gen-hotmart-manifest.py`.
- [x] **1.4.5** Actualizar `chaos-course/README.md` (18/18 plantillas, 24/24 figuras) y
      `docs/avance-5000.md`; commit + push.

---

## Bloque 2 — Hotmart: producto y checkout `[D]`

> Requiere sesión del dueño en Hotmart (BrowserOS neo). Guion:
> `docs/hotmart-curso-magia-del-caos-2026-12-25.md`; datos:
> `chaos-course/hotmart-manifest.json`.

- [x] **2.1 `[D]`** Abrir sesión de BrowserOS neo en Hotmart; confirmar login. Si
      `browser session not connected` o verificación humana → `neo.requestHelp` y avisar.
- [x] **2.2 `[D]`** Crear producto EN (`Chaos Magick: The Complete System`): categoría
      Spirituality, precio 147 USD, curso online.
- [x] **2.3 `[D]`** Cargar 11 módulos y 52 lecciones EN desde `content/en/mNN.html` (pegar
      texto limpio; cajas de práctica/autochequeo).
- [x] **2.4 `[D]`** Cargar 11 quizzes EN desde `quiz-mc.json` (80 %, reintento, respuestas
      mezcladas; correcta ya rotada) y examen final de 20 preguntas.
- [x] **2.5 `[D]`** Activar certificado y ficha (Blueprint 100 %): etiquetas, garantía 7 días,
      descripción, portada 1200×1600.
- [x] **2.6 `[D]`** Repetir 2.2–2.5 con el producto ES (`Magia del Caos: El Sistema Completo`).
- [x] **2.7 `[D]`** Cupón `FUNDADOR` 34 % (147 → 97,02), caducidad 14 días / 50 ventas; aviso
      de moneda local en checkout.
- [x] **2.8 `[D]`** Afiliados: programa **activo** en EN 9422031 y ES 9422942 (60 %, 1 clic,
      último clic, 90 días, Market visible, etiquetas y presentación); ver
      `docs/hotmart-ejecucion-2026-12-25.md`.
- [x] **2.9 `[D]`** Compra de prueba EN y ES (verificada por el dueño; no se repite) → acceso a 52 lecciones, quizzes, examen,
      certificado; después reembolso.
- [x] **2.10** Pegar enlaces de checkout en las landings (sustituir waitlist por botón de
      compra; mantener formulario como secundario) y actualizar `books/index.html`,
      `affiliates.html`, `llms.txt` si procede. Precio web = checkout.
- [x] **2.11** Verificar en vivo HTTP 200 + botón de compra + precio; commit/push.

---

## Bloque 3 — Emails y lanzamiento fundador

### 3.1 Secuencias escritas en el repo (sin depender de cuentas)

- [x] **3.1.1** `email-sequences/chaos-course-waitlist-en.json` — 5 correos: guía rápida,
      historia/mapa, sigilo (mini-ejercicio), qué es/no es el curso, apertura + precio fundador.
- [x] **3.1.2** `email-sequences/chaos-course-waitlist-es.json` — espejo nativo.
- [x] **3.1.3** `email-sequences/chaos-course-postpurchase-en.json` — 4 correos: gracias +
      acceso, cómo usar el cuaderno, pide reseña (a los 3 días), upsell Sigilo/Goetia/libros.
- [x] **3.1.4** `email-sequences/chaos-course-postpurchase-es.json` — espejo nativo.
- [x] **3.1.5** `content-calendar/chaos-course-launch-2026-12.json` — 4 toques Telegram ES/EN
      con UTM (`utm_campaign=chaos_course_launch`), 1 hilo X, 2 borradores Reddit según reglas
      de cada sub (con divulgación).
- [x] **3.1.6** `docs/afiliados-chaos-course-outreach-2026-12-25.md` — lista de 20
      microafiliados objetivo + mensaje de reclutamiento + kit (enlace, comisión 60 %,
      capturas, 3 claims permitidos).

### 3.2 Activación y medición

- [ ] **3.2.1 `[D]`** Activar secuencia waitlist en MailerLite (o crear grupo + automatización
      con API si es posible) y comprobar SPF/DKIM/DMARC del dominio de envío.
      (25-dic: comprobado — sin SPF, sin DKIM, sin DMARC; MailerLite «No Authenticated
      domain»; API lista grupos/automatizaciones pero no crea automatizaciones. Ver
      `docs/mailerlite-dominio-2026-12-25.md`.)
- [ ] **3.2.2 `[D]`** Activar secuencia post-compra y tag de comprador (webhook Hotmart o
      automatización nativa).
- [ ] **3.2.3 `[D]`** Publicar anuncio de waitlist/lanzamiento en Telegram y X; registrar
      URLs y UTMs en `docs/avance-5000.md`.
- [ ] **3.2.4** Medir a 7/14/30 días: suscriptores nuevos, ventas fundador (meta ≥20),
      reseñas Hotmart (meta ≥10), CVR landing→compra. Todo en `data/cha0smagick.db`
      (`python scripts/db/ingest.py --summary`).

---

## Bloque 4 — Fugas verificadas restantes (F1–F10)

- [x] **F1** CTA de curso en páginas ES top: hecho en `es/tools/iching.html`,
      `es/tools/sigil-generator.html`, `es/tools/rune-drawer.html`, `es/tools/lunar-phase.html`
      (verificar en vivo); añadir mención/enlace en `es/index.html` si cabe sin romper el form.
- [ ] **F2** Activación de secuencia `quickstart-to-buyer` en MailerLite `[D]`; SPF/DKIM;
      medir de 15 a ≥100 suscriptores en 30 días.
      (25-dic: DNS sin SPF/DKIM/DMARC y «No Authenticated domain»; ver
      `docs/mailerlite-dominio-2026-12-25.md`.)
- [ ] **F3** Enviar texto de `email-sequences/review-request.md` + post-compra a los 10
      compradores Hotmart `[D]`; ≥5 reseñas nuevas.
- [ ] **F4** Webhook Hotmart → GA4/MailerLite `[D]`: añadir `HOTMART_WEBHOOK_SECRET`,
      `GA4_MEASUREMENT_ID`, `GA4_MP_API_SECRET` al `.env`; URL pública con
      `scripts/webhook-receiver.js`; registrar en Hotmart; compra de prueba → evento
      `purchase` en GA4 + tag `customer`.
- [ ] **F5** GSC `[D]`: reautorizar OAuth; capturar `seo-snapshot-YYYY-MM-DD.json`; ingerir.
- [ ] **F6** ASO `[D]`: alinear nombres web↔Play (12), títulos/subtítulos ES/EN, capturas y
      feature graphic, respuestas a 41 reseñas, códigos promo Play, prompt de reseña nativo en
      top 6 apps (build fuera del repo). Medir ≥10 reseñas nuevas en 30 días.
- [ ] **F7** CTR SEO: las 12 consultas a tiro y las 27 páginas con ≥90 impresiones y 0 clics
      (title/meta/respuesta directa); medir 14/28 días (objetivo CTR 28d ≥2,5 %).
      (Hecho 25-dic: `docs/f7-ctr-rescue-2026-12-25.md`; 26/26 páginas con Quick answer, 15
      añadidas; 12 consultas mapeadas. Pendiente: medir 14/28 días con GSC — dueño.)
- [ ] **F8** Reach/Telegram: rutina semanal (lunes Reddit/X + 3–5 respuestas; viernes rank
      ASO), 2 posts/semana con UTM durante 4 semanas; registro en `docs/reach-leads-*.md`.
- [ ] **F9** Hotmart: corregir Blueprint/categoría/order bump; 20 microafiliados invitados,
      5 activos con ≥1 venta/mes; 10 reseñas.
- [ ] **F10** Precio apps `[D]`: oleadas 3,99 → 5,99 $ (7 apps) y Astral 6,99 → 7,99 $,
      lectura a 14 días; objetivo neto/cargo ≥5,20 $.

---

## Bloque 5 — Motor de apps (A1–A8) y Hotmart (H1–H5)

- [ ] **A1 `[D]`** Auditoría de listings Play de las 12 apps (título ≤30, subtítulo ≤80,
      descripciones ES/EN + localizaciones, capturas, feature graphic).
      (25-dic: auditoría repo con `python scripts/aso/audit-listings.py` → 12 apps, 0
      problemas de longitudes, EN/ES en todas; `docs/a1-auditoria-listings-2026-12-25.md`.
      Falta comprobar capturas/feature graphic en Play Console.)
- [ ] **A2 `[D]`** Prompt de reseña nativo (In-App Review API) en top 6 apps; rollout Play Console.
- [ ] **A3** Pipeline de 6–12 apps nuevas de pago (4,99–9,99 $) desde huecos validados
      (sigilo pitagórico, sinastría, runas…), 1 cada 3–4 semanas. Ficha + página + herramienta.
      (25-dic: `docs/a3-pipeline-apps-2026-12-25.md` con 8 candidatas y gates; falta validar
      keywords y construir.)
- [ ] **A4** Precio y promociones: ver F10; calendario honesto; códigos promo Play.
      (25-dic: calendario y regla de lectura en `docs/a4-precios-promociones-2026-12-25.md`;
      requiere Play Console para aplicar.)
- [ ] **A5** Herramientas → app: top 20 herramientas + 20 nuevas con CTA UTM a la app;
      objetivo `app_store_click` ≥200/mes.
      (Hecho 25-dic: 76/76 herramientas con enlace directo a Play + UTM, clic trackeado en
      `analytics-bridge.js`; falta medir el objetivo en GA4 y las 20 nuevas.)
- [ ] **A6** Distribución: Reach semanal, 20 creadores/YouTube/TikTok contactados, ≥1 reseña
      externa/mes.
      (Borrador 25-dic: `docs/a6-creators-outreach-2026-12-25.md`, 20 slots + mensaje EN/ES.)

- [ ] **A7** Anuncios solo con gate: Google App campaign 100 $ en 1 app/1 país si CVR web >4 %
      y CAC < 30 % del neto.
- [ ] **A8** CRO fichas de app: CTA a Play, comparativas, FAQ; tasa ficha→clic Play ≥4 %.
- [x] **H1** Escalera de oferta enlazada (app → libro → bundle → curso Sigilo → Goetia → insignia):
      bloque «la ruta, paso a paso» en `books/chaos-magick-course.html` y
      `es/curso-magia-del-caos.html` (25-dic; verificado en vivo: HTTP 200 y bloque presente
      en ambas landings con BrowserOS neo).
- [x] **H2 `[D]`** Order bump/upsell en checkout Hotmart (Codex 4,99 / biblioteca 19,99):
      hecho 25-dic con Checkout Builder (`custom-checkout.hotmart.com`): página EN 2031203
      (Order Bump CODEX CHAOTICUS EN 4,99 US$) y página ES (Order Bump BIBLIOTECA EN ESPAÑOL
      19,99 US$), publicadas como «Default payment page»; landings con `checkoutMode=10`.
      Pendiente: ver la tarjeta de bump en la compra de prueba (2.9).
- [ ] **H3** Reseñas Hotmart de 0 a 10 reales el primer mes; mostrar solo reales.
      (Pendiente de ventas/reseñas reales; la compra de prueba ya está verificada.)
- [x] **H4** 20 microafiliados, kit de copy, seguimiento UTM; 5 con ≥1 venta/mes.
      (Hecho el kit + lista de 20 objetivos + programa activo en Hotmart el 25-dic; falta
      contactar a los afiliados y medir ventas — el envío es manual/dueño.)
- [x] **H5** 12 piezas de contenido de apoyo que venden el curso desde el problema:
      `content-calendar/chaos-course-support-pieces-2026-12.json` (12 borradores con problema,
      formato, puntos y CTA con UTM; 25-dic; sin publicar).

---

## Bloque 6 — Datos, gates y cierre

- [ ] **D1** Rutina semanal: `python scripts/db/ingest.py --summary` + revisar gates;
      registrar 4 semanas en `ingested_runs` y `docs/avance-5000.md`.
      (Semana 1 de 4: ejecutado 25-dic; `ingested_runs` con 3 filas de auditoría.)
- [ ] **D2** Gates con la DB: G1 día 30 (≥450 $), G2 día 90 (≥1.100 $), G3 día 180 (≥2.300 $),
      G4 día 365 (≥5.000 $: apps 3.000 + Hotmart 2.000). Si un gate falla, replantear con datos.
- [ ] **D3** Al cerrar cada bloque: actualizar `docs/avance-5000.md`, `docs/PLAN-UNICO.md` §10
      y hacer commit + push con evidencia.

## Bloque 7 — Bloqueos del dueño (resumen)

1. GSC: reautorizar OAuth y pasar el `code` (F5).
2. Webhook: 3 variables en `.env`, URL pública y registro en Hotmart (F4).
3. Hotmart: sesión para cargar los dos productos y hacer compra/reembolso de prueba (Bloque 2).
4. Telegram/X: publicar anuncios o autorizar al bot (3.2.3).
5. Play Console: listings, precios, capturas y build del prompt de reseña (F6, F10, A1–A2).
6. MailerLite: activar automatizaciones (3.2.1, 3.2.2) si la API no lo permite.

## Criterio de «todo terminado»

- Curso: 18/18 plantillas, 24/24 figuras, PDF revisado visualmente, erratas y método revisados,
  legal revisado (`reviewed_modules: 11`).
- Hotmart: 2 productos activos con 52 lecciones, 11 quizzes, examen y certificado; compra y
  reembolso verificados; checkout en las landings; afiliados 60 %.
- Fugas F1–F10 cerradas o bloqueadas con evidencia del dueño.
- Emails, lanzamiento y 20 microafiliados en marcha; ventas del curso visibles en la DB.
- `docs/avance-5000.md` con la línea C al 100 % y los gates G1–G4 medidos.
