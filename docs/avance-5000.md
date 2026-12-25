# Avance del plan $5.000/mes — tablero de porcentajes

Actualizado: **2026-12-25** (tanda 8, en curso). Plan: `docs/plan-5000-apps-curso-2026-12-25.md`
(**aprobado**). Lista atómica paso a paso: `docs/ejecucion-atomica-5000-2026-12-25.md`.
Se actualiza al cerrar cada tanda; el % sale de tareas atómicas con evidencia
(archivo/commit/comprobación), no de sensaciones.

## Resumen global

| Línea de trabajo | Peso | Avance | Estado |
|---|---:|---:|---|
| F — Fugas y cimientos (Fase 0 + F1–F10) | 25 % | **18 %** | En marcha; bloqueos del dueño en GSC y webhook |
| C — Curso insignia Magia del Caos (C1–C11) | 30 % | **60 %** | 24/24 figuras; plantillas 6/18; resto según lista atómica |
| A — Motor de apps (A1–A8) | 25 % | **0 %** | Pendiente Play Console |
| H — Motor Hotmart (H1–H5) | 10 % | **0 %** | Pendiente |
| D — Datos y medición | 10 % | **13 %** | DB lista; rutina sin registrar |
| **TOTAL ponderado** | **100 %** | **24 %** | Tanda 8 de ~12 |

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
| C2 | Currículo y fuentes | **95 %** | `chaos-course/outline.json` (11 módulos, 52 lecciones); `chaos-course/sources.md` cubre m0–m10; añadidas Jung 1952, Wegner 2002 y Harkin et al. 2016; precisión histórica anotada | Revisión independiente de método (occult/magia-caos) y tanda de erratas |
| C3 | Contenido ES/EN | **100 %** | **52/52 lecciones en ambos idiomas (104 textos)**, **~29.200 palabras EN + ~30.300 ES**. M8: bucle intención→acción→revisión, trabajo/dinero, relaciones y consentimiento, hábitos/creatividad/salud. M9: hipótesis y base rates, replicación/controles, diagnóstico y protocolo de crisis, ética/cultura/límites. M10: experimento de 30 días, sistema propio, enseñar/practicar con otros, examen final y cierre. Validador OK | Revisión independiente y corrección de erratas |
| C4 | Quizzes y examen | **100 %** | **11/11 quizzes** (m0–m10, 10 preguntas cada uno) + **examen final de 20 preguntas**, en EN y ES (120 preguntas por idioma), 4 opciones, respuesta rotada A–D, paridad EN/ES validada | — |
| C5 | Workbook PDF, figuras, plantillas | **80 %** | **Workbook completo: 107 páginas por idioma** (módulos 0–10), verificado. **24/24 figuras SVG** (`scripts/content/gen-chaos-figures.py`) y **6/18 plantillas** | Completar 12 plantillas y auditoría visual final |
| C6 | Landings finales del curso | **75 %** | `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html` actualizadas a landing de venta completa: programa de 11 módulos, 52 lecciones, qué incluye, evidencia, para quién, FAQ, precio 147/97, schema Course+FAQ, hreflang, enlaces legales. **Verificado en vivo 25-dic (200 y contenido nuevo en ambas)** | Sustituir waitlist por checkout cuando Hotmart esté activo |
| C7 | Producto en Hotmart | **35 %** | `chaos-course/hotmart-manifest.json` (11 módulos/52 lecciones/11 quizzes/examen 20) + guion `docs/hotmart-curso-magia-del-caos-2026-12-25.md` (2 productos EN/ES, precio, cupón FUNDADOR, afiliados 60 %, Blueprint, verificación) | **Dueño**: abrir sesión de Hotmart y cargar; después compra/prueba y reembolso |
| C8 | Emails (waitlist, lanzamiento, post-compra) | 0 % | — | Secuencias ES/EN en MailerLite |
| C9 | Lanzamiento fundador | 0 % | — | 20 ventas + 10 reseñas |
| C10 | Legal y confianza | **60 %** | Borrador `docs/legal-curso-magia-del-caos-2026-12-25.md` (términos, descargo ES/EN, precio, garantía 7 días, licencia, afiliados, privacidad) + enlaces legales en las landings | Revisión con `biz/legal-advisor` y enlace desde ficha Hotmart |
| C11 | QA final | **40 %** | Checklist `docs/qa-curso-magia-del-caos-2026-12-25.md` (contenido, PDF, landings, Hotmart, legal, emails, criterio «listo para vender») | Ejecutar QA de compra/reembolso cuando exista producto |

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

## Próxima tanda (Tanda 8)

- C7: cargar el curso en Hotmart con la sesión del dueño (dos productos EN/ES) y verificar compra/prueba/reembolso; pegar checkout en landings y retirar waitlist.
- C8/C9: secuencias de email waitlist/lanzamiento/post-compra ES/EN y lanzamiento fundador (Telegram, afiliados, X/Reddit).
- C5: completar figuras/plantillas restantes y auditoría visual del PDF (`media/book-visual-auditor`).
- C2/C10: revisión independiente de método, erratas y revisión legal.
- F1/F2: CTA en páginas ES top (`/es/tools/iching.html`, `/es/index.html`) y bienvenida MailerLite; F3/F6 siguen pendientes de accesos del dueño.
