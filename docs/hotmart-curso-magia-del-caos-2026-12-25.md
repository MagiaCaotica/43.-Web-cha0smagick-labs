# Carga del curso de Magia del Caos en Hotmart — guion de ejecución (25-dic-2026)

> Estado: **contenido listo en el repo; producto Hotmart pendiente** (requiere sesión del dueño
> en BrowserOS neo). Este documento es el guion para cuando se abra esa sesión.
> Manifiesto con los 11 módulos, 52 lecciones y quizzes: `chaos-course/hotmart-manifest.json`
> (regenerable con `python scripts/content/gen-hotmart-manifest.py`).

## 0. Decisión de estructura recomendada

**Dos productos hermanos, misma marca y precio: uno EN y uno ES.** Cada uno con 11 módulos,
52 lecciones, 11 quizzes de módulo, examen final de 20 preguntas y certificado. Motivo:
Hotmart asocia quizzes y certificado por producto; los quizzes son nativos en cada idioma y
el comprador recibe la edición completa en su idioma sin mezclar dos cursos en una misma
matrícula. Las landings ya enlazan cada edición (`/books/chaos-magick-course.html` EN,
`/es/curso-magia-del-caos.html` ES).

Alternativa (si dirección prefiere un único producto): un producto con dos secciones
("Part I — English", "Part II — Español"), 22 módulos y 22 quizzes + examen por idioma.
Más trabajo manual y peor experiencia de certificado; **no recomendada** para el lanzamiento.

## 1. Datos del producto (ambas ediciones)

| Campo | Valor |
|---|---|
| Nombre EN | `Chaos Magick: The Complete System` |
| Nombre ES | `Magia del Caos: El Sistema Completo` |
| Formato | Curso online (Hotmart Club), a ritmo propio |
| Categoría | Spirituality |
| Precio regular | **US$147** (pago único) |
| Precio fundador | **US$97** → cupón `FUNDADOR` al 34 % (147 → 97,02) o precio de lanzamiento 97 cambiado manualmente; válido para las primeras 50 ventas o 14 días, lo que ocurra primero (desactivar antes si se llega a 50) |
| Garantía | 7 días (política unificada del sitio / Hotmart) |
| Moneda | USD base; Hotmart muestra moneda local (avisar en checkout como en los otros cursos) |
| Afiliados | Programa abierto, **60 %** (~US$88 por venta a 147; ~US$58 a 97) |
| Certificado | Activado |
| Blueprint | Objetivo 100 %: portada 1200×1600, descripción larga, categoría Spirituality, etiquetas, garantía |
| Idioma | Producto EN y producto ES (edición nativa, no traducción automática) |

Portada provisional: usar `assets/images/Banner.png` recortado/exportado o generar una
portada 1200×1600 con `devexp/visual-asset-generator` (pendiente; no bloquea la carga).

## 2. Estructura de módulos (por edición)

Usar los títulos de `chaos-course/outline.json` / `hotmart-manifest.json`. Orden y número
de lecciones:

| # | Módulo (EN / ES) | Lecciones | Quiz |
|---|---|---:|---|
| 0 | Start Here / Start Here | 3 | 10 preguntas |
| 1 | Foundations and map / Fundamentos y mapa del territorio | 5 | 10 |
| 2 | Intention and language: the sigil / Intención y lenguaje: el sigilo | 6 | 10 |
| 3 | Gnosis: the technology of attention / Gnosis: tecnología de la atención | 6 | 10 |
| 4 | Charging, launching and banishing / Carga, lanzamiento y banishing | 5 | 10 |
| 5 | Servitors, egreggores and the alphabet of desire / Servidores, egreggores y el alfabeto del deseo | 5 | 10 |
| 6 | Ritual: from script to practice / Ritual: del guion a la práctica | 5 | 10 |
| 7 | Divination inside chaos magick / Adivinación dentro de la magia del caos | 5 | 10 |
| 8 | Applied magick: life, work and money / Magia aplicada: vida, obra y dinero | 4 | 10 |
| 9 | Experimental method and troubleshooting / Método experimental y resolución de fallos | 4 | 10 |
| 10 | Mastery / Maestría | 4 | 10 |
| — | **Examen final (20 preguntas)** | — | 80 % para aprobar |

Contenido de cada lección: `chaos-course/content/<lang>/mNN.html` (fragmentos HTML por
lección con marcador `<!--LESSON: X-Y | Título-->`). En Hotmart, pegar el texto limpio
(títulos, párrafos, listas, tablas, cajas de práctica y autochequeo). Los quizzes están en
`chaos-course/content/<lang>/quiz-mc.json`: cada pregunta tiene 4 opciones y `answer` (índice
0–3, ya rotado A/B/C/D). Ajustes de quiz (como en los cursos Sigilo/Goetia): nota mínima
80 %, reintento sí, respuestas mezcladas sí, orden de preguntas sin mezclar.

**Examen final:** 20 preguntas en `final_exam` del mismo JSON; nota mínima 80 %; reintento
permitido.

## 3. Pasos en el panel (por edición, con BrowserOS neo)

1. Abrir Hotmart → Productos → Crear producto → Curso online; nombre y categoría de la tabla.
2. Precio regular US$147; moneda USD; guardar.
3. Crear los 11 módulos en orden (0–10) y, dentro de cada uno, las lecciones según el
   manifiesto (título + contenido + práctica). Publicar cada módulo.
4. Añadir el quiz de cada módulo (10 preguntas, 4 opciones, correcta ya rotada; 80 %;
   reintento; respuestas mezcladas). Publicar.
5. Crear el examen final (20 preguntas, 80 %, reintento) como evaluación final del curso.
6. Activar certificado; comprobar que el nombre del curso y el idioma salen bien.
7. Ficha del producto: descripción larga (usar copy de la landing), etiquetas, garantía 7
   días, portada 1200×1600 y vídeo si existe; categoría Spirituality.
8. Checkout: verificar moneda local, cupón `FUNDADOR` (34 %, caducidad 14 días o 50 ventas)
   y que el precio de lista muestra 147.
9. Afiliados: activar programa abierto al 60 %, afiliación en 1 clic, cookie 90 días, regla
   de último clic, visible en el Market.
10. Guardar el enlace de checkout de cada edición y pegarlo en:
    - `books/chaos-magick-course.html` (EN) y `es/curso-magia-del-caos.html` (ES): sustituir el
      formulario de waitlist por el botón de compra (mantener el formulario como secundario
      para quien aún no compre).
    - `books/index.html`, `affiliates.html`, `llms.txt` (si procede) y sitemap (automático).

## 4. Verificación obligatoria tras la carga

- [ ] Compra de prueba (cupón 100 % o precio simbólico) en cada edición: acceso a los 11
      módulos, 52 lecciones, quizzes, examen final y certificado.
- [ ] Reembolso de la compra de prueba.
- [ ] Los 11 quizzes cargan con 10 preguntas y la correcta coincide con `answer`.
- [ ] Examen final: 20 preguntas, 80 % y reintento.
- [ ] Comisión de afiliado visible = 60 %.
- [ ] Enlace de checkout pegado en la landing y verificado con HTTP 200.
- [ ] Precio en landing ($147 / fundador $97) = precio en checkout.
- [ ] Aviso de moneda local visible.

## 5. Bloqueos y notas

- Requiere **sesión del dueño** en Hotmart (BrowserOS neo). Si `browser session not connected`,
  avisar; no cambiar de navegador en silencio.
- La automatización de módulos/lecciones del panel usa el patrón documentado en
  `PENDIENTE.md` (iframe, coordenadas, esperas de montaje); el contenido ya está listo para
  pegar, sin escribir nada a mano en el panel.
- Portada 1200×1600 y vídeo de 30 s: pendientes (mejoran Blueprint; no bloquean la venta).
- Tras la carga: actualizar `docs/PLAN-UNICO.md` (Fase $5K-C), tracker y landing.
