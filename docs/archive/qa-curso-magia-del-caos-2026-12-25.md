# QA — Magia del Caos: El Sistema Completo (borrador 25-dic-2026)

Checklist de aceptación antes de abrir ventas en Hotmart. Cada punto se marca con evidencia
(comando, archivo, URL o fecha).

## 1. Contenido (repo)

- [x] `python scripts/content/validate-course.py` → `OK: curso valido` (25-dic, tras añadir
      plantillas y actualizar `outline.json`).
  - 11 módulos, 52 lecciones por idioma, 104 textos, paridad EN/ES.
  - 11 quizzes de 10 preguntas + examen final de 20; 4 opciones; respuesta rotada A–D;
    paridad EN/ES; 0 `U+FFFD`.
- [x] Cada lección ≥ 250 palabras (media ~550–650; total ~29.200 EN / ~30.300 ES).
- [x] `chaos-course/sources.md` con bibliografía primaria, académica y psicológica + mapa de
      afirmaciones (documentado / modelo / evidencia / conjetura).
- [x] **Revisión independiente de método** (occult/magia-caos + occult/ocultista): hecha;
      `reviewed_modules: 11` en `outline.json`; detalle en `docs/erratas-curso-2026-12-25.md`.
- [x] **Erratas y citas**: pasada con `qa/ai-writing-auditor` y cotejo contra `sources.md`
      (25-dic); correcciones y comprobaciones en `docs/erratas-curso-2026-12-25.md`.
- [x] Plantillas 18/18 (`chaos-course/templates/`, 12 nuevas EN/ES); `outline.json` →
      `templates` con los 18 nombres.
- [x] Figuras 24/24 (`chaos-course/figures/`, 24 SVG); `outline.json` → `figures` con los
      24 nombres.

## 2. Workbook PDF

- [x] `python scripts/build-chaos-course-pdf.py` → `CHAOS-MAGICK-WORKBOOK-EN.pdf` y
      `-ES.pdf`, **107 páginas** cada uno, módulos 0–10, índice navegable, texto extraíble
      (PyMuPDF: 185.823 caracteres EN / 198.211 ES; 0 `U+FFFD`; 0 páginas vacías).
- [x] Auditoría visual (`media/book-visual-auditor`): cubierta, índice, módulos, tablas,
      cajas de práctica/autochequeo, encabezados y pies revisados en páginas renderizadas.
      Hallazgos corregidos y regenerados:
  - portada decía «Working draft — modules 0–5» → «Complete edition — 11 modules, 52
    lessons, 11 quizzes and a final exam» (ES equivalente);
  - título de lección duplicado (encabezado + `<h2>`) en las 52 lecciones → eliminado el
    `<h2>` del cuerpo;
  - encabezados huérfanos al pie de página (p. ej. «The four labels…» en p. 5 con la tabla en
    p. 6) → `KeepTogether` encabezado + bloque siguiente; comprobación automática: 0
    huérfanos EN/ES;
  - cajas PRACTICE/SELF-CHECK pegadas → separación de 4 pt;
  - página en blanco SOLO con pie en ES (p. 92) → eliminada (107 pp en ambos idiomas).
- Pendiente de impresión: no hay bleed ni marcas de imprenta; es un PDF digital A4 para
  imprimir en casa. No incluye las 18 plantillas como apéndice (están como archivos `.md`).

## 3. Landings ES/EN

- [x] `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html` actualizadas a
      landing de venta completa (programa de 11 módulos, 52 lecciones, 107 pp, 11 quizzes +
      final, precio 147/97, FAQ, schema Course/FAQ, hreflang, formulario de waitlist).
- [x] Verificado en vivo 25-dic con BrowserOS neo: HTTP 200 en
      `https://cha0smagicklabs.com/books/chaos-magick-course.html` y
      `https://cha0smagicklabs.com/es/curso-magia-del-caos.html`.
- [ ] Sustituir waitlist por botón de checkout cuando Hotmart esté activo (mantener waitlist
      como secundario). Verificar precio = checkout. **Bloqueado por sesión del dueño.**
- [ ] Revisar en móvil tras el deploy de los últimos cambios.
- [x] Revisar afirmaciones: sin promesas de resultados externos, sin testimonios inventados,
      aviso de moneda local y 18+ en ambas landings.

## 4. Hotmart (ejecutado 25-dic con la sesión del dueño)

- [x] Productos EN (9422031) y ES (9422942) creados y aprobados (Active Sales), con 11
      módulos, 52 lecciones, 11 quizzes, examen final de 20 y certificado publicados.
- [x] Precio 147; cupón `FUNDADOR` 34 % en ambos, válido hasta 08/01/2027; probado en
      checkout EN (527.719 → 348.294 COP). El tope de 50 ventas es manual (Hotmart no lo
      automatiza en este cupón).
- [x] Afiliados 60 %, 1 clic, último clic, 90 días, Market visible: **activo** en EN y ES
      (25-dic, ver `docs/hotmart-ejecucion-2026-12-25.md`).
- [x] Ficha: categoría Spirituality, descripción, imagen 600×600, garantía 7 días, precio;
      portada 1200×1600 generada (provisional). Order Bump EN (Codex 4,99 US$) y ES
      (Biblioteca 19,99 US$) publicados en checkouts `checkoutMode=10`.
- [x] Compra de prueba + acceso + certificado + reembolso (2.9): verificada por el dueño.
- [x] Enlaces de checkout pegados en landings (botón de compra + bloque, waitlist secundaria)
      y `books/index.html` + `llms.txt`; verificado en vivo 200 + botón + checkout. `affiliates.html`
      pendiente hasta activar el programa de afiliados.
- Detalle y evidencia: `docs/hotmart-ejecucion-2026-12-25.md`.

## 5. Legal y confianza

- [x] Revisado `docs/legal-curso-magia-del-caos-2026-12-25.md` con `biz/legal-advisor`:
      añadidas partes, desistimiento UE 14 días, impuestos/moneda, límite de responsabilidad,
      DMCA, bases jurídicas RGPD, ley aplicable y prelación de idioma (resumen de cambios
      en §0 del documento).
- [x] Enlaces legales verificados en vivo 25-dic (HTTP 200): `terms.html`,
      `refund-policy.html`, `privacy-policy.html`, `es/politica-de-reembolso.html`.
      Corregido en la landing ES el enlace de reembolso para que apunte a la página ES.
- [ ] Páginas `terms.html` y `privacy-policy.html` siguen marcadas como «draft» y solo en EN;
      crear versiones ES y quitar «draft» cuando el dueño lo apruebe.
- [x] Aviso de edad (adultos) y contraindicaciones visibles en la landing y en el temario;
      aparecen en la ficha de Hotmart cuando se cargue.
- [x] Divulgación de afiliado en `/affiliate-disclosure.html` y en el documento legal.
- [ ] Datos fiscales/razón social del dueño si los exige Hotmart/la ley aplicable.

## 6. Emails y lanzamiento (cuando exista checkout)

- [x] Secuencias escritas en el repo:
      `email-sequences/chaos-course-waitlist-en.json` y `-es.json` (5 correos cada una);
      `email-sequences/chaos-course-postpurchase-en.json` y `-es.json` (4 correos cada una);
      `content-calendar/chaos-course-launch-2026-12.json` (4 toques Telegram, 1 hilo X,
      2 borradores Reddit);
      `docs/afiliados-chaos-course-outreach-2026-12-25.md` (20 microafiliados + mensaje + kit).
- [ ] Activar en MailerLite (secuencia waitlist, post-compra, tag de comprador) y comprobar
      SPF/DKIM/DMARC. **Dueño / API.**
- [ ] Publicar anuncios de lanzamiento en Telegram y X; registrar URLs y UTMs.
- [ ] Medir a 7/14/30 días: `python scripts/db/ingest.py --summary` con ventas del curso
      visibles; suscriptores, ventas fundador (≥20), reseñas Hotmart (≥10), CVR.

## 7. Criterio de "listo para vender"

Contenido validado + PDF revisado visualmente + errata corregida + Hotmart cargado con
compra de prueba y reembolso verificados + checkout enlazado en ambas landings + legal
enlazado. Hasta entonces la landing muestra waitlist, no botón de compra.

Estado actual (25-dic): repo, contenido, PDF, erratas, legal revisado y emails listos;
falta la parte del dueño (Hotmart, MailerLite, publicaciones, datos fiscales).
