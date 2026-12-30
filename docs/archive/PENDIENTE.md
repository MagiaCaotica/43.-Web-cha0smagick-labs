# PENDIENTE — Cursos Hotmart (Sigilo + Goetia)

Estado: 3 dic 2026. Ambos cursos **activos y vendibles**, con evaluación y entregables. Queda 1 cosa técnica: el orden de módulos de Sigilo. Goetia conserva pendientes de negocio (reseñas, precio, media).

## IDs y URLs

| Qué | Valor |
|---|---|
| Curso Sigilo | producto `9134929` |
| Curso Goetia | producto `9079189` |
| Checkout Sigilo | `https://pay.hotmart.com/F108769804A?checkoutMode=10&src=web` |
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

Nuevo intento 3 dic: el `LI` sí lleva `draggable="true"`, pero `dragstart/dragenter/dragover/drop` sintéticos, `PointerEvents` con captura y foco en el handle + `Space`/flechas (dnd-kit) **no mueven nada**. La UI acepta el gesto pero no reordena ni persiste.

**Opción A (recomendada): ticket a Hotmart.** Texto listo:

> Asunto: Reordenar módulos del curso 9134929
> Hola: en el curso «Sigil Magic: The Complete Method» (ID 9134929) los módulos aparecen como 1, 2, 3, 5, 4, 6. Necesito 1, 2, 3, 4, 5, 6 (Módulo 4 = «Gnosis and Charging», Módulo 5 = «Release, Record, Evaluate»). El editor no permite arrastrar ni editar el orden y la duplicación no se guarda. ¿Podéis reordenarlos desde el backoffice?

**Opción B (destructiva):** borrar los 6 módulos y recrearlos en orden con sus 29 lecciones. El curso queda caído durante el proceso. No hacer sin aprobación explícita.

## Tarea 2 — Quizzes nativos — HECHO (3 dic)

Los 6 quizzes existen, con 10 preguntas × 4 opciones cada uno (60 preguntas, 240 opciones), y están **publicados**.

| Módulo | Quiz | ID |
|---|---|---|
| 1 | Quiz 1 - What a Sigil Is | `m7Y5p81Q76` |
| 2 | Quiz 2 - The Statement | `64lG026QOj` |
| 3 | Quiz 3 - Construction | `K4kG02D54Y` |
| 4 | Quiz 4 - Gnosis and Charging | `M7G52RwB4w` |
| 5 | Quiz 5 - Release, Record, Evaluate | `Me1DPaJp4Y` |
| 6 | Quiz 6 - Mastery | `37dq9p3XOL` |

Contenido fuente: `sigil-course/content/quiz-mc.json` (correcta en la posición 0 del JSON). En el editor la correcta está **rotada** A/B/C/D por pregunta, para que no haya patrón; verificado en el DOM que cada pregunta tiene exactamente una marcada. Los distractores salen de los errores típicos del propio curso: nada de relleno genérico.

Estado verificado en la lista de módulos: los 6 aparecen como *Published*; cada módulo suma 1 ítem (7/5/6/6/5/6).

Automatización usada (por si hay que repetirla): `+` del módulo → Quiz → *Exercise* → nombre → Next → rellenar Quill vía `container.__quill.setText()` → `Add new answer` ×3 → `Add new question` ×9 → marcar correcta → Save → Publish. Los editores tardan en montar: esperar `.rc-quiz-container.question` y `.ql-editor`, no un tiempo fijo.

Ajustes aplicados (3 dic, los 6): nota mínima **80 %**, reintento **sí**, respuestas mezcladas **sí**, orden de preguntas sin mezclar. «Mostrar respuestas tras el resultado» queda **NO**: el panel lo desactiva y bloquea mientras hay nota mínima; son excluyentes. Con nota mínima hay feedback de nota, no de respuesta correcta; la clave está en el PDF y en «Final Review».

## Tarea 3 — Afiliados del curso de Sigilo — HECHO (3 dic)

Verificado en `app.hotmart.com/products/manage/9134929/affiliation-setup/settings`: programa **activo** (botón «Deactivate program»), 60 % de comisión, afiliación en 1 clic, último clic, atribución «Forever», «Display in the Market» con tags, email de soporte y presentación en dos idiomas.

Corregido el 3 dic: la presentación decía «$19.90» y «pays about $35.40» (precio equivocado; el checkout en US muestra **$67.00**). Ahora dice «At $67 … at 60% it pays about $40 per sale before Hotmart fees». `affiliates.html` actualizado: programa vivo y 60 %, sin el «being opened».

Afiliados de Goetia: panel confirma **50 %** activo y visible en Market. El sitio decía 45 % en `affiliates.html`, `books/goetia-72-spirits-course.html` e `index.html`; corregido a 50 % (el neto de $43.45 se mantiene).

## Tarea 4 — Menor — HECHO (3 dic)

«The rule of one» eliminada de la lección 4.1 en el editor de Hotmart y guardada. Comprobado tras recargar: la sección ya no está y 4.3 conserva el contenido.

## Tarea 5 — Goetia: evaluación y entregables — HECHO (3 dic)

**Quizzes.** 6 quizzes nativos, 10 preguntas × 4 opciones (60 preguntas), publicados.

| Módulo | Quiz | ID |
|---|---|---|
| 1 | Quiz 1 - What the Goetia actually is | `3eaVYpJn7g` |
| 2 | Quiz 2 - The 72 spirits in working order | `R4jG9j2pea` |
| 3 | Quiz 3 - Before you call anything | `LO0RVDzaeG` |
| 4 | Quiz 4 - The invocation | `64lG02jbOj` |
| 5 | Quiz 5 - When it goes wrong | `3eaVYpzq7g` |
| 6 | Quiz 6 - Integration | `k45xy8NjOl` |

Fuente: `data/goetia-quiz.json` (correcta rotada A/B/C/D; una sola marcada por pregunta, verificado en el DOM). Corregida una clave errónea del manual: «Level 2 action» apuntaba a «Continue the conjuration»; ahora apunta a «Light on, flame out, grounding». El Field Manual se regeneró con la clave corregida.

Ajustes aplicados (3 dic, los 6): nota mínima **80 %**, reintento **sí**, respuestas mezcladas **sí**. «Mostrar respuestas» NO por la misma incompatibilidad con nota mínima.

**Entregables descargables.** Dos PDF de una página, generados con `scripts/build-goetia-deliverables.py` y enlazados desde las lecciones 4 y 5:

- `https://cha0smagicklabs.com/assets/downloads/GOETIA-Preflight-Checklist.pdf` (17 contraindicaciones + protocolo de 5 niveles)
- `https://cha0smagicklabs.com/assets/downloads/GOETIA-One-Page-Script.pdf` (script de 5 partes)

Enlaces añadidos al final de las lecciones 4 (`3ea238kb7g`) y 5 (`oOD5GZ064P`) y guardados; verificados tras recargar. El Field Manual actualizado también está en `assets/downloads/`.

Pendiente de negocio, no de panel: 0 reseñas, precio $97 sin prueba social, 0 media. La auditoría recomienda 10 reseñas y probar $47 vs $97 antes de subir tráfico.

## Despliegue — HECHO (3 dic)

Commit `b550dc41` en `main`; Pages reconstruyó (`c37f947`). Verificado en vivo:

- `affiliates.html` → 200, dice 60 % y «The programme is live»; ya no dice «being opened».
- Los dos PDF nuevos → 200 `application/pdf` (21.297 y 20.218 bytes).
- `GOETIA-Field-Manual.pdf` → 200 (337.359 bytes).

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

23 lecciones sincronizadas con las auditorías; «Start Here» creada y publicada; 5.4 con control válido; 4.4 con seguridad corregida; 3.3 con Aiq Bekar y cuadrado del Sol; certificados de ambos cursos activos; cupones; checkout; PDF de 63 páginas con glosario y respuestas modelo; ambos cursos integrados en home, biblioteca, afiliados, guías, llms.txt y sitemap. Programa de afiliados del curso de Sigilo activo. Duplicado «The rule of one» retirado de 4.1. Seis quizzes nativos de 10 preguntas creados y publicados en Sigilo y otros seis en Goetia. Checklist y script imprimibles en Goetia, enlazados desde el curso. `affiliates.html` desplegado.

## Archivos locales

`sigil-course/content/m1..m6.html`, `quiz.json` · `scripts/build-sigil-pdf.py` · `assets/downloads/SIGIL-MAGIC.pdf` · `assets/downloads/GOETIA-The-72-Spirits.pdf`.
