# Avance del plan $5.000/mes — tablero de porcentajes

Actualizado: **2026-12-25** (tanda 3). Plan: `docs/plan-5000-apps-curso-2026-12-25.md`
(**aprobado**). Se actualiza al cerrar cada tanda; el % sale de tareas atómicas con
evidencia (archivo/commit/comprobación), no de sensaciones.

## Resumen global

| Línea de trabajo | Peso | Avance | Estado |
|---|---:|---:|---|
| F — Fugas y cimientos (Fase 0 + F1–F10) | 25 % | **18 %** | En marcha; bloqueos del dueño en GSC y webhook |
| C — Curso insignia Magia del Caos (C1–C11) | 30 % | **21 %** | Módulos 0–3 escritos ES/EN + quizzes + fuentes |
| A — Motor de apps (A1–A8) | 25 % | **0 %** | Pendiente Play Console |
| H — Motor Hotmart (H1–H5) | 10 % | **0 %** | Pendiente |
| D — Datos y medición | 10 % | **13 %** | DB lista; rutina sin registrar |
| **TOTAL ponderado** | **100 %** | **12 %** | Tanda 3 de ~12 |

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
| F1 | Cursos en páginas top | 40 % | Bloque CTA waitlist en 6 páginas top EN (`scripts/content/add-waitlist-cta.py`), vivo en `how-to-charge-sigil-correctly` | CTA del curso final cuando abra; páginas ES top |
| F2 | Captura de correo | 60 % | Form MailerLite EN (`UOlyYH`) en 5 páginas top + **5 herramientas top** (`scripts/content/add-tools-capture.py`: astrology-sign-calculator, spell-builder, full-birth-chart, viking-runes, iching-changing-lines; **vivo verificado** en astrology-sign-calculator: bloque + ml-embedded + script universal) + waitlist EN; ES (`I95d94`) en waitlist ES. MailerLite vivo: 15 activos (12 EN + 3 ES) | Activar secuencia `quickstart-to-buyer`, SPF/DKIM, medir 30 días (meta ≥100) |
| F3 | Bucle post-compra (reseña + upsell) | 0 % | — | Activar `post-purchase-upsell.json`, escribir a los 10 compradores |
| F4 | Webhook vivo (compra en GA4) | 0 % | — | Depende de 0.3 |
| F5 | GSC operativo | 0 % | — | Depende de 0.2 |
| F6 | ASO pack (12 apps) | 0 % | — | Listings, reseñas, capturas, prompt nativo |
| F7 | Rescate de CTR SEO | 0 % | — | 12 consultas a tiro + 27 páginas con 0 clics |
| F8 | Reach / Telegram | 0 % | — | Rutina semanal + 2 posts/semana |
| F9 | Hotmart: afiliados, reseñas, Blueprint, bump | 0 % | — | 20 microafiliados, 10 reseñas, ficha 100 % |
| F10 | Precio apps (3,99 → 5,99 $) | 0 % | — | Oleadas de 14 días con lectura en Play Console |

## Fase 2 — Curso insignia bilingüe (C1–C11)

| ID | Tarea | % | Evidencia | Siguiente paso |
|---|---|---:|---|---|
| C1 | Waitlist / validación barata | 70 % | `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html`; **vivo 200 y en sitemap**; CTA en 6 páginas top; captura en 5 herramientas top | Publicar post en Telegram + medir 7 días (meta ≥150 o ≥10 preventas) |
| C2 | Currículo y fuentes | 92 % | `chaos-course/outline.json` (11 módulos, 52 lecciones); `chaos-course/sources.md`: bibliografía primaria, académica y psicológica + mapa de afirmaciones (documentado / modelo / evidencia / conjetura); precisión histórica anotada (IOT 1976–77 vs 1978; «ocho actos» varían) | Revisión independiente de método (occult/magia-caos) y tanda de erratas |
| C3 | Contenido ES/EN | **38 %** | **Módulos 0–3 completos en ambos idiomas: 20/52 lecciones (40 textos)**, ~12.300 palabras EN + ~12.800 ES. M2: frase, reducción, rosa/rueda, 6 alfabetos, kamea, shoaling y 10 fallos. M3: operaciones, inhibitoria/excitatoria, respiración, tambor/movimiento, gnosis sexual (adultos), dosis y cierre. Validador OK | Módulos 4 y 5 (10 lecciones × 2) |
| C4 | Quizzes y examen | **33 %** | Quizzes m0–m3 EN/ES: 4/11, 40 preguntas por idioma, 4 opciones, respuesta rotada A–D, paridad EN/ES; distribuida A/B/C/D en los 4 | Quizzes m4 y m5; examen final |
| C5 | Workbook PDF, figuras, plantillas | 0 % | — | `scripts/build-chaos-course-pdf.py` |
| C6 | Landings finales del curso | 0 % | — | Sustituir waitlist por venta cuando esté completo |
| C7 | Producto en Hotmart | 0 % | — | Producto, 52 lecciones, quizzes, certificado, afiliados 60 % |
| C8 | Emails (waitlist, lanzamiento, post-compra) | 0 % | — | Secuencias ES/EN en MailerLite |
| C9 | Lanzamiento fundador | 0 % | — | 20 ventas + 10 reseñas |
| C10 | Legal y confianza | 0 % | — | Términos, reembolso, disclaimer |
| C11 | QA final | 0 % | — | Compra y reembolso de prueba |

## Fase 3 / 5 — Apps y Hotmart

| Línea | % | Estado |
|---|---:|---|
| Apps A1–A8 (ASO, reseñas, nuevas apps, precio, herramientas→app, distribución, ads con CAC, CRO fichas) | 0 % | Pendiente de desbloquear Play Console/ASO |
| Hotmart H1–H5 (escalera, bump, reseñas, afiliados, contenido) | 0 % | Pendiente |
| Datos D1 (rutina semanal `ingest.py --summary`) | 25 % | DB viva y verificada; falta registrar 4 semanas |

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

## Próxima tanda (Tanda 4)

- C3: módulos 4 y 5 ES/EN (carga/lanzamiento/banishing y servidores/egreggores; 10 lecciones × 2 idiomas).
- C4: quizzes m4 y m5 ES/EN.
- C5: esqueleto del workbook PDF (`scripts/build-chaos-course-pdf.py`) con módulos 0–3 y figuras.
- F3: preparar secuencia post-compra y texto de reseña (sin enviar aún si falta el dueño).
- F2: secuencia de bienvenida en MailerLite (API) y comprobación de SPF/DKIM.
- F1: CTA en páginas ES top (`/es/tools/iching.html`, `/es/index.html`).
