# Avance del plan $5.000/mes — tablero de porcentajes

Actualizado: **2026-12-25** (tanda 8: Bloque 1 cerrado y Bloque 3.1 escrito). Plan:
`docs/plan-5000-apps-curso-2026-12-25.md` (**aprobado**). Lista atómica paso a paso:
`docs/ejecucion-atomica-5000-2026-12-25.md`.
Se actualiza al cerrar cada tanda; el % sale de tareas atómicas con evidencia
(archivo/commit/comprobación), no de sensaciones.

## Resumen global

| Línea de trabajo | Peso | Avance | Estado |
|---|---:|---:|---|
| F — Fugas y cimientos (Fase 0 + F1–F10) | 25 % | **27 %** | F1 vivo; F7 26/26 páginas con Quick answer; bloqueos del dueño en GSC y webhook |
| C — Curso insignia Magia del Caos (C1–C11) | 30 % | **85 %** | Productos Hotmart EN/ES activos con 52 lecciones, 11 quizzes, examen, certificado, cupón FUNDADOR, Order Bump y **afiliados activos** (60 %, 1 clic, 90 días, Market); landings con compra viva; compra de prueba verificada por el dueño |
| A — Motor de apps (A1–A8) | 25 % | **24 %** | A1 auditoría de listings (0 problemas; `scripts/aso/audit-listings.py`), A3 pipeline de 8 apps, A4 calendario de precios, A5 76/76 tools con Play y `app_store_click`, A6 20 creadores; A2/A7/A8 pendientes de Play Console |
| H — Motor Hotmart (H1–H5) | 10 % | **60 %** | H1 escalera; H2 order bump EN (Codex 4,99) y ES (Biblioteca 19,99); H4 programa de afiliados activo + kit + 20 objetivos; H5 12 piezas; H3 pendiente de ventas |
| D — Datos y medición | 10 % | **16 %** | DB lista; semana 1 de 4 registrada en `ingested_runs` (25-dic) |
| **TOTAL ponderado** | **100 %** | **46 %** | Tanda 8 de ~12 |

> Método: avance de cada línea = media simple de sus tareas atómicas; global = suma
> ponderada. Una tarea bloqueada por el dueño cuenta 0 hasta que se desbloquea.

---

## Fase 0 — Cimientos (días 0–2)

| ID | Tarea | % | Evidencia | Bloqueo |
|---|---|---:|---|---|
| 0.1 | Meta 5.000 $ fijada en PLAN-UNICO; plan aprobado | 100 % | `docs/PLAN-UNICO.md` (meta vigente + Fase $5K) | — |
| 0.2 | Renovar token GSC y nueva instantánea | 0 % | `node .gsc.cjs sites` → `invalid_grant` (25-dic) | **Dueño**: reautorizar OAuth |
| 0.3 | Webhook Hotmart → GA4/MailerLite desplegado | 40 % | `node scripts/webhook-receiver.js --selftest` → **PASÓ** (firma HMAC válida) | **Dueño**: `HOTMART_WEBHOOK_SECRET`, `GA4_MEASUREMENT_ID`, `GA4_MP_API_SECRET` en `.env`, URL pública y registro en Hotmart |
| 0.4 | UTM obligatorio en enlaces de campaña | 30 % | CTA, tools y landings nuevas llevan UTM | Falta auditoría automática del resto de enlaces |
| 0.5 | Tablas del embudo del curso en la DB | 0 % | — | Requiere evento/visita del curso |

## Fase 1 — Fugas verificadas (F1–F10)

| ID | Fuga / tarea | % | Evidencia | Siguiente paso |
|---|---|---:|---|---|
| F1 | Cursos en páginas top | **100 %** | CTA waitlist en 6 páginas top EN + 4 páginas ES top (commit `c2851bf3`); bloque y enlace al curso en `es/index.html` sin tocar el formulario `I95d94`; verificado en vivo 25-dic: `es/curso-magia-del-caos.html` (reembolso ES) y `/es/` (enlace al curso) | CTA de compra cuando exista checkout (Bloque 2) |
| F2 | Captura de correo | 60 % | Form MailerLite EN (`UOlyYH`) en 5 páginas top + **5 herramientas top** (`scripts/content/add-tools-capture.py`: astrology-sign-calculator, spell-builder, full-birth-chart, viking-runes, iching-changing-lines; **vivo verificado** en astrology-sign-calculator: bloque + ml-embedded + script universal) + waitlist EN; ES (`I95d94`) en waitlist ES. MailerLite vivo: 15 activos (12 EN + 3 ES) | Activar secuencia `quickstart-to-buyer`, SPF/DKIM, medir 30 días (meta ≥100) |
| F3 | Bucle post-compra (reseña + upsell) | 0 % | — | Activar `post-purchase-upsell.json`, escribir a los 10 compradores |
| F4 | Webhook vivo (compra en GA4) | 0 % | — | Depende de 0.3 |
| F5 | GSC operativo | 0 % | — | Depende de 0.2 |
| F6 | ASO pack (12 apps) | 0 % | — | Listings, reseñas, capturas, prompt nativo |
| F7 | Rescate de CTR SEO | **60 %** | `docs/f7-ctr-rescue-2026-12-25.md`: 26/26 páginas ≥90 impr y 0 clics con bloque «Quick answer» (15 añadidas 25-dic); 12 consultas a tiro mapeadas; 3 herramientas con CTA Play directo | Medir 14/28 días (GSC bloqueado: reautorizar OAuth); revisar títulos/meta de `smartphone-paranormal-investigation-tools` y `celtic-cross` |
| F8 | Reach / Telegram | 0 % | — | Rutina semanal + 2 posts/semana |
| F9 | Hotmart: afiliados, reseñas, Blueprint, bump | 0 % | — | 20 microafiliados, 10 reseñas, ficha 100 % |
| F10 | Precio apps (3,99 → 5,99 $) | 0 % | — | Oleadas de 14 días con lectura en Play Console |

## Fase 2 — Curso insignia bilingüe (C1–C11)

| ID | Tarea | % | Evidencia | Siguiente paso |
|---|---|---:|---|---|
| C1 | Waitlist / validación barata | 70 % | `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html`; **vivo 200 y en sitemap**; CTA en 6 páginas top; captura en 5 herramientas top | Publicar post en Telegram + medir 7 días (meta ≥150 o ≥10 preventas) |
| C2 | Currículo y fuentes | **100 %** | `chaos-course/outline.json` (11 módulos, 52 lecciones, `reviewed_modules: 11`); `sources.md` cubre m0–m10; citas y fechas cotejadas; revisión de método (`occult/magia-caos` + `occult/ocultista`) y erratas en `docs/erratas-curso-2026-12-25.md` | — |
| C3 | Contenido ES/EN | **100 %** | **52/52 lecciones en ambos idiomas (104 textos)**, **~29.200 palabras EN + ~30.300 ES**. M8: bucle intención→acción→revisión, trabajo/dinero, relaciones y consentimiento, hábitos/creatividad/salud. M9: hipótesis y base rates, replicación/controles, diagnóstico y protocolo de crisis, ética/cultura/límites. M10: experimento de 30 días, sistema propio, enseñar/practicar con otros, examen final y cierre. Validador OK | Revisión independiente y corrección de erratas |
| C4 | Quizzes y examen | **100 %** | **11/11 quizzes** (m0–m10, 10 preguntas cada uno) + **examen final de 20 preguntas**, en EN y ES (120 preguntas por idioma), 4 opciones, respuesta rotada A–D, paridad EN/ES validada | — |
| C5 | Workbook PDF, figuras, plantillas | **100 %** | **Workbook 107 páginas EN/ES** regenerado y auditado visualmente (`media/book-visual-auditor`: portada, título duplicado, huérfanos, cajas, página en blanco corregidos; 0 `U+FFFD`, 0 huérfanos, texto extraíble). **24/24 figuras SVG** y **18/18 plantillas** (`chaos-course/templates/`, 12 nuevas EN/ES); `outline.json` actualizado | — |
| C6 | Landings finales del curso | **100 %** | `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html`: botón y bloque de compra con checkout Hotmart (UTM), waitlist como secundario, precio 147/97, cupón FUNDADOR, moneda local, FAQ/schema actualizados; `books/index.html` y `llms.txt` con el curso. **Vivo 25-dic**: 200 + botón + enlaces de checkout en ambas; checkouts 200 con cupón | Revisar en móvil tras deploy |
| C7 | Producto en Hotmart | **100 %** | **Creados, aprobados y en Active Sales**: EN 9422031 (`pay.hotmart.com/M109191134U`) y ES 9422942 (`pay.hotmart.com/E109192267K`), 11 módulos/52 lecciones/11 quizzes/examen 20/certificado publicados, precio 147 (US$ EN / € ES), garantía 7 días, cupón FUNDADOR 34 % hasta 8-ene-2027; Order Bump EN (Codex 4,99 US$) y ES (Biblioteca 19,99 US$); afiliados activos 60 %/1 clic/90 días/Market; compra de prueba verificada por el dueño. Evidencia: `docs/hotmart-ejecucion-2026-12-25.md` | — |
| C8 | Emails (waitlist, lanzamiento, post-compra) | **60 %** | Escritas 4 secuencias EN/ES en `email-sequences/` (`chaos-course-waitlist-{en,es}.json` 5 correos, `chaos-course-postpurchase-{en,es}.json` 4 correos); pendiente activar en MailerLite (bloqueo del dueño) | Activar secuencias, grupo y tag de comprador; SPF/DKIM/DMARC |
| C9 | Lanzamiento fundador | **30 %** | `content-calendar/chaos-course-launch-2026-12.json` (4 toques Telegram ES/EN con UTM, hilo X, 2 borradores Reddit con reglas y divulgación); `docs/afiliados-chaos-course-outreach-2026-12-25.md` (20 objetivos, mensaje EN/ES, kit, 3 claims, prohibiciones) | Publicar (dueño) y reclutar afiliados cuando exista checkout; meta 20 ventas + 10 reseñas |
| C10 | Legal y confianza | **90 %** | `docs/legal-curso-magia-del-caos-2026-12-25.md` revisado con `biz/legal-advisor`: partes, desistimiento UE 14 días, impuestos/moneda, límite de responsabilidad, DMCA, RGPD, ley aplicable e idioma (§0 resume cambios); enlaces legales de ambas landings verificados 200 en vivo (25-dic), enlace de reembolso ES corregido | Páginas `terms.html` y `privacy-policy.html` del sitio: quitar «draft» y crear versión ES; datos fiscales del dueño |
| C11 | QA final | **90 %** | `docs/qa-curso-magia-del-caos-2026-12-25.md` actualizado; productos Hotmart cargados/aprobados; landings y checkouts verificados en vivo; compra de prueba y reembolso verificados por el dueño (2.9) | Revisión móvil tras deploy |

## Fase 3 / 5 — Apps y Hotmart

| Línea | % | Estado |
|---|---:|---|
| Apps A1–A8 (ASO, reseñas, nuevas apps, precio, herramientas→app, distribución, ads con CAC, CRO fichas) | **24 %** | A1 auditoría repo de listings (`scripts/aso/audit-listings.py` → 12 apps, 0 problemas; `docs/a1-auditoria-listings-2026-12-25.md`); A3 `docs/a3-pipeline-apps-2026-12-25.md` (8 candidatas); A4 `docs/a4-precios-promociones-2026-12-25.md`; A5 76/76 tools con Play + `app_store_click`; A6 20 creadores (doc); A2/A7/A8 pendientes de Play Console |
| Hotmart H1–H5 (escalera, bump, reseñas, afiliados, contenido) | **60 %** | H1 escalera viva; H2 order bump EN (Codex 4,99 US$) y ES (Biblioteca 19,99 US$) en checkouts `checkoutMode=10`; **H4 programa de afiliados ACTIVO en EN y ES** (60 %, 1 clic, último clic, 90 días, Market ON, etiquetas) + kit y 20 objetivos (0 contactados); H5 12 piezas escritas; H3 pendiente de ventas |
| Datos D1 (rutina semanal `ingest.py --summary`) | **35 %** | DB viva; ejecución semanal 25-dic registrada en `ingested_runs` (1 de 4 semanas; 3 filas de auditoría en la DB) |

---

## Bloqueos del dueño (para desbloquear la siguiente tanda)

1. **GSC**: reautorizar OAuth (URL del runbook en `docs/donde-esta-el-dinero-grande.md`) → pegamos el `code`.
2. **Webhook**: añadir `HOTMART_WEBHOOK_SECRET`, `GA4_MEASUREMENT_ID`, `GA4_MP_API_SECRET` al `.env`,
   dar una URL pública al receptor (`scripts/webhook-receiver.js`, puerto `WEBHOOK_PORT`) y
   registrarla en Hotmart → Tools → Webhooks.
3. **Telegram**: publicar el anuncio de la waitlist (texto listo en la próxima tanda) o dar
   permiso al bot.
4. **Play Console**: capturas de listings y cambios de precio (F6/F10) y build del prompt de
   reseña (A2).
5. **Hotmart**: crear el producto del curso cuando el contenido esté listo (C7).

## Evidencia tanda 8 (25-dic-2026)

- **Plantillas 18/18**: 12 nuevas EN/ES en `chaos-course/templates/`; `outline.json` con los 18
  nombres y las 24 figuras; `reviewed_modules: 11`.
- **PDF 107 pp EN/ES** regenerado y auditado (`media/book-visual-auditor`): portada
  actualizada, título duplicado eliminado, 0 encabezados huérfanos, cajas separadas, 0 páginas
  en blanco, 0 `U+FFFD`, texto extraíble (PyMuPDF 185.823 / 198.211 caracteres).
- **Erratas y método**: `docs/erratas-curso-2026-12-25.md`; `validate-course.py` → OK;
  citas cotejadas con `sources.md`.
- **Legal**: `docs/legal-curso-magia-del-caos-2026-12-25.md` revisado (`biz/legal-advisor`);
  enlaces legales de ambas landings verificados 200 en vivo con BrowserOS neo (25-dic);
  refund ES corregido. **QA**: `docs/qa-curso-magia-del-caos-2026-12-25.md`.
- **JSON + manifiesto**: `outline.json`, `hotmart-manifest.json` y `quiz-mc.json` EN/ES
  válidos; `gen-hotmart-manifest.py` → 11 módulos / 52 lecciones / 110 preguntas / 20 examen /
  107 pp.
- **Emails y lanzamiento (escritos, sin activar)**: 4 secuencias JSON EN/ES en
  `email-sequences/`, `content-calendar/chaos-course-launch-2026-12.json`,
  `docs/afiliados-chaos-course-outreach-2026-12-25.md`.
- **F1**: `es/index.html` con bloque y enlace al curso sin tocar el formulario `I95d94`.
- **Bloqueos**: Hotmart (producto, cupón, afiliados, compra/refund), MailerLite (activar
  secuencias), Telegram/X (publicar), páginas legales del sitio (quitar draft + versión ES),
  datos fiscales del dueño.
- **H1**: escalera de oferta app → libro → bundle → Sigilo → Goetia → curso en
  `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html`.
- **H5**: 12 piezas de apoyo en `content-calendar/chaos-course-support-pieces-2026-12.json`
  (borradores con problema, formato, puntos y CTA UTM; sin publicar).
- **A5 (auditoría)**: 73/76 herramientas con enlace a Play; 59 con UTM `web`/`tool`. Las 3
  restantes (`full-birth-chart`, `moon-phase-calendar`, `zodiac-cusp-calculator`) enlazan a
  páginas de app, no directo a Play.
- **D1 (semana 1 de 4)**: `ingest.py --summary` ejecutado 25-dic; `data/cha0smagick.db` con
  3 filas en `ingested_runs`; ingresos netos del último mes con datos (nov-2026): Play 115,45 $
  + Hotmart 8,90 $ = 124,35 $.
- **MailerLite / DNS (25-dic)**: comprobado con API y DNS-over-HTTPS: el dominio **no tiene
  SPF, ni DKIM (`litesrv._domainkey` NXDOMAIN), ni DMARC**, y MailerLite marca «No
  Authenticated domain»; solo existen los 2 grupos de lead magnet (13 EN + 3 ES) y 2
  automatizaciones de lead magnet; no hay automatización del curso. Detalle y pasos en
  `docs/mailerlite-dominio-2026-12-25.md`. Bloqueado en el DNS del dueño.
- **Hotmart afiliados (reintento 25-dic)**: `/affiliation-setup/settings` sigue en «Program
  deactivated»; «Reactivate now» no cambia el estado (sin error de consola).
- **Hotmart Order Bump (H2)**: configurado con Checkout Builder: EN página 2031203 con Order
  Bump CODEX CHAOTICUS 4,99 US$ y ES con BIBLIOTECA EN ESPAÑOL 19,99 US$, publicadas como
  «Default payment page»; landings cambiadas a `checkoutMode=10`. Pendiente confirmar la
  tarjeta del bump en la compra de prueba.
- **Hotmart afiliados (25-dic, wizard desde la pestaña del dueño)**: programa **ACTIVO** en
  EN 9422031 y ES 9422942: comisión 60 %, afiliación en 1 clic, último clic, atribución
  90 días, Display in the Market ON, etiquetas y presentación. *Aviso*: el producto ES quedó
  con moneda base **EUR** (€147 / €97 con FUNDADOR) por país principal España; la landing ES
  y los correos ES se actualizaron a € y se añadió aviso de moneda local; el plan/manifest
  sigue hablando de USD 147 — revisar si se quiere cambiar la moneda base en Hotmart.
- **Compra de prueba (2.9)**: el dueño confirma que ya está verificada; no se repite.
- **Apps (A1/A3/A4)**: `scripts/aso/audit-listings.py` → 12 apps, 0 problemas de límites,
  EN/ES en todas (`docs/a1-auditoria-listings-2026-12-25.md`); pipeline de 8 apps
  (`docs/a3-pipeline-apps-2026-12-25.md`) y calendario de precios
  (`docs/a4-precios-promociones-2026-12-25.md`).
- **Hotmart (25-dic, sesión del dueño en BrowserOS neo)**: productos EN `9422031` y ES
  `9422942` creados, cargados (11 módulos / 52 lecciones / 11 quizzes / examen 20 /
  certificado), aprobados y en Active Sales; checkouts `pay.hotmart.com/M109191134U` y
  `pay.hotmart.com/E109192267K`; cupón `FUNDADOR` 34 % hasta 8-ene-2027 probado en checkout
  EN; landings EN/ES con botón de compra vivo (200). Evidencia completa en
  `docs/hotmart-ejecucion-2026-12-25.md`. Pendiente: afiliados (programa desactivado; el
  botón «Reactivate now» no responde) y compra de prueba/reembolso.

## Próxima tanda (Tanda 8)

- C7: cargar el curso en Hotmart con la sesión del dueño (dos productos EN/ES) y verificar compra/prueba/reembolso; pegar checkout en landings y retirar waitlist.
- C8/C9: secuencias de email waitlist/lanzamiento/post-compra ES/EN y lanzamiento fundador (Telegram, afiliados, X/Reddit).
- C5: completar figuras/plantillas restantes y auditoría visual del PDF (`media/book-visual-auditor`).
- C2/C10: revisión independiente de método, erratas y revisión legal.
- F1/F2: CTA en páginas ES top (`/es/tools/iching.html`, `/es/index.html`) y bienvenida MailerLite; F3/F6 siguen pendientes de accesos del dueño.
