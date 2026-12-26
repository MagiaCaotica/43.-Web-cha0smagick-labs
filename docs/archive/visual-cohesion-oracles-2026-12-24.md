# Cohesión visual y oráculos web gratuitos — 24-dic-2026

## 1. Diagnóstico: dónde se rompía la cohesión

La auditoría de 80 herramientas + páginas de blog y fichas encontró cuatro rupturas de lenguaje visual:

1. **Botones de compartir como islas de color.** `.share-btn` y `.cm-social-btn` tenían fondo de cada red (naranja Reddit, azul Telegram, rojo Pinterest, azul Facebook) y el artículo las mostraba como cajas de texto de colores. El ojo las lee como widgets ajenos al sistema, no como acciones de Cha0smagick Labs. Además, 34 plantillas tenían anclas `.share-btn` sin icono (sólo texto) que quedaban vacías al ocultar el texto en móvil.
2. **CTAs en competencia.** En algunas herramientas convivían dos apps distintas (p. ej. astrology calculator cerraba con Moon Phases y hablaba de Natal Chart arriba), con precios distintos y promesas cruzadas. El usuario tenía que decidir qué oferta era la correcta.
3. **Prueba social falsa o descontextualizada.** 23 bloques `funnel-testimonial` con “verified purchaser” inventados; hoy 0, sustituidos por reseñas reales o eliminados.
4. **Cache y cascada.** `sw.js` servía CSS/JS con estrategia cache-first y nombre de caché fijo; el usuario recurrente podía ver la versión antigua de los estilos aunque el archivo estuviera actualizado.

## 2. Lente aplicada (antropología, sociología, psicología del consumo, teoría de juegos)

### Antropología — marco ritual y símbolos compartidos
Un sitio esotérico funciona como un **marco ritual**: el visitante necesita señales claras de que está en un espacio coherente y competente. Los colores de cada red social importaban el simbolismo de otra marca y rompían el marco. La iconografía propia (círculos dorados, símbolo reconocible de la red, mismo grosor y tamaño) crea un **lenguaje simbólico compartido**: el ojo reconoce “acción de compartir” sin leer. La herramienta gratuita es el **rito de entrada**; la app/libro es la continuación del mismo rito, no un anuncio pegado al final.

### Sociología — presentación de la fachada y capital simbólico
Goffman: la fachada se juzga por su consistencia. Bourdieu: la presentación coherente produce **capital simbólico** (confianza, estatus percibido). Durkheim: las representaciones colectivas (Google Play, número de valoraciones, autor identificado) son hechos sociales que el visitante verifica antes de confiar. Por eso:
- Los botones de compartir son iguales en todas las páginas y enlazan a la misma acción.
- La fuente de cada reseña es externa y clicable (Google Play), no una cita huérfana.
- La app recomendada es siempre **una**: la misma en el CTA inline, la comparativa, la cita y la barra fija.

### Psicología del consumo — carga cognitiva y prueba social
- **Reconocimiento sobre recuerdo (Ley de Hick):** iconos familiares (X, Pinterest, WhatsApp, Facebook, Reddit, Telegram, enlace) en lugar de etiquetas de texto; menos opciones visuales, misma función.
- **Ley de Fitts:** objetivos de 48×48 px (44 en móvil), separados 10 px; el pulgar acierta sin precisión quirúrgica.
- **Prueba social (Cialdini):** las cifras reales de Play (p. ej. 4,8★ · 56 ratings; Rider-Waite 4,5★ · 10 ratings) se muestran junto a la decisión, no escondidas.
- **Reciprocidad y coherencia:** la herramienta gratis entrega un resultado completo **antes** de pedir la compra; el precio y el rating están visibles sin letra pequeña. Eso reduce la sensación de trampa y aumenta la probabilidad de probar la app.
- **Aversión a la pérdida suave:** “tu lectura se queda aquí; la app la guarda” sin cuentas atrás falsas ni urgencias inventadas.

### Teoría de juegos — señalización, cooperación y equilibrio
- **Juego de señalización:** una herramienta gratuita completa es una **señal costosa y creíble** de que la app de pago tiene calidad. Si la gratis está bien hecha, la app compite por utilidad real, no por oscuridad.
- **Incentivos alineados:** el usuario comparte porque el resultado le sirve (tarjeta, lectura, enlace); el sitio gana distribución; la app gana confianza. Es un equilibrio cooperativo, no una extracción.
- **Coste de deserción:** no se exige email para usar la herramienta; pedirlo antes del valor es un impuesto que aumenta el abandono. El email/lead magnet aparece después del resultado.
- **Equilibrio de una sola oferta:** dos apps compitiendo en la misma página confunden la señal de precio y valor. Un CTA primario único (oro) y enlaces secundarios fantasma reducen la probabilidad de que el usuario no elija ninguno.

## 3. Cambios aplicados

### Botones de compartir (sitio completo)
- `css/style.css` + `css/style.min.css`: `.share-btn` y `.cm-social-btn` pasan a **círculos de 48×48 px** (44 en móvil), fondo `rgba(214,173,85,.06)`, borde dorado tenue, icono dorado; hover/active relleno dorado con icono oscuro; etiqueta de texto visualmente oculta pero disponible para lectores de pantalla. `aria-label` y `title` se mantienen.
- `js/conversion.js` + `.min.js`: iconos SVG inline también para los anclas antiguas (X, Reddit, Telegram, Facebook, Pinterest, enlace); barra de compartir de herramientas (`.cm-share-bar`) rediseñada con aura de marca e iconos + etiqueta, sin azules ajenos.
- **170 anclas en 34 plantillas** recibieron su icono SVG directamente en el HTML (funcionan aunque el JS no cargue).
- `sw.js`: `CACHE_NAME` sube a `cha0smagick-v10`; y 1.051 HTML actualizan la versión de `style.min.css` y `conversion.min.js` a `?v=20261224a` para evitar la caché vieja.

### Nueva familia de oráculos web gratuitos (5 apps web con embudo completo)
Misma estructura que las demás herramientas: hero + CTA app inline + herramienta + quick answer + “what you get” + tabla gratis vs app + reseña real de Google Play (o nota honesta si no hay reseñas) + FAQ + CTA + barra fija + guías relacionadas.

| Página | Qué hace | Datos / motor | App que vende |
|---|---|---|---|
| `/tools/moon-phase-oracle.html` | Fase, % iluminada, signo lunar con grado y próximas lunas nueva/llena | `astro-core.js` (Sol/Luna Meeus/ELP de la app) | Moon Phases ($3.99, 4.25★/4) |
| `/tools/i-ching-reading.html` | Tirada real de 3 monedas × 6 líneas; hexagrama primario, líneas móviles y transformado | 64 hexagramas de `HexagramData.kt` | I Ching ($3.99; aún sin ratings — se dice) |
| `/tools/rider-waite-tarot-reading.html` | 1 o 3 cartas; imágenes reales; derecha/invertida; consejo; sí/no | 78 cartas de `tarot_data.json` + 78 imágenes optimizadas de la app (2,0 MB) | Rider-Waite Tarot ($9.99, 4.5★/10) |
| `/tools/futhark-rune-oracle.html` | 1 o 3 runas (situación/reto/consejo), derecha/invertida | 24 runas de `Rune.kt` | VÖLVA ($3.99, 5.0★/2) |
| `/tools/goetic-altar.html` | Buscador de los 72 espíritus; ficha-altar con correspondencias y comando de invocación | `entities.json` de Goetic Altar | Goetia ($3.99, 4.8★/6) |

- Datos generados: `data/oracle-tarot.json` (78), `data/oracle-iching.json` (64), `data/oracle-runes.json` (24), `data/oracle-goetia.json` (72); imágenes en `assets/tarot/` (78 webp, 300 px de ancho, ~26 KB/carta).
- Motor y estilos compartidos: `js/web-oracles.js`, `css/web-oracles.css`.
- Enlazadas desde `tools/index.html` (“New: app-grade oracle web apps”), `sitemap.xml` y `llms.txt`.
- Verificado en navegador local: lunar (fase/signo/next), I Ching (tirada + transformado), tarot (3 imágenes cargan), runas (3 símbolos), Goetia (búsqueda `invisibility` → 5 coincidencias, primera Bael).

## 4. Verificación y límites

- `node --check` OK en `web-oracles.js`, `conversion.js/.min.js`, `astro-core.js`, `world-cities.js`, `atomic-tools.js`; JSON de oráculos válidos; 78/78 imágenes presentes; 5/5 URLs en sitemap.
- Probado en local con BrowserOS neo: las cinco herramientas devuelven resultado; la barra de compartir de la nueva página de la luna usa iconos y colores de marca.
- **Límite honesto:** el botón de compartir de las 34 plantillas de blog se verificó en el código servido (iconos inyectados + CSS nuevo); la caché HTTP local de BrowserOS seguía mostrando la versión antigua en una pestaña ya abierta. En producción se fuerza con el bump de versión y `CACHE_NAME v10`.
- **Pendiente:** revisión visual manual página a página de las herramientas propias restantes (ver `docs/design-audit-tools-2026-12-24.md` §4); las 5 nuevas y las 43 atómicas ya comparten la capa visual.

## 5. Qué significó para el embudo

- Un solo CTA primario por página (oro) y uno secundario fantasma; el precio y el rating real aparecen juntos.
- Menos fricción para compartir: un icono reconocible a 48 px, con `aria-label`, en lugar de una caja de color.
- Más confianza: cero testimonios fabricados; cuando no hay reseñas (I Ching) se dice en voz alta.
- Más superficie de captura: cinco consultas de oráculo con intención alta (“moon phase today”, “i ching reading”, “rider waite tarot reading”, “futhark rune oracle”, “goetic altar”) con página propia, datos reales y enlace directo a la app correspondiente.
