# QA — Magia del Caos: El Sistema Completo (borrador 25-dic-2026)

Checklist de aceptación antes de abrir ventas en Hotmart. Cada punto se marca con evidencia
(comando, archivo, URL o fecha).

## 1. Contenido (repo)

- [x] `python scripts/content/validate-course.py` → `OK: curso valido`
  - 11 módulos, 52 lecciones por idioma, 104 textos, paridad EN/ES.
  - 11 quizzes de 10 preguntas + examen final de 20; 4 opciones; respuesta rotada A–D;
    paridad EN/ES; 0 `U+FFFD`.
- [x] Cada lección ≥ 250 palabras (media ~550–650; total ~29.200 EN / ~30.300 ES).
- [x] `chaos-course/sources.md` con bibliografía primaria, académica y psicológica + mapa de
      afirmaciones (documentado / modelo / evidencia / conjetura).
- [ ] **Revisión independiente de método** (occult/magia-caos): pendiente (`reviewed_modules: 0`).
- [ ] **Erratas y citas**: comprobar ediciones/DOI/páginas contra originales antes de vender.

## 2. Workbook PDF

- [x] `python scripts/build-chaos-course-pdf.py` → `CHAOS-MAGICK-WORKBOOK-EN.pdf` y `-ES.pdf`,
      **107 páginas** cada uno, módulos 0–10, índice navegable, texto extraíble.
- [ ] Auditoría visual página a página (`media/book-visual-auditor`): tablas, cortes,
      encabezados, portada; pendiente.
- [x] Figuras: 7/24 (`chaos-course/figures/`). Plantillas: 6/18 (`chaos-course/templates/`).
      Pendiente completar.

## 3. Landings ES/EN

- [x] `books/chaos-magick-course.html` y `es/curso-magia-del-caos.html` actualizadas a
      landing de venta completa (programa de 11 módulos, 52 lecciones, 107 pp, 11 quizzes +
      final, precio 147/97, FAQ, schema Course/FAQ, hreflang, formulario de waitlist).
- [ ] Verificar en vivo HTTP 200 tras el push y revisar en móvil (pendiente de deploy).
- [ ] Sustituir waitlist por botón de checkout cuando Hotmart esté activo (mantener waitlist
      como secundario). Verificar precio = checkout.
- [ ] Revisar afirmaciones: sin promesas de resultados externos, sin testimonios inventados,
      aviso de moneda local.

## 4. Hotmart (cuando el dueño abra la sesión)

- [ ] Productos EN y ES creados (11 módulos, 52 lecciones, 11 quizzes, examen final 20,
      certificado) según `docs/hotmart-curso-magia-del-caos-2026-12-25.md`.
- [ ] Precio 147; cupón `FUNDADOR` 34 % → 97,02; caducidad 14 días / 50 ventas.
- [ ] Afiliados 60 %, programa abierto, cookie 90 días, visible en Market.
- [ ] Ficha: categoría Spirituality, etiquetas, garantía 7 días, descripción, portada 1200×1600.
- [ ] Compra de prueba + acceso + certificado + reembolso.
- [ ] Enlaces de checkout pegados en landings; `affiliates.html` y `books/index.html` actualizados.

## 5. Legal y confianza

- [ ] Revisar `docs/legal-curso-magia-del-caos-2026-12-25.md` con `biz/legal-advisor`.
- [ ] Enlazar términos, descargo y política de reembolso desde la landing y la ficha del curso.
- [ ] Aviso de edad (adultos) y contraindicaciones visibles en la ficha.
- [ ] Divulgación de afiliado en cualquier promoción.

## 6. Emails y lanzamiento (cuando exista checkout)

- [ ] Secuencia waitlist (5 correos) ES/EN.
- [ ] Secuencia post-compra (gracias + acceso + reseña + upsell) ES/EN.
- [ ] UTM en todos los enlaces; Medición: `python scripts/db/ingest.py --summary` con ventas
      del curso visibles.
- [ ] Lanzamiento fundador: 4 toques Telegram, 20 microafiliados, X/Reddit según reglas.

## 7. Criterio de "listo para vender"

Contenido validado + PDF revisado visualmente + errata corregida + Hotmart cargado con
compra de prueba y reembolso verificados + checkout enlazado en ambas landings + legal
enlazado. Hasta entonces la landing muestra waitlist, no botón de compra.
