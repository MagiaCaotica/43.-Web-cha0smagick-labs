# ReachFront — desmontaje del modelo (25-dic-2026)

> Fuente: páginas leídas con BrowserOS neo el 25-dic-2026: <https://reachfront.ai/>,
> <https://reachfront.ai/tools/growth-engine> y <https://reachfront.ai/about>.
> Los precios, cifras de tracción y nombres de herramientas son **lo que la web declara**;
> no los hemos auditado. Lo que sí está verificado aquí es cómo se describe el producto y
> su embudo.

## 1. Qué es

Un **workspace de marketing de apps** para makers indie de iOS y Android. Su frase: «todo lo
que pasa después de construir» — encontrar dónde promocionar, validar demanda, rankear en
las tiendas y vigilar competidores. Punto de entrada: pegar la ficha de App Store o Google
Play.

## 2. Qué venden (las herramientas)

| # | Herramienta | Trabajo que hace |
|---|---|---|
| 1 | **Growth Engine** | Busca en Reddit y X hilos públicos donde alguien pide, se queja o compara apps como la tuya; filtro de encaje; borrador de respuesta que publica el propio usuario |
| 2 | **ASO Generator** | Títulos, subtítulos y descripciones de App Store / Play con los límites de cada tienda y las keywords de la audiencia |
| 3 | **Keyword Research + Rank Tracker** | Demanda y competencia por keyword; comprobar la posición en tienda en cualquier mercado; re-chequeo diario de las top keywords en el mercado local |
| 4 | **Competitor Watch** | Hasta 5 rivales por app, cada semana: qué cambiaron en título, descripción y rating |
| 5 | Review Intelligence | Temas de reseñas agrupados con IA |
| 6 | ASO Score | Auditoría de ficha (~30 checks, puntuación 0–100) |
| 7 | Idea Validator | Validar demanda antes de construir |
| 8 | Screenshot Studio | Capturas de tienda desde plantillas |
| 9 | Marketing Board | Planificar y llevar el marketing |
| 10 | Herramientas gratis | Checkers de ASO, research de keywords por tienda, rank checker, rating checker, contador de caracteres, generador de campo de keywords, densidad de keywords… |

Las cuatro primeras son el producto real («cuatro trabajos que todo maker tiene tras
publicar»). El resto son satélites que amplían el ticket y alimentan el SEO.

## 3. Cómo ganan dinero

- **Max — 19 $/mes** (15 $/mes con anual): 3 apps, reescrituras de ficha ilimitadas,
  300 chequeos de keyword + 100 de rank al mes (20 mercados), 3 keywords/app re-chequeadas
  a diario en el mercado local, Growth Engine con escaneos diarios y borradores, 5 rivales
  por app/semana, 10 informes/mes.
- **Studio — 49 $/mes** (39 $/mes con anual): todo Max para 10 apps, 5 keywords/app diarias,
  40 mercados, 50 informes/mes, 10 review reports/mes, reescaneos instantáneos, soporte
  prioritario.
- **Prueba**: 7 días gratis en Max mensual, tarjeta por delante; cobran el día 8 si no
  cancelas. Studio y anual no tienen prueba.
- **Anclaje de precio**: «las plataformas ASO enterprise empiezan en 200 $/mes»; ellos se
  colocan como el precio del que de verdad construye apps.
- **Cifras que declaran** (no verificadas): 3.900+ makers registrados, 3.100+ apps añadidas,
  132.000+ conversaciones encontradas en Reddit y X, 3.300+ fichas puntuadas.

### Embudo observado

1. **SEO de cola larga con herramientas gratis**: cada checker (`app-store-aso-checker`,
   `google-play-keyword-research`, `app-rank-checker`, `character-counter`, etc.), guías,
   curso gratis, blog, changelog. El checker te da un resultado sin registro → te registras
   para arreglarlo.
2. **Registro → prueba de 7 días con tarjeta** → suscripción mensual/anual.
3. **Retención por cadencia**: escaneo nocturno de Growth Engine, re-chequeo diario de
   keywords, resumen de los lunes por email, watch semanal de rivales. El dato caduca
   (los hilos y los rankings cambian), y por eso es suscripción y no compra única.
4. **Built in public**: changelog, X (`@reachfront_ai`), roadmap guiado por usuarios.

## 4. El Growth Engine, paso a paso (lo que el usuario quiere copiar)

1. **Dispara ~20 búsquedas por app** derivadas del nombre, la descripción y la categoría de
   la ficha. El usuario no mete keywords ni elige subreddits.
2. **Busca en posts públicos de Reddit y X** (solo públicos; no inicia sesión en cuentas).
3. **Un check de IA por hilo**: ¿recomendar tu app en ese hilo ayudaría de verdad a quien
   pregunta? Es sí/no, no un score de intención. Los que no, no llegan a la lista.
4. **Ordena** los que pasan por reciente y engagement; muestra fecha del post; **oculta los
   de más de 180 días**.
5. **Borrador de respuesta por hilo** (en X, recortado a la longitud del post).
6. **Publica el usuario**: edita el borrador y responde desde su cuenta. ReachFront **nunca
   autopostea**.
7. **Estados** Guardado / Respondido / Descartado, con deshacer.
8. **Escaneo nocturno** (~1:00 en la zona del usuario) sobre las 24 h previas, tras el
   primer escaneo; en Max, 3 escaneos manuales completos al mes.

Sus propios límites declarados: los resultados pueden ser viejos o de países concretos
(sesgo hacia comunidades en inglés, a menudo de EE. UU.); no se eligen subreddits ni país;
es un buscador y un borrador, no un autopublicador; hay que respetar las reglas de cada
comunidad.

## 5. Por qué funciona (lectura)

- Ataca el cuello de botella real del indie: **distribución**, no build.
- Vende **el criterio** (dónde postear, qué escribir) y deja fuera la parte con riesgo
  reputacional (publicar). Eso hace el producto utilizable sin marcas quemadas.
- Las herramientas gratis producen el dato que engancha (tu score, tus keywords) y capturan
  búsquedas de cola larga que los blogs no responden.
- Precio de indie + prueba de 7 días con tarjeta: reduce fricción sin ser gratis para
  siempre.

## 6. Qué pasamos a Cha0smagick Labs

La copia para nuestro catálogo (sin suscripción, sin su marca, sin su SaaS) está en
`docs/reach-cha0smagick-2026-12-25.md`. El primer barrido real hecho hoy, con hilos
verificados y borradores, en `docs/reach-leads-2026-12-25.md`.
