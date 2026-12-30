# Hotmart — ejecución del curso Magia del Caos (25-dic-2026)

Sesión del dueño en BrowserOS neo (Alejandro Quintero). Productos creados, cargados,
aprobados y en venta (Active Sales).

## Productos

| Edición | Producto | ID | Checkout | Estado |
|---|---|---:|---|---|
| EN | Chaos Magick: The Complete System | 9422031 | https://pay.hotmart.com/M109191134U?checkoutMode=10&src=web | Active Sales |
| ES | Magia del Caos: El Sistema Completo | 9422942 | https://pay.hotmart.com/E109192267K?checkoutMode=10&src=web | Active Sales |

- Categoría Spirituality; imagen 600×600 provisional (`assets/images/course-chaos-magick-600.png`;
  portada 1200×1600 en `assets/images/course-chaos-magick-1200x1600.png`); descripción;
  precio base **US$147**; pago único; garantía/reembolso **7 días**; país principal: EN=United
  States, ES=Spain; Members Area `Cha0smagick Labs VIP`; enviados para revisión y aprobados
  (el panel pasó a Active Sales y "Processing completed!").

## Contenido cargado (ambas ediciones)

- **11 módulos** y **52 lecciones** por edición, con el HTML de `chaos-course/content/<lang>`
  pegado en el editor de texto de cada lección (HTML → pegar → HTML). Todos publicados.
- **11 cuestionarios de módulo** (10 preguntas, 4 opciones, correcta según `answer`, nota
  mínima 80 %, reintento activado, respuestas mezcladas activado) + **examen final de 20
  preguntas** (80 %, reintento) en el módulo 10. Todos publicados.
- **Certificado** activado en Members Area → Certificate (`enableStudentCertificate`).
- Nota de nombres: el quiz del módulo 0 EN quedó como «Quiz Module 0 — Start Here» (el resto
  «Quiz 1..10»); sin impacto funcional.

## Cupones

- **FUNDADOR** en cada producto: **34 %** de descuento, válido hasta **08/01/2027**.
- Probado en el checkout EN: el cupón se aplica ("Se ha aplicado el cupón FUNDADOR", 34 %):
  precio base 527.719 COP → total 348.294 COP (equivale a ~97 US$).
- Límite de 50 ventas: Hotmart no ofrece un tope automático por ventas en este cupón; hay que
  desactivarlo a mano al llegar a 50 ventas o el 8-ene-2027 (lo que ocurra antes).

## Landings (2.10/2.11)

- `books/chaos-magick-course.html`: botón de compra EN (checkout con UTM) + bloque de compra;
  waitlist queda como bloque secundario («Not ready yet? Get the free Quickstart Guide»);
  precio 147/97, cupón FUNDADOR, moneda local en checkout; FAQ y schema actualizados a
  «abierto»; barra fija cambiada de «Waitlist» a «US$97 founding / Buy now».
- `es/curso-magia-del-caos.html`: equivalente ES con checkout `E109192267K`.
- `books/index.html`: botón al curso en el hero; `llms.txt`: línea del curso.
- Verificado en vivo 25-dic (BrowserOS neo): HTTP 200 en ambas landings y botón de compra
  con el enlace correcto; HTTP 200 en ambos checkouts con campo de cupón y moneda local.
- `affiliates.html` no se actualizó: el programa de afiliados sigue desactivado (ver abajo).

## Order Bump (H2, 25-dic)

- Checkout Builder (`custom-checkout.hotmart.com`):
  - EN 9422031: página **2031203** con bloque Order Bump de **CODEX CHAOTICUS — A Complete
    Treatise on Chaos Magick (US$4.99)**; publicada como **Default payment page**. Enlace
    `https://pay.hotmart.com/M109191134U?checkoutMode=10&src=web`.
  - ES 9422942: página nueva con bloque Order Bump de **BIBLIOTECA EN ESPAÑOL — 10 títulos,
    11 PDF (US$19.99)**; publicada como **Default payment page**. Enlace
    `https://pay.hotmart.com/E109192267K?checkoutMode=10&src=web`.
- Las landings apuntan ahora a `checkoutMode=10` para usar estas páginas.
- Verificado que la página publica y el checkout nuevo carga (200, campo de cupón y moneda
  local); la tarjeta del Order Bump no se ve en el primer render del checkout sin datos del
  comprador, así que queda pendiente confirmarla en la compra de prueba (2.9).

## Pendiente / bloqueado en el panel

1. **Programa de afiliados: ACTIVO en las dos ediciones (25-dic, tras el wizard iniciado en
   la pestaña del dueño).**
   - EN 9422031: comisión **60 %**, afiliación en **1 clic**, atribución de **último clic**,
     duración **90 días**, **Display in the Market ON**, etiquetas (`chaos magick, chaos
     magic, occult, sigils, servitors, ritual, divination, gnosis`), email de soporte
     `magiacaoticapractica@gmail.com` y presentación del programa.
   - ES 9422942: comisión **60 %**, **1 clic**, último clic, **90 días**, Market ON,
     etiquetas (`magia del caos, ocultismo, sigilos, servidores, ritual, adivinacion,
     gnosis`) y presentación en español.
2. **Compra de prueba y reembolso (2.9):** el dueño confirma que ya está verificada; no se
   repite. (Intento previo documentado: cupón 100 % no aceptado por el campo del panel y sin
   método de pago; cupón de prueba eliminado.)
3. Order bump configurado en ambos checkouts (ver arriba); reseñas reales (H3) dependen de
   ventas; 20 microafiliados (H4) preparados pero sin contactar.

## Evidencia técnica

- Scripts de carga usados desde BrowserOS neo (`neo.run`): módulos/lecciones vía
  `/membership/cha0smagick-labs-vip/products/edit/{id}/admin/beta/modules`; quizzes vía
  `/quiz/new` (Quill: `li.rc-quiz-content.question` → `.ql-editor`); cupones vía
  `/products/manage/{id}/coupons`; envío vía botón «Submit product».
- Payloads de lecciones: `chaos-course/output/hotmart-en.json` y `hotmart-es.json`
  (generados por script desde `chaos-course/content/`; incluidos en el repo).
- Ajuste futuro: la portada 1200×1600 es provisional (generada con PIL); sustituir si se
  quiere una portada de diseño.
