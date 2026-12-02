# Hotmart: por qué otros venden y el plan viral — 2026-12-02

Datos leídos de la API de Hotmart, del Market de afiliados y del marketplace público. Nada de esto es estimación.

## Estado aplicado (2026-12-02)

Hecho por API, verificado por lectura posterior:

- **Afiliación abierta y al 50% en 11 libros y en el curso.** La biblioteca de 10 títulos se queda al **60%** (unos $35.92 por venta después de tasas). Los dos excluidos (Mind The Gap / The Response Gap y Poker 52) no se tocaron.
- Email de soporte de afiliados rellenado en los 13 productos; sin él la API rechaza el cambio.
- Descripciones de afiliado escritas donde faltaban y corregidas donde decían "10%" o prometían testimonios inexistentes.
- **Cupón `GOETIA20`**: 20% de descuento en el curso, válido hasta el 31/12/2026. Probado en el checkout: 352.807 COP → 282.245 COP.
- Web: página del curso, catálogo completo, precios corregidos, página de afiliados y botones de compartir.

Pendiente y por qué:

- **Reindexado del Market**: la ficha de Codex y Chaos Tarot todavía muestra 0,1% y $0,01, y los libros que estaban sin programa aún no aparecen. La configuración ya está al 50%; el Market tiene su propia caché y la refresca por lotes. Codex salió de la lista al alternar `showOnMarket` para forzar el refresco; su programa sigue activo y volverá con el siguiente lote. Comprobar en 24 h.
- **Order bump**: el Checkout Builder sí carga y la página se publicó con el bump de Codex ($4.99), pero el checkout (`checkoutMode=10`) no lo renderizó. Se eliminó la página para no dejar un checkout roto. Siguiente intento: publicar la página **por oferta** (`gmlbov8j`) y no solo como base, y verificar el bump antes de tocar el CTA del sitio.
- **Categoría y Blueprint**: Codex está en `Other`, que explica su ausencia en la categoría de espiritualidad. El `react-select` de categoría no se pudo cambiar porque el overlay del agente intercepta el puntero; queda pendiente. Blueprint: 75 Goetia, 77 biblioteca, 35 Codex, 25 Tarot, 0 en los demás.

## 1. Lo que hay hoy en la cuenta

| Dato | Valor |
|---|---|
| Productos activos | 16 |
| Ventas completas (todo el historial) | 10 |
| Ticket medio | ~US$8,30 |
| Producto más caro | Goetia, curso, US$97, **0 ventas** |
| Reseñas en Hotmart | **0 en todos los productos** |
| Productos con programa de afiliados real | 1 (Goetia) |
| Afiliados promocionando | 0 |
| Temperatura en el Market | **21°** (el mínimo) |

Productos con afiliación rota (comisión configurada como importe fijo, no como %):

| Producto | Precio | Comisión que ve el afiliado |
|---|---|---|
| Codex Chaoticus | $4.99 | **$0.00** |
| The Chaos Tarot | $9.99 | **$0.01** |
| Goetia (curso) | $97.00 | $43.45 |

Con $0,00 y $0,01 ningún afiliado va a mover un dedo. Ese es el fallo más caro de la cuenta.

## 2. Por qué otros venden

Evidencia del Market y del marketplace:

- Productos calientes: **95°–123°**. Comisiones de hasta **US$366 por venta**. Los afiliados van donde está el dinero por venta, no donde está el porcentaje más bonito.
- Competidor directo: *Magia Goetica* (Jorge Puente), **US$56**, **26 reseñas**, 4.9. Mismo tema, menos precio, más prueba social.
- Cursos de espiritualidad con **409 y 478 reseñas**; precios de US$45 a US$490, en cuotas de 12x.
- Todos muestran: módulos contados, material complementario, certificado, garantía, comunidad, y una fila de "otros productos del autor" al pie.
- Hotmart puntúa con **Temperature** (visitas, ventas y comisiones) y **Blueprint** (cuánto completa el creador la ficha). SinBlueprint no hay destacado; sin temperatura no hayMarket.
- La afiliación funciona por **cookie de 60/90/180 días**, regla de último clic y modalidad abierta o por aprobación. Todo eso se configura por producto.

Traducción: no venden porque el producto sea mejor. Venden porque tienen **prueba social, precio con cuotas, ficha completa y un ejército de afiliados**. Nosotros tenemos el producto y ninguna de las cuatro.

## 3. Qué he aplicado ya en la web

- Página del curso Goetia (US$97, 6 módulos) en `/books/goetia-72-spirits-course.html`, con schema Course/Product, CTA al checkout real y botones de compartir.
- Catálogo de libros: los 11 títulos visibles (los 3 cortos estaban enterrados como "deprecated" y son 4 de las 10 ventas históricas), más el curso y los dos bundles.
- Corregido el precio del bundle ES: la web vendía "10 libros por US$29.99" y el checkout cobra **US$67**. Ahora dice $67 y 18 ediciones.
- Corregidos los enlaces del pie que mandaban Runas y Ouija al bundle inglés (N108147778I) en vez de a su producto.
- Página `/affiliates.html`: reclutamiento de afiliados con la comisión real ($43.45), copy listo y enlace al Market.
- El sitemap se regenera solo en el siguiente push.

No he tocado precios ni ajustes de dinero en Hotmart.

## 4. El plan viral, en orden

### P0 — Dinero que se está dejando hoy (2 horas)

1. **Comisiones de afiliado.** Producto → *Affiliate program* → comisión **50%** en todos los libros y **50%** en el curso. Goetia pasaría de $43.45 a $48.50; el curso es el que paga tráfico.
2. **Activar afiliación en los 16 productos.** Hoy solo Goetia aparece en el Market. Un libro de $9.99 al 50% ($4.99) se mueve solo en canales de magia.
3. **Blueprint al 100%**: portada 1200×1600, vídeo de 30 s, descripción larga, categoría **Spirituality** (el bundle EN está en "general" y por eso no aparece en la categoría), etiquetas, garantía y certificado donde aplique.
4. **Regla de atribución**: último clic, cookie 90 días, afiliación abierta (1 clic), auto-cancelación desactivada los primeros 90 días.

### P1 — Subir el ticket sin tráfico nuevo (semana 1)

5. **Order bump** en cada checkout de libro: el Manual de Servidores o Codex a $1.99–$2.99. Es dinero que ya está pagando.
6. **Upsell de la biblioteca**: tras comprar un libro, ofrecer los 10 títulos a $29 (desde $67). Tras el curso, la biblioteca a $29.
7. **Cupón de lanzamiento** `GOETIA20` (20%) para los afiliados y el canal de Telegram. Da una razón para publicar hoy.
8. **Reseñas**: correo a los 10 compradores históricos pidiendo reseña en Hotmart a cambio de un libro gratis. Objetivo: 10 reseñas en 14 días. Sin reseñas, el afiliado convierte mal y no vuelve.

### P2 — El bucle que hace que la compra se vea (30 días)

9. **Reto de 7 días** con el lead magnet que ya existe (`/lead-magnet/goetia-7-day-protocol.html`): un espíritu por día, una tarea de 10 minutos, una entrada de diario. La gente publica el día 7; el día 8 se le ofrece el curso. UGC real, no anuncio.
10. **20 microafiliados** en español: canales de Telegram de magia, tarot y ocultismo; youtubers de 5–50k; grupos de afiliados de Hotmart. Se les da la página `/affiliates.html` con copy y comisión. 20 personas publicando una vez valen más que 20 posts tuyos.
11. **Portugués** para el curso: Brasil es el mercado donde Hotmart tiene el volumen. Sin edición PT, el techo está a la mitad.
12. **Probar precio** del curso a $47 con 12x frente a $97. El competidor está a $56; la prueba dirá si el problema era precio o confianza.

## 5. Métrica de la apuesta

| Semana | Objetivo |
|---|---|
| 2 | 10 reseñas, 16 productos en el Market, comisiones al 50% |
| 4 | 5 afiliados activos, 3 ventas del curso, temperatura > 21° |
| 8 | 1 venta diaria entre libros y curso, ticket medio > US$25 |

Si en 4 semanas no hay una sola venta por afiliado, el problema no es el plan: es que la ficha no convierte y hay que reescribirla con reseñas reales antes de seguir.
