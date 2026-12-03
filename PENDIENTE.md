# PENDIENTE — Cursos Hotmart (Sigilo + Goetia)

Estado: 3 dic 2026. Ambos cursos **activos y vendibles**. Falta cerrar 3 cosas.

## IDs y URLs

| Qué | Valor |
|---|---|
| Curso Sigilo | producto `9134929` |
| Curso Goetia | producto `9079189` |
| Checkout Sigilo | `https://pay.hotmart.com/F108769804A` |
| Cupón Sigilo | `SIGIL20` (–20 %, válido) |
| Cupón Goetia | `GOETIA20` |
| Landing Sigilo | `/books/sigil-magic-course.html` |
| Landing Goetia | `/books/goetia-72-spirits-course.html` |
| Editor módulos | `app.hotmart.com/membership/cha0smagick-labs-vip/products/edit/<ID>/admin/beta/modules` |

### IDs de módulos (Sigilo)
M1 `PeAB8YaV7W` · M2 `97BvqmwA7p` · M3 `k7QgaDw24y` · M4 `RONlvBwNeP` · M5 `2OMlBYwn76` · M6 `V7yp9NQPeJ`

### IDs de lecciones (Sigilo)
1.1 `M7G5xJo54w` · 1.2 `o4E9arw94z` · 1.3 `k45xz3jjOl` · 1.4 `PeAN3wmD7W` · 1.5 `z7rGoprVOj` · Start Here `ROxJQKRVeD`
2.1 `0OvGDvZV4j` · 2.2 `k7QopVmr4y` · 2.3 `BOnmXGqY7R` · 2.4 `M7G5xJka4w`
3.1 `64lGMYx2Oj` · 3.2 `V73Q1jkQ43` · 3.3 `k7QopV9n4y` · 3.4 `ROxJQDxbeD` · 3.5 `Me1DW2ny4Y`
4.1 `1468lyg37d` · 4.2 `k45xz35oOl` · 4.3 `M7G5xJq84w` · 4.4 `14oGLrNZ4p`
5.1 `3eaVk3DD7g` · 5.2 `ROxJQDzbeD` · 5.3 `2OMpMRZ976` · 5.4 `a4Ro8xPxen` · 5.5 `RON5LDzJ7P`
6.1 `1468lyRm7d` · 6.2 `b4KzMB5JOX` · 6.3 `NOwkaRv2Om` · 6.4 `M7G5xJXP4w` · Repaso `meLrdv3AOn`

## Tarea 1 — Orden de módulos del curso de Sigilo

Hoy: **1, 2, 3, 5, 4, 6**. Debe ser 1…6.

Intentado y descartado: arrastre por coordenadas, teclado, menú del módulo (solo Edit/Duplicate/Delete), pestaña Tracks (no responde), API `api-club-content.cb.hotmart.com/v4/modules` (la petición desde la página no completa), duplicar módulos (el duplicado no persiste).

**Opción A (recomendada): ticket a Hotmart.** Texto listo:

> Asunto: Reordenar módulos del curso 9134929
> Hola: en el curso «Sigil Magic: The Complete Method» (ID 9134929) los módulos aparecen como 1, 2, 3, 5, 4, 6. Necesito 1, 2, 3, 4, 5, 6 (Módulo 4 = «Gnosis and Charging», Módulo 5 = «Release, Record, Evaluate»). El editor no permite arrastrar ni editar el orden y la duplicación no se guarda. ¿Podéis reordenarlos desde el backoffice?

**Opción B (destructiva):** borrar los 6 módulos y recrearlos en orden con sus 29 lecciones. El curso queda caído durante el proceso. No hacer sin aprobación explícita.

## Tarea 2 — Quizzes nativos

Ninguno creado. Las 60 preguntas están en la lección «Final Review» y en el PDF.

Cómo: en la lista de módulos, `+` del módulo → **Quiz** → tipo *Exercise* → nombre → pestaña **Questions**.
El editor es Quill (`.ql-editor`) con `data-placeholder="New question"` / `"New answer"`; la respuesta A viene marcada como correcta por defecto. Botones: `Add new answer`, `Add new question`, `Save`.

Cuidado: no dejar un quiz a medias; `Cancel` no guarda.

## Tarea 3 — Afiliados del curso de Sigilo

La página `/affiliates.html` ya lo anuncia y dice que el programa se está abriendo. Falta abrirlo en Hotmart (panel del producto → Affiliate program). La ruta que abre muestra solo la página informativa; probar el asistente de Hotmart Market o incluirlo en el ticket.

## Tarea 4 — Menor

4.1 conserva la subsección «The rule of one», duplicada de 4.3. Quitarla es una edición de una frase.

## Verificación rápida

- `https://cha0smagicklabs.com/books/sigil-magic-course.html` → 200, contiene `pay.hotmart.com/F108769804A` y `SIGIL20`.
- `https://cha0smagicklabs.com/books/` → 200, contiene ambos cursos.
- Club Sigilo: `https://hotmart.com/en/club/cha0smagick-labs-vip/products/9134929`.
- Certificados: `/products/edit/<ID>/certificate` → checkbox `checked`.

## Trampas técnicas de este panel

- El área de administración vive en un **iframe**: `document.querySelectorAll` no ve su contenido desde el documento principal. Los clics por coordenadas sí funcionan.
- Los modales (crear módulo) usan coordenadas fijas: **Next** ≈ (1626, 955); nombre ≈ (767, 195); **Create module** ≈ (1590, 951).
- El editor de lección tarda en montar: esperar «Lesson thumbnail» + ~2,5 s antes de tocar `[contenteditable=true]`.
- Guardar lección = botón **Save** abajo a la derecha (≈ 1611, 953).
- El toggle de certificado está en (603, 367) y se confirma con **Save** (1608, 953).
- `Delete` de módulo/lección está en el menú `⋮` (aria-label `More options for module …` / `… page …`); abrirlo con `click()` por JS funciona.

## Hecho (no repetir)

23 lecciones sincronizadas con las auditorías; «Start Here» creada y publicada; 5.4 con control válido; 4.4 con seguridad corregida; 3.3 con Aiq Bekar y cuadrado del Sol; certificados de ambos cursos activos; cupones; checkout; PDF de 63 páginas con glosario y respuestas modelo; ambos cursos integrados en home, biblioteca, afiliados, guías, llms.txt y sitemap.

## Archivos locales

`sigil-course/content/m1..m6.html`, `quiz.json` · `scripts/build-sigil-pdf.py` · `assets/downloads/SIGIL-MAGIC.pdf` · `assets/downloads/GOETIA-The-72-Spirits.pdf`.
