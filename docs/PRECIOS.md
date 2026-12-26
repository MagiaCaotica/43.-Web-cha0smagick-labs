# Estudio completo de precios de las app — 26-dic-2026

> **Estado (26-dic-2026): referencia. Precios actuales CONGELADOS por decisión del dueño.**
> No se ejecutan las subidas propuestas aquí; no se bajan precios ni se repiten promos.
> Este documento queda como estudio y base para una decisión futura. Resumen estructurado:
> `data/pricing-study-2026-12-26.json` y tablas `app_pricing` / `competitor_prices`.
>
> **Qué es:** estudio de fijación de precios de las 12 apps de pago de Cha0smagick Labs.
> **Material:** 181 cargos de Google Play (2-jun a 30-nov-2026, `data/cha0smagick.db`),
> catálogo verificado el 24-dic-2026 (`data/play-catalog.json`), fichas de Play
> (`_play-listings.json`), plan A4/F10 y objetivo de 5.000 US$/mes, y una muestra de
> competidores de Play Store (US) del 26-dic-2026.
> **Límite:** precios de lista en USD por app; no se toca Play Console; no se proponen
> suscripciones, anuncios ni bajar del mínimo de 3,99 US$ ni subir del máximo de 9,99 US$.

## 0. Respuesta corta

**La conclusión primero:** el catálogo está bien orientado en el extremo alto y en el
suelo, pero tiene **cuatro precios por debajo de su valor real** y **dos promociones
permanentes que deben retirarse**. No hay base para bajar ningún precio.

| App | Precio catálogo 24-dic | Precio efectivo vendido | Recomendación | Cambio |
|---|---:|---:|---:|---|
| Chaos Sigil Maker | 3,99 | 3,99 | **4,99** | +1,00 |
| Arcana Goetia | 3,99 | 3,99 | **6,99** | +3,00 |
| Dream Machine | 3,99 | 3,99 | **4,99** | +1,00 |
| PSI GYM | 3,99 | 2,99 (promo) | **3,99** | retirar promo |
| VÖLVA / Norse Rune | 3,99 | 3,99 | **3,99** | mantener |
| Moon Phases | 3,99 | 3,99 | **3,99** | mantener |
| I Ching | 3,99 | 3,99 | **3,99** | mantener |
| Astral Lab | 6,99 | 6,99 | **7,99** | +1,00 |
| Tarot Rider-Waite | 9,99 | 9,99 | **9,99** | mantener |
| NOCTEM | 9,99 | 14,99 (histórico) | **9,99** | mantener (ya bajado) |
| Eerie Roads | 9,99 | 9,99 | **9,99** | mantener |
| Lucid Dream | 9,99 | 8,99 (promo) | **9,99** | retirar promo |

**Efecto a volumen constante** (181 cargos históricos, mismos reembolsos por app):
el neto de 6 meses pasa de **667,19 US$** con el catálogo actual a **811,76 US$** con la
recomendación: **+21,7%**, de 111,20 a 135,29 US$/mes. El neto por cargo pasa de
**3,69 a 4,48 US$**. Esta cifra es un techo: todo lo que caigan las unidades por debajo
del umbral de equilibrio de cada app se come la mejora.

**Y la letra honesta:** el objetivo de **5,20 US$ netos por cargo** no se alcanza con
estos precios ni con la oleada uniforme del plan A4. Con la razón observada
neto/lista de 0,821 y la tasa media de reembolsos del 7,7%, **hacen falta 6,99 US$ de
lista para llegar a 5,20 netos por cargo**. Solo 6 de las 12 apps quedan a 6,99 o más;
las otras 6 son apps de entrada a 3,99–4,99 US$. El 5,20 es una meta de
**mix**, no un precio para cada app: exige que ~34 de los 181 cargos (19%) pasen del
peldaño 4,99 al de 9,99, o que la lista media de los cargos pagados suba un 16%
(de 5,92 a 6,86).

---

## 1. Método, fuentes y calidad del dato

### 1.1 Especialistas cargados y qué se tomó de cada uno

- **`data/data-analyst`**: consulta exhaustiva de `play_sales`, `play_monthly` y
  `hotmart_sales` en SQLite; separación de cargos y reembolsos; concentración;
  correlaciones con n=12 apps. Los hechos que siguen salen de esas consultas.
- **`soc/economista`**: el precio como incentivo; separación entre ingreso por unidad
  y volumen; umbrales de break-even en lugar de elasticidades inventadas; análisis de
  sensibilidad y de "qué conclusión desaparece si el parámetro incierto se equivoca".
- **`research/market-researcher`**: mapeo competitivo y precios de referencia de la
  muestra de Play Store US del 26-dic-2026; diferenciación entre pago único y
  suscripción; comparación con el coste anual de la suscripción líder.
- **`research/ab-test-analysis`**: tamaño de muestra y potencia; por qué con 1–15
  cargos por app no se puede declarar "significativo" nada; reglas de decisión por
  umbral de break-even y no por p-valor.
- **`biz/assumption-mapping`**: supuestos ordenados por importancia y evidencia;
  el supuesto más peligroso es "subir precio no sube los reembolsos", y los datos lo
  contradicen (ver §2.4).
- **`biz/product-manager`** no se usó para números; solo para el marco de tienda y
  catálogo.

### 1.2 Fuentes concretas

| Fuente | Fecha | Qué se leyó |
|---|---|---|
| `data/cha0smagick.db` | ingest 25-dic-2026 | `play_sales` (181 filas), `play_monthly` (6 meses), `products`, `hotmart_monthly` |
| `data/reporting/quarterly-2026-12-13.json` | 13-dic-2026 | ventana de ventas 2-jun a 30-nov-2026; sanity check de reembolsos |
| `data/play-catalog.json` | verificado 24-dic-2026 | precio de lista, rating, rating_count, installs_tier, promo_price_usd |
| `_play-listings.json` | listados cargados en Play | descripciones largas usadas para valorar contenido |
| `docs/archive/a4-precios-promociones-2026-12-25.md` | 25-dic-2026 | plan anterior de oleadas y objetivo 5,20 |
| `docs/archive/plan-5000-apps-curso-2026-12-25.md` | 25-dic-2026 | meta de 3.000 US$/mes de Play; contexto |
| Play Store US (búsqueda pública `gl=US&hl=en`) | 26-dic-2026 | precios de pago único y modelos de las 12 categorías |
| Páginas de precios públicas / resúmenes de tienda (App Store US y Play) | dic-2026 | suscripciones de Co-Star, Labyrinthos, Oniri, Lucidity, Shape, LucidMe, Moonly, GhostTube |

### 1.3 Límites del dato (leer antes de usar los números)

1. **Ventana de 6 meses, sin diciembre-2026**: la instantánea de ventas termina el
   30-nov-2026. Diciembre no está medido; no se extrapola.
2. **181 cargos en total, 1–73 por app**: es suficiente para saber de dónde sale el
   dinero; **no** para estimar elasticidad-precio con precisión. No hay datos de
   visitas a la ficha ni de conversión.
3. Los **reembolsos** son las líneas `status = Charged` con `usd = 0.00`. La prueba:
   suman 14, y `play_monthly.refunds` suma 14 (2+1+2+3+3+3) en los mismos meses.
   No se puede distinguir reembolso voluntario, contracargo o anulación de Google.
4. **No hay acceso a Play Console**: no se ven impresiones de ficha, instalaciones
   netas, conversión, ni precio real por país configurado. El precio por país es el
   ajuste automático de Google, no una decisión verificada.
5. **Muestra competitiva**: los 20 primeros resultados de Play para cada término, en
   la tienda US, el 26-dic-2026. No es auditoría país por país ni incluye iOS. Los
   precios de suscripción salen de páginas públicas de dic-2026; pueden variar por
   promoción, país y prueba gratuita.
6. **BrowserOS neo no estaba conectado**: el MCP devolvió `ECONNREFUSED` dos veces.
   Las lecturas de Play se hicieron con fetch público de las páginas, no con el
   navegador con sesión. Los datos de Play Console no se verificaron en vivo.
7. La diferencia entre la suma de `play_sales.usd` (687,84) y `play_monthly.usd_net`
   (681,23) es de 6,61 US$ por redondeos/orphans de la conciliación mensual. Se usa
   **687,84** para el análisis por app y **681,23** cuando se cita el reconciliado.

---

## 2. La realidad medida

### 2.1 El negocio de apps en 6 meses

| Métrica | Valor | Lectura |
|---|---:|---|
| Cargos | 181 | ~30,2 al mes |
| Reembolsos | 14 (7,73% de cargos) | ~2,3 al mes |
| Bruto | 950,69 US$ | 158,45/mes |
| Reembolsado | 99,98 US$ (10,52% del bruto) | 16,66/mes |
| Neto sumado por líneas de venta | 687,84 US$ | 114,64/mes |
| Neto reconciliado (`play_monthly`) | 681,23 US$ | 113,54/mes |
| Fee de Play + impuestos (residual) | 169,48 US$ (17,83% del bruto) | lo que se queda la plataforma |
| Neto por cargo (líneas) | 3,80 US$ | incluye reembolsos como cargo |
| Neto por cargo (reconciliado) | 3,76 US$ | coincide con la cifra que usa el plan |
| App con más ingresos | Chaos Sigil Maker (236,97) | 34,5% del neto |
| 4 apps top | 524,68 US$ | **76,3% del neto** |

**Concentración:** Chaos Sigil Maker 236,97 (34,5%), NOCTEM 100,93 (14,7%), Arcana
Goetia 95,81 (13,9%), Tarot Rider-Waite 90,97 (13,2%). Las otras 8 apps suman
163,16 US$ en seis meses (23,7%).

**Por app, ventana completa:**

| App | Cargos | Reemb. | Neto US$ | Neto/cargo | Neto/cargo pagado | Precio efectivo vendido | Precio lista 24-dic | Rating (n) | Installs |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| Chaos Sigil Maker | 73 | 1 | 236,97 | 3,25 | 3,29 | 3,99 | 3,99 | 5,00 (24) | 50+ |
| Arcana Goetia | 31 | 2 | 95,81 | 3,09 | 3,30 | 3,99 | 3,99 | 4,83 (6) | 50+ |
| Dream Machine | 11 | 0 | 35,77 | 3,25 | 3,25 | 3,99 | 3,99 | 5,00 (1) | 10+ |
| PSI GYM | 15 | 0 | 36,46 | 2,43 | 2,43 | 2,99 | 3,99 | 5,00 (4) | 10+ |
| VÖLVA / Norse Rune | 7 | 0 | 23,10 | 3,30 | 3,30 | 3,99 | 3,99 | 5,00 (2) | 10+ |
| Moon Phases | 6 | 1 | 16,54 | 2,76 | 3,31 | 3,99 | 3,99 | 4,25 (4) | 10+ |
| I Ching | 3 | 1 | 6,54 | 2,18 | 3,27 | 3,99 | 3,99 | sin rating (0) | 10+ |
| Astral Lab | 8 | 3 | 29,16 | 3,65 | 5,83 | 6,99 | 6,99 | 4,67 (3) | 5+ |
| Tarot Rider-Waite | 13 | 2 | 90,97 | 7,00 | 8,27 | 9,99 | 9,99 | 4,50 (10) | 10+ |
| NOCTEM | 12 | 4 | 100,93 | 8,41 | 12,62 | 14,99 | 9,99 | 5,00 (1) | 10+ |
| Eerie Roads | 1 | 0 | 8,20 | 8,20 | 8,20 | 9,99 | 9,99 | 5,00 (1) | 1+ |
| Lucid Dream | 1 | 0 | 7,39 | 7,39 | 7,39 | 8,99 | 9,99 | sin rating (0) | 0+ |

Notas de la tabla:

- **PSI GYM** se vendió a 2,99 en los 15 cargos, aunque el catálogo lista 3,99.
- **Lucid Dream** se vendió a 8,99 en su único cargo; lista 9,99 con promo 8,99 marcada.
- **NOCTEM** se vendió a 14,99 en sus 12 cargos; el catálogo ya lo tiene a 9,99.
  14,99 estaba por encima del máximo de 9,99 de la regla de la casa.
- **Astral Lab** tiene 3 reembolsos de 8 cargos (37,5%): el neto/cargo se hunde a 3,65
  aunque el pagado sea 5,83.
- **Arcana Goetia** promedia 3,09/cargo (2 reembolsos de 31); **Tarot** 7,00 (2 de 13).
- **Eerie Roads** y **Lucid Dream** tienen un solo cargo cada una: cualquier lectura
  de su precio es anecdótica.

### 2.2 La arquitectura actual de precios

El catálogo tiene tres escalones: **7 apps a 3,99**, **1 a 6,99** (Astral) y **4 a 9,99**
(Tarot, NOCTEM, Eerie Roads, Lucid Dream). La distribución de ingresos por escalón:

| Escalón | Apps | Cargos | Reembolsos | Neto US$ | Neto/cargo | % del neto |
|---|---|---:|---:|---:|---:|---:|
| 3,99 (7 apps) | 7 | 146 | 5 (3,4%) | 451,19 | 3,09 | 65,6% |
| 6,99–9,99 (5 apps) | 5 | 35 | 9 (25,7%) | 236,65 | 6,76 | 34,4% |

**El escalón alto es el 19,3% de los cargos y el 34,4% del neto.** El escalón de 3,99
es el 80,7% de los cargos y el 65,6% del neto. Ninguna app del escalón alto tiene
volumen propio: su peso viene de NOCTEM y Tarot, con Eerie y Lucid aportando 1 cargo
cada una.

### 2.3 Economía unitaria real: la razón 0,821

En las líneas de venta de EE.UU., sin reembolsos, el neto es **0,821 × precio de lista**
(mediana 0,8212; rango observado 0,8195–0,8220 en 12 apps y en precios de 2,99 a
14,99). Es decir, el 17,9% del precio se va entre el fee de Play (10% + 5% de billing
fee en US/UK/EEE desde el 30-jun-2026; 15% en el resto hasta 2027) y tasas. Para este
estudio se usa **0,821**, que es el dato medido, no el 0,85 que asumía el plan A4.

| Lista US$ | Neto/cargo antes de reembolsos (×0,821) | Neto/cargo con reembolso medio del 7,7% |
|---:|---:|---:|
| 3,99 | 3,28 | 3,02 |
| 4,99 | 4,10 | 3,78 |
| 5,99 | 4,92 | 4,54 |
| 6,49 | 5,33 | 4,92 |
| **6,99** | **5,74** | **5,30** |
| 7,49 | 6,15 | 5,68 |
| 7,99 | 6,56 | 6,05 |
| 8,99 | 7,38 | 6,81 |
| 9,99 | 8,20 | 7,57 |
| 14,99 | 12,31 | 11,36 |

**Consecuencia directa:** el plan A4 dice que 5,99 deja ~5,09 netos por cargo; con el
0,821 medido, 5,99 deja **4,92 antes de reembolsos** y **4,54 después del 7,7%**. Para
5,20 netos por cargo hacen falta **6,86 US$ de lista** (≈6,99) si se cuenta el
reembolso medio; **6,33** si se mide antes de reembolsos. Por eso una oleada uniforme
a 5,99 **no cumple** el 5,20: el punto de partida del plan tiene un error de fee
(0,85 en vez de 0,821) y omite el reembolso.

### 2.4 El hallazgo que cambia el precio: los reembolsos suben con el escalón

| Grupo | Cargos | Reembolsos | Tasa | Neto/cargo |
|---|---:|---:|---:|---:|
| Apps a 3,99 | 146 | 5 | 3,4% | 3,09 US$ |
| Apps a 6,99 o más | 35 | 9 | 25,7% | 6,76 US$ |

Prueba exacta de Fisher (reembolsos alto vs bajo): **p = 0,00014**. La asociación es
grande y no se explica por azar. En palabras de economista: **la demanda no solo reacciona
bajando unidades; reacciona devolviendo**. Las apps caras tienen tres veces más
probabilidad de terminar en reembolso que las de 3,99. La tasa alta es ruidosa (n=35;
NOCTEM 4/12, Astral 3/8, Tarot 2/13) pero la dirección es consistente con el resto
del mercado: una compra de 9,99–14,99 se arrepiente más fácil que una de 3,99.

Aun así, el escalón alto gana más por cargo: **6,76 US$ vs 3,09 US$ (2,2×)**. El
reembolso no borra la ventaja del precio alto; la recorta. Lo que sí implica es que
**cada subida de precio debe mirar la tasa de reembolso de la app, no solo las
unidades**. Un aumento que sube los reembolsos del 3,4% al 20% sigue ganando por
unidad, pero pierde el margen que justificaba el salto.

### 2.5 ¿El precio explica las unidades? No.

Con 12 apps y los cargos de 6 meses:

- Spearman precio de lista vs cargos: **ρ = −0,33, p = 0,30**.
- Pearson log(cargos) vs log(precio): **r = −0,48, p = 0,12**.

No hay relación estadísticamente distinguible de cero. La diferencia entre Chaos Sigil
Maker (73 cargos) y Eerie Roads (1 cargo) no se explica por 3,99 vs 9,99: se explica
porque Sigil Maker tiene **24 valoraciones / 15 reseñas escritas / 50+ instalaciones** y
Eerie Roads tiene **1 valoración / 1+ instalaciones**. La prueba social y la distribución
manda; el precio es un multiplicador de lo que ya entra, no el grifo.

Esto tiene dos consecuencias:

1. **Bajar el precio para vender más no está demostrado** en estos datos. El único
   experimento natural (PSI GYM a 2,99) vendió 15 unidades en 6 meses, 2,5/mes, frente
   a las 12/mes de Sigil Maker a 3,99. El precio bajo no creó volumen.
2. **La subida debe ser conservadora en volumen** y medirse contra el umbral de
   break-even, no contra la esperanza de que "el precio no afecta".

### 2.6 Dónde están las ventas: mercado y moneda

- **31 países** en 6 meses. EE.UU.: 88 cargos (48,6%) y 315,46 US$ (45,9%), neto medio
  3,58/cargo. Top 5 (US, GB, DE, MX, BR): 126 cargos, 69,6%.
- En las apps de 3,99, el neto/cargo fuera de EE.UU. está a ±0,1 del de EE.UU. (ej.
  Chaos Sigil Maker: 3,19 US incluyendo reembolsos; 3,31 no-US. Arcana: 3,06 vs 3,12).
  El ajuste automático de Google mantiene la paridad de desarrollador; las diferencias
  grandes vienen de reembolsos y de apps de 9,99.
- Países con neto/cargo más bajo en promedio: Brasil 2,67 (8 cargos), DO 1,91 (3),
  PE 2,88, TH 2,90. No son una fuga: es precio local más bajo y reembolsos.
- El lista en USD es la palanca principal; el precio local ya está ajustado. Si se
  toca, hacerlo en Play Console por país y refrescar tipos **trimestralmente** (Google
  no refresca solo los precios locales; los congela el día que se fijan).

### 2.7 Ventas por país (top 10)

| País | Cargos | Neto US$ | Neto/cargo |
|---|---:|---:|---:|
| US | 88 | 315,46 | 3,58 |
| GB | 13 | 47,83 | 3,68 |
| DE | 9 | 36,23 | 4,03 |
| MX | 8 | 30,44 | 3,80 |
| BR | 8 | 21,39 | 2,67 |
| AU | 7 | 43,12 | 6,16 |
| IT | 7 | 26,11 | 3,73 |
| NL | 4 | 22,02 | 5,50 |
| ES | 4 | 13,42 | 3,35 |
| CO | 3 | 10,77 | 3,59 |

---

## 3. Competencia y anclas de valor (Play Store US, 26-dic-2026)

### 3.1 Lo que se encontró por categoría

| App nuestra | Comparables pagos (pago único) | Suscripción líder de la categoría | Sustitutos gratis | Techo de pago razonable |
|---|---|---|---|---|
| Chaos Sigil Maker | Sigil Suite 3,99; Chaos Magick Sigil 3,49; Sigil: Magic Square 3,99 | no se observa líder de suscripción en la muestra | decenas de generadores gratis; herramienta web propia gratis | **3,99–4,99** |
| Arcana Goetia | no hay app de 72 espíritus de pago en la muestra; sí utilities de sigilo a 3,49–3,99 | no se observa | PDFs y webs gratis de la Goetia | **6,99** (por contenido de grimorio, no por app) |
| Tarot Rider-Waite | top de tarot gratis con IAP; Labyrinthos gratis + Premium | Labyrinthos 9,99/mes, 24,99/trimestre, 89,99/año | decenas de tarot gratis | **9,99** (tope de la casa) |
| Astral Lab | top de carta natal gratis con IAP (Co-Star, TimePassages, AstroMatrix…) | Co-Star Pro 8,99/mes; Eros 6,99/mes; anual 107,88 aprox. | calculadoras web gratis; AstroMatrix gratis | **7,99–9,99** |
| Lucid Dream | Lucid Dream Diary 2,99; Dream Journal Ultimate 2,99; Awoken 4,99 una vez | Oniri 59,99/año; Lucidity 48–49,99/año; Shape 79/año; LucidMe 69/año | Awoken gratis con anuncios; apps gratuitas | **9,99** (tope; entre pago único y suscripción) |
| Dream Machine | Awoken 4,99 una vez; Dream Journal Ultimate 2,99 | mismas de arriba (48–79/año) | apps de diario gratis | **4,99** |
| NOCTEM | Spirit Talker 5,49; Necrophonic 9,99; Ovibox 9,99; Spirit Talker 4,99; Ghost Finder Pro 14,99 | GhostTube 2,99/mes, 11,99–12,99/año, bundle 49,99; Ghost Hunting Tools 4,99/mes o 17,99/año | GhostTube gratis; decenas de kits gratis | **9,99** (tope de la casa) |
| Moon Phases | Phases of the Moon Pro 1,99; Deluxe Moon 3,99; My Moon Phase Pro 3,99 | Moonly 3,99–9,99/mes, 19,99–59,99/año, lifetime 39,99 | calendarios lunares gratis | **3,99** |
| VÖLVA / Runes | ORACLE 2,99; Runes Elder Futhark 1,99; Runes & Tarot 6,49 | poca suscripción en la muestra | decenas de oráculos de runas gratis | **3,99–4,99** |
| I Ching | ORACLE 2,99; resto top gratis | no se observa | decenas de I Ching gratis | **3,99** |
| PSI GYM | ninguno pago en el top de «esp test zener» | no se observa | Zener/ESP tests gratis | **3,99** (suelo) |
| Eerie Roads | ninguno pago en «paranormal map / ghost radar»; Haunted Map gratis | no se observa | mapas y radares gratis | **9,99 sin ancla** (ver §5.11) |

### 3.2 La comparación que importa: suscripción anual vs pago único

- **Labyrinthos** cuesta 89,99 US$/año (o 9,99/mes) → nuestro tarot a 9,99 una vez
  cuesta **1,1 meses** de la suscripción líder.
- **Co-Star Pro** cuesta 8,99 US$/mes (~107,88/año) → nuestra carta natal a 7,99 una vez
  cuesta **0,89 meses**.
- **Oniri / Lucidity / Shape / LucidMe** cuestan 48–79 US$/año → nuestra app de sueño
  lúcido a 9,99 una vez cuesta **2–2,5 meses** del más barato.
- **Moonly** cuesta 19,99–59,99/año (3,99–9,99/mes) → nuestra luna a 3,99 una vez
  cuesta **menos de un mes**.
- **GhostTube** cuesta 2,99/mes o 11,99/año, con bundle de 49,99 → NOCTEM a 9,99 una
  vez es **menos que un año** de GhostTube, y **un quinto** del bundle.

Conclusión de valor: **nuestro pago único está infravalorado frente a la suscripción**.
Si el cliente compara con el coste anual, casi todo el catálogo podría valer 9,99. La
razón por la que no se recomienda eso es la otra comparación, la que de verdad hace el
comprador: **la app gratis**. El usuario no compara con Labyrinthos; compara con el
generador web gratis, con el PDF de la Goetia y con «Tarot gratis» de Play. Por eso
las apps de utilidad simple se quedan en 3,99–4,99 y solo las que sustituyen un
trabajo completo (grimorio, baraja, kit de campo, carta natal) suben al tope.

### 3.3 Posicionamiento de precio

La casa es **«pago único, offline, sin cuenta, sin anuncios, sin suscripción»**. Eso
es un argumento de valor, no un descargo: el comprador paga una vez y evita una
suscripción de 30–90 US$/año. El precio debe comunicar esa diferencia, pero sin
romper el impulso: 3,99–4,99 es compra por curiosidad; 6,99–9,99 es compra de
practicante. La frontera entre ambos es el contenido demostrable (72 espíritus, 78
cartas, 64 hexagramas, 5 herramientas de campo) y la prueba social (valoraciones).

---

## 4. Valor y segmentos: qué justifica cada escalón

### 4.1 Segmentos de comprador

| Segmento | Qué compara | Sensibilidad | Banda que tolera | Apps |
|---|---|---|---|---|
| **Curioso / impulso** | «¿más de 4 dólares por una app de una sola función?» | alta | 3,99–4,99 | Moon, Runes, I Ching, PSI GYM, Dream Machine, Chaos Sigil Maker |
| **Practicante** | «¿esto reemplaza mi libro/baraja/suscripción?» | media | 6,99–9,99 | Goetia, Tarot, Astral, Lucid Dream |
| **Profesional / creador** | «¿me ahorra un kit de 50 $ o una suscripción de 60–90 $/año?» | baja | 9,99 | NOCTEM, Tarot, Astral |
| **Explorador urbano / regalo** | «¿es único y me lo puedo llevar?» | alta | 9,99 solo con prueba; si no, no compra | Eerie Roads |

### 4.2 Palancas de valor, en orden de fuerza

1. **Contenido completo**: 72 espíritus (Goetia), 78 cartas (Tarot), 64 hexagramas
   (I Ching), 24 runas (VÖLVA), 5 instrumentos (NOCTEM), carta natal con casas y
   aspectos (Astral). El comprador no paga la app: paga el contenido ya hecho.
2. **Herramientas que trabajan solas**: binaurales + temporizador + diario (Lucid
   Dream); realidad programada + diario (Dream Machine); planificador lunar (Moon);
   generador con 6 alfabetos y kameas (Sigil Maker).
3. **Offline, privacidad, sin cuenta**: es el mismo en todas; no diferencia entre
   apps, pero justifica el pago frente a la web que pide registro o conexión.
4. **Prueba social**: 5,0★/24 (Sigil Maker) y 4,83★/6 (Goetia) son los únicos activos
   que permiten pedir más que el comparable pago de 3,99. Sin reseñas, el precio alto
   se percibe como riesgo (y se reembolsa).
5. **Marca**: la casa es desconocida en Play; no se puede cobrar «marca» todavía.

### 4.3 Regla de escalón

- **3,99** = una función, sustituible por gratis, poca prueba social → precio de
  entrada. Solo se sube si hay evidencia de valor completo y prueba.
- **4,99** = una función con ejecución claramente superior o contenido medio; mantiene
  el impulso.
- **6,99** = referencia de contenido (grimorio) o app con reemplazo directo de una
  suscripción, con prueba social.
- **7,99** = cálculo profundo (carta natal) o programa de práctica con audio.
- **9,99** = suite, colección completa o kit de campo; tope de la regla de la casa y
  ancla contra suscripción.

---

## 5. Precio recomendado app por app

### 5.1 Tabla maestra

`Neto/cargo esperado` = lista recomendada × 0,821 × (1 − tasa de reembolso histórica
de esa app). Con 1–15 cargos por app es orientativo; la última columna es la caída de
unidades que deja el ingreso igual (break-even), comparando con el precio efectivo
histórico.

| App | Lista 24-dic | Precio efectivo | Recomendado | Neto/cargo esperado | Cambio en lista | Caída de unidades que iguala ingreso | Papel |
|---|---:|---:|---:|---:|---:|---:|---|
| Chaos Sigil Maker | 3,99 | 3,99 | **4,99** | 4,04 | +25,1% | 20,0% | motor de volumen |
| Arcana Goetia | 3,99 | 3,99 | **6,99** | 5,37 | +75,2% | 42,9% | grimorio de referencia |
| Dream Machine | 3,99 | 3,99 | **4,99** | 4,10 | +25,1% | 20,0% | entrenador de lucidez |
| PSI GYM | 3,99 | 2,99 | **3,99** | 3,28 | vs efectivo +33,4% | 25,1% (vs 2,99) | entrenador estadístico |
| VÖLVA / Norse Rune | 3,99 | 3,99 | **3,99** | 3,28 | 0 | — | oráculo de entrada |
| Moon Phases | 3,99 | 3,99 | **3,99** | 2,73* | 0 | — | utilidad de entrada |
| I Ching | 3,99 | 3,99 | **3,99** | 2,18* | 0 | — | referencia de entrada |
| Astral Lab | 6,99 | 6,99 | **7,99** | 4,10* | +14,3% | 12,5% | cálculo profundo |
| Tarot Rider-Waite | 9,99 | 9,99 | **9,99** | 6,94* | 0 | — | colección completa |
| NOCTEM | 9,99 | 14,99 | **9,99** | 5,47* | 0 (ya corregido) | vs 14,99: necesita +50,1% | kit de campo |
| Eerie Roads | 9,99 | 9,99 | **9,99** | 8,20 | 0 | — | apuesta única |
| Lucid Dream | 9,99 | 8,99 | **9,99** | 8,20 | vs efectivo +11,1% | 10,0% (vs 8,99) | programa de práctica |

\* Apps con 1–3 reembolsos sobre muestras pequeñas (Moon 1/6, I Ching 1/3, Astral 3/8,
Tarot 2/13, NOCTEM 4/12). El neto/cargo esperado usa esa tasa; si la tasa vuelve al
3,4% del escalón bajo, sube. No usar estas tasas como precisión de laboratorio.

### 5.2 Chaos Sigil Maker — 3,99 → **4,99**

- **Hechos:** 73 cargos (40,3% de todos los cargos), 1 reembolso (1,4%), 236,97 US$
  (34,5% del neto), 5,0★/24 valoraciones/15 reseñas, 50+ instalaciones, meses estables
  (11, 7, 12, 14, 17, 12). Es la única app con tracción y prueba social real.
- **Competencia:** Sigil Suite 3,99, Chaos Magick Sigil 3,49, decenas de gratis; la
  herramienta web de la casa ya genera sigilos gratis.
- **Cálculo:** 4,99 × 0,821 = 4,10 por cargo antes de reembolso; 4,04 con su 1,4% de
  reembolsos. El +25,1% de ingreso por cargo tolera una caída de unidades del **20%**
  (de 12,2 a 9,7 cargos/mes). Con 24 valoraciones 5,0 y 50+ instalaciones, el salto es
  creíble; 5,99 obligaría a tolerar una caída del 33% y quedaría 50% por encima del
  pago comparable más caro. **4,99 es el escalón correcto ahora.**
- **Riesgo:** es el motor; si las unidades caen más del 20% en 28–56 días, volver a
  3,99. Si aguanta con caída ≤10%, evaluar 5,99 en la siguiente revisión (6,99 no:
  el foso de precios paid es 3,49–3,99).

### 5.3 Arcana Goetia — 3,99 → **6,99**

- **Hechos:** 31 cargos, 2 reembolsos (6,5%), 95,81 US$, 4,83★/6 valoraciones, 50+
  instalaciones; contenido de 72 espíritus con sello, rango, correspondencias,
  invocación, timing planetario, altar y registro. Es un grimorio, no una utilidad.
- **Competencia:** no hay app de 72 espíritus de pago en la muestra; las utilities de
  sigilo están a 3,49–3,99; el ancla real es el libro físico y los PDF gratis.
- **Cálculo:** 6,99 × 0,821 = 5,74; con su 6,5% de reembolsos, **5,37/cargo** → supera
  por primera vez el umbral de 5,20. El +75% de precio tolera una caída del **42,9%**
  de unidades (de 5,2 a 3,0 cargos/mes). A 5,99, el neto con su propio 6,5% de
  reembolsos es 4,60 y no alcanza el objetivo; 6,99 es el mínimo que lo cumple.
- **Riesgo:** es la subida más agresiva. Si los reembolsos suben al 25%, el neto baja
  a 4,30/cargo y la caída tolerada se reduce al 28%. **Umbral de reversión:** si las
  unidades caen más del 43%, o si los reembolsos superan el 25% y el neto total de la
  app cae por debajo del periodo anterior, volver a 5,99 (no a 3,99).

### 5.4 Dream Machine — 3,99 → **4,99**

- **Hechos:** 11 cargos, 0 reembolsos, 35,77 US$, 5,0★/1, 10+; entrenamiento
  estructurado MILD/WILD/SSILD, recordatorios y diario.
- **Competencia:** Awoken cuesta 4,99 una vez (y la versión gratis tiene anuncios y
  está abandonada desde 2024); las suscripciones de sueño valen 48–79 US$/año; DJU 2,99.
- **Cálculo:** 4,99 → 4,10/cargo; +25,1% tolera caída del 20%. Queda alineado con
  Awoken 4,99 y muy por debajo de la suscripción. **4,99.**
- **Riesgo:** compite consigo misma con Lucid Dream (9,99). La diferencia debe estar
  clara en la ficha: Dream Machine = entrenamiento + diario; Lucid Dream = binaurales +
  temporizador OBE. Si no se explicita, el comprador ve dos apps de sueño a precios
  distintos y desconfía. **No bajar Lucid Dream para igualarlas**; separar el mensaje.

### 5.5 PSI GYM — 3,99 listado, vendida a 2,99 → **3,99** (retirar promo)

- **Hechos:** 15 cargos, todos a 2,99 (2,43 neto/cargo), 0 reembolsos, 5,0★/4, 10+.
  El catálogo lista 3,99 pero la app cobró 2,99 en toda la ventana; la promoción de
  2,99 está marcada el 21-oct y hay que verificar si sigue viva en Play Console.
- **Competencia:** ningún test ESP de pago en el top; todos gratis. Es un producto de
  hábito, no de impulso caro.
- **Cálculo:** pasar de 2,99 efectivo a 3,99 de lista sube el neto por cargo de 2,43 a
  **3,28 (+35%)** y solo necesita retener el **75%** de las unidades (caída ≤25%). Es
  el suelo de la regla de la casa; no hay razón para dejarla por debajo.
- **Riesgo:** si la promo sigue activa, retirarla ya. Vender a 2,99 un producto de
  3,99 es regalar 0,85/cargo y entrena al comprador a esperar rebaja. **3,99.**

### 5.6 VÖLVA / Norse Rune — **3,99** (mantener)

- **Hechos:** 7 cargos, 0 reembolsos, 23,10 US$, 5,0★/2, 10+; 24 runas, 3 tiradas,
  lecturas por área.
- **Competencia:** pagos de 1,99 (Elder Futhark Oracle), 2,99 (ORACLE) y 6,49
  (Runes & Tarot); el resto gratis. 3,99 está en la mitad de la banda.
- **Cálculo:** 3,99 → 3,28/cargo. Subir a 4,99 exigiría tolerar caída del 20% con solo
  2 valoraciones y 10+ instalaciones; no hay prueba para pedir más. **3,99** para
  construir instalaciones; revisar al llegar a 50+ instalaciones o 10 valoraciones.
- **Riesgo:** ninguno relevante; el riesgo es quedarse corto de volumen, no de precio.

### 5.7 Moon Phases — **3,99** (mantener)

- **Hechos:** 6 cargos, 1 reembolso, 16,54 US$, 4,25★/4, 10+; fases, calendario,
  eclipses, guía por fase y planificador.
- **Competencia:** pagos de 1,99 y 3,99; Moonly cobra 3,99–9,99/mes o 19,99–59,99/año
  y un lifetime de 39,99; también hay calendarios gratis.
- **Cálculo:** 3,99 es el techo de los comparables pagos; 4,99 quedaría por encima de
  todos los pagos y a un paso del gratuito. **3,99.** Su valor está en el planificador
  y el offline, no en la fase (que es gratis en todas partes).
- **Riesgo:** el reembolso 1/6 es ruido; vigilar si sube al 15% o más.

### 5.8 I Ching — **3,99** (mantener)

- **Hechos:** 3 cargos, 1 reembolso, 6,54 US$, 0 valoraciones, 10+; 64 hexagramas,
  líneas mutantes, hexagrama transformado, registro.
- **Competencia:** ORACLE 2,99; el resto del top es gratis. Nuestro 3,99 ya está por
  encima del único pago comparable.
- **Cálculo:** no hay prueba social (0 valoraciones) para subir; bajar a 3,99 ya es el
  suelo y una app de 64 hexagramas completos vale el suelo. **3,99.** El problema es
  volumen/prueba social, no precio; no tocarla.
- **Riesgo:** pocas unidades (3 en 6 meses) hacen el resultado no medible; no confundir
  silencio con fracaso de precio. Mejorar ficha y pedir 3–5 reseñas antes de revisar.

### 5.9 Astral Lab — 6,99 → **7,99**

- **Hechos:** 8 cargos, 3 reembolsos (37,5%), 29,16 US$, 4,67★/3, 5+; carta natal
  completa en el dispositivo, casas, aspectos, interpretación.
- **Competencia:** Co-Star Pro 8,99/mes; top de carta natal gratis con IAP; una vez
  7,99 equivale a **0,89 meses** de Co-Star. El valor de una carta natal completa es
  mucho mayor.
- **Cálculo:** 7,99 × 0,821 = 6,56; con el 37,5% de reembolsos históricos, 4,10. El
  +14,3% de lista tolera caída del **12,5%** de unidades. Es una subida pequeña; el
  verdadero problema es el 37,5% de reembolsos (3 de 8, muestra pequeña). Si la tasa
  baja al 15%, el neto/cargo sube a 5,58 y la caída tolerada a 35%.
- **Recomendación:** **7,99**, y antes de subir revisar por qué se reembolsaron 3:
  la ficha debe decir que sin hora de nacimiento la casa es menos precisa (ya lo dice)
  y que no es un horóscopo diario. **Si los reembolsos no bajan del 25%, no dar un
  segundo paso al 9,99.**
- **Riesgo:** con 3 valoraciones y 5+ instalaciones, el precio alto puede asustar
  más que convencer; el 7,99 es el punto medio entre el 6,99 actual y el techo.

### 5.10 Tarot Rider-Waite — **9,99** (mantener)

- **Hechos:** 13 cargos, 2 reembolsos (15,4%), 90,97 US$ (13,2% del neto), 4,5★/10,
  10+; 78 cartas, 7 idiomas, derechas e invertidas, 3 tiradas, offline. Es la cuarta
  app por neto y la que sostiene el escalón alto junto a NOCTEM.
- **Competencia:** Labyrinthos 9,99/mes o 89,99/año; el pago único de 9,99 equivale a
  1,1 meses de la líder. Es el techo de la regla de la casa y está justificado.
- **Cálculo:** 9,99 → 8,20/cargo; con 15,4% de reembolsos, 6,94; un 6,94 supera el
  objetivo de 5,20. **No bajar:** bajar a 8,99 exige +11% de unidades para igualar y
  debilita el ancla del escalón; no hay evidencia de que el precio frene las ventas.
- **Riesgo:** la tasa de reembolso del 15,4% es alta; vigilar que la ficha no prometa
  «IA» ni respuestas que la app no da. Si se quiere atacar el reembolso, mejorar la
  claridad de la ficha, no bajar el precio.

### 5.11 NOCTEM — **9,99** (mantener; ya corregido desde 14,99)

- **Hechos:** 12 cargos a 14,99, 4 reembolsos (33,3%), 100,93 US$, 5,0★/1, 10+;
  SLS, EVP, EMF, temperatura, protocolo y registro. En el catálogo del 24-dic ya
  figura a 9,99; el histórico de 14,99 estaba por encima del máximo de la casa.
- **Competencia:** GhostTube 2,99/mes, 11,99–12,99/año, bundle 49,99; Necrophonic 9,99
  una vez; Spirit Talker 5,49; Ghost Finder Pro 14,99; Ovibox 9,99; el resto gratis.
  9,99 es el punto exacto del pago único premium y el máximo permitido.
- **Cálculo:** a 9,99, 8,20/cargo antes de reembolsos; con la tasa histórica del 33,3%,
  **5,47/cargo** (aún por encima de 5,20). El recorte de 14,99 a 9,99 exige **+50,1%
  de unidades** para igualar el ingreso histórico; si no llega, el neto de NOCTEM baja
  de 100,93 a 67,26 en la misma ventana. Ya está hecho; **no bajarlo más**.
- **Riesgo:** el 33,3% de reembolsos a 14,99 es la señal más fuerte de «caro para lo
  que promete»: revisar ficha/expectativas y no volver a subir. Si los reembolsos
  siguen en 33% a 9,99, el neto/cargo es 5,47 y la app sigue siendo rentable; si
  suben al 45%, el neto cae a 4,50 y habría que mejorar producto/ficha, no precio.

### 5.12 Eerie Roads — **9,99** (mantener)

- **Hechos:** 1 cargo, 0 reembolsos, 8,20 US$, 5,0★/1, **1+ instalaciones**. Es un
  generador de coordenadas de caos y registro de sincronicidades, no un mapa de
  fantasmas; no tiene competidor pago directo en la muestra (los radares y mapas del
  top son gratis).
- **Cálculo:** 9,99 deja 8,20/cargo. Bajarla a 4,99 exige **duplicar unidades**
  (+100%) para igualar el ingreso, y con 1 cargo en 6 meses no hay ninguna evidencia
  de que el precio sea el freno. El freno es que nadie la ve (1+ instalaciones).
- **Recomendación:** **9,99**, no tocarla; es una apuesta de producto único sin
  ancla. Si en el futuro llega a 100+ instalaciones y la conversión es <1% con quejas
  de precio, entonces bajar a 4,99 y medir 56 días.
- **Riesgo:** un precio de 9,99 sin prueba social ni categoría conocida es difícil de
  vender; el riesgo real es de distribución, no de precio. No usar un recorte como
  sustituto de tráfico.

### 5.13 Lucid Dream — **9,99** (mantener; retirar promo 8,99)

- **Hechos:** 1 cargo a 8,99 (promo), 0 reembolsos, 7,39 US$, 0 valoraciones, 0+
  instalaciones; binaurales delta/theta, diario buscable, estadísticas, temporizador
  de 90 minutos, técnicas guiadas.
- **Competencia:** Oniri 59,99/año, Lucidity 48–49,99/año, Shape 79/año, LucidMe
  69/año; Awoken 4,99 una vez (app estancada); DJU 2,99. Nuestro 9,99 una vez cuesta
  2–3 meses de la suscripción más barata y ofrece audio + diario + temporizador.
- **Cálculo:** 9,99 → 8,20/cargo; el salto desde el precio promo 8,99 es +11,1% y
  tolera caída del **10%** de unidades. El pago único a 9,99 está justificado por
  contenido; la promo de 8,99 no ha demostrado que sea necesaria (1 solo cargo).
- **Riesgo:** 0 valoraciones y 0+ instalaciones: el precio no es el problema, la
  falta de tráfico/prueba sí. No bajar para «arrancar»; retirar la promo y dejar que
  la ficha compita con su contenido.
- **Nota de catálogo:** no confundir con Dream Machine (4,99). Son productos distintos:
  entrenamiento vs práctica con audio; la ficha debe decirlo en la primera línea.

---

## 6. Descuentos: qué hacer con la etapa que termina

### 6.1 Las dos promociones que quedan en el catálogo

| App | Lista | Precio promo marcado | Precio realmente cobrado | Evidencia |
|---|---:|---:|---:|---|
| PSI GYM | 3,99 | 2,99 | 2,99 (15/15 cargos) | 2,43 neto/cargo medio |
| Lucid Dream | 9,99 | 8,99 (nota menciona 6,99 el 21-oct) | 8,99 (1 cargo, 27-nov) | 7,39 neto |

Las notas de `promo_note` están desactualizadas y se contradicen con las ventas
(PSI «botón muestra 3,99» pero cobró 2,99; Lucid «botón 6,99» pero cobró 8,99). Hay
que **verificar en Play Console si siguen activas** y retirarlas. Si están activas,
cada venta adicional de PSI deja 0,85 US$ menos; cada venta de Lucid deja 0,81 menos.

### 6.2 Aritmética del descuento

Un descuento solo se paga solo si el aumento de unidades supera el multiplicador:

| Cambio | Unidades necesarias para igualar ingreso |
|---|---:|
| 3,99 → 2,99 | ×1,33 (+33,4%) |
| 3,99 → 1,99 | ×2,01 (+100,5%) |
| 9,99 → 8,99 | ×1,11 (+11,1%) |
| 14,99 → 9,99 | ×1,50 (+50,1%) |
| 9,99 → 4,99 | ×2,00 (+100,2%) |

Ninguna de esas subidas de volumen está demostrada: PSI a 2,99 hizo 2,5 cargos/mes,
frente a 12,2/mes de Sigil Maker a 3,99. **La etapa de descuentos no dejó un caso de
éxito que justifique otro descuento.**

### 6.3 Política de promociones (para el próximo trimestre)

1. **Precio de lista = precio real.** Nada de precio de lista inflado con «95% off»
   ni promoción permanente. Play puede retirar la promo sin avisar y el comprador
   aprende a esperar.
2. **Códigos promo de Play solo para reseñas/creadores** (no publicados en la ficha),
   con registro de código, canal y uso. Emitir a mano, uno a uno.
3. **Si se hace una promoción de precio**, máximo 1 por trimestre y por app, 7–14
   días, nunca por debajo de 3,99, y con una razón real (lanzamiento de libro/curso,
   aniversario, cohorte). Medir con el multiplicador de §6.2.
4. **No usar descuento para compensar falta de tráfico.** Con 30 cargos/mes, el
   descuento destruye margen sin cambiar la tendencia.
5. **Regreso a la normalidad:** registrar en `docs/ESTADO.md` (acciones abiertas) el
   estado de cada promo; el histórico del plan A4 vive en
   `docs/archive/a4-precios-promociones-2026-12-25.md`.

---

## 7. Arquitectura de precios, ecosistema y apps futuras

### 7.1 Escalera recomendada

| Escalera | Apps | Rol | Neto/cargo esperado (con reembolsos propios) |
|---|---|---|---:|
| **3,99** | PSI GYM, VÖLVA, Moon, I Ching | entrada / impulso | 2,2–3,3 |
| **4,99** | Chaos Sigil Maker, Dream Machine | herramienta con prueba o valor claro | 4,0–4,1 |
| **6,99** | Arcana Goetia | grimorio de referencia | 5,4 |
| **7,99** | Astral Lab | cálculo profundo | 4,1–6,6 según reembolso |
| **9,99** | Tarot, NOCTEM, Eerie Roads, Lucid Dream | colección, kit, programa | 5,5–8,2 |

Es una escalera de cinco peldaños; hay que evitar que dos apps queden a menos de
2 US$ con propuestas indistinguibles (hoy el caso más claro es Dream Machine 4,99 vs
Lucid Dream 9,99, que se resuelve por contenido y ficha, no igualando precios).

### 7.2 Relación con el resto del ecosistema

- Libros PDF: 3,99–9,99; bundle de 20 PDF: 19,99–29,99; cursos: 67–147 (97 fundador).
- Una app a 9,99 es el mismo precio que el libro premium; el bundle de libros (19,99)
  equivale a dos apps de 9,99. **No subir apps por encima de 9,99** (rompe la escalera
  y la regla de la casa) ni bajarlas a 2,99 (devalúa el libro y el curso).
- El upsell natural es app → libro relacionado → bundle → curso. Las apps de 3,99 son
  la puerta; las de 9,99 son la prueba de que el comprador paga por profundidad.

### 7.3 Apps futuras (plan A3)

Los precios objetivo de A3 encajan con esta escalera; se confirman y se añade la regla
de que **no se lanzan con descuento de lanzamiento** (se lanzan a su precio de lista):

| Candidata | Precio recomendado | Motivo |
|---|---:|---|
| Geomancia (16 figuras, escudo de 12 casas) | **4,99** | sistema completo, una función; impulso con valor |
| Sinastría (dos cartas) | **7,99** | cálculo profundo; mismo escalón que Astral |
| Sigilo pitagórico | **4,99** | herramienta con método; comparables 3,49–3,99 |
| Diseñador de bindrunas | **4,99** | creación + export; una función con valor |
| Péndulo de calibración | **4,99** | entrenador con historial; mismo rol que PSI GYM pero más profundo |
| Gestor de servidores | **4,99** | registro local; utilidad de hábito |
| Diario de ritual / grimorio offline | **6,99** | diario con plantillas, export PDF; justifica el peldaño de referencia |
| Runas: tiradas avanzadas + diario | **4,99** | VÖLVA 3,99 es la entrada; esta es la versión con historial |

No inflar el catálogo con variantes a 3,99; una app nueva que no tenga contenido de
peldaño 4,99+ espera. Cada app nueva necesita un hueco de keyword validado (regla A3).

---

## 8. Escenarios y efecto financiero

Base: 181 cargos históricos (6 meses), mismos reembolsos por app, mismos países. Es
un análisis de **precio puro**; no incluye el efecto de ASO, reseñas ni más tráfico.

| Escenario | Neto 6 meses | Neto/mes | Neto/cargo | Δ vs catálogo actual |
|---|---:|---:|---:|---:|
| Histórico realizado (a precios efectivos) | 687,84 | 114,64 | 3,80 | +3,1% |
| **Catálogo actual a volumen histórico** | **667,19** | **111,20** | **3,69** | — |
| **Recomendación a volumen constante** | **811,76** | **135,29** | **4,48** | **+21,7%** |
| Recomendación con caída del 10% en las 4 subidas | 757,53 | 126,25 | 4,19 | +13,5% |
| Recomendación si las 4 subidas caen justo al umbral de break-even | 667,19 | 111,20 | 3,69 | 0% |
| Plan A4 uniforme (7 apps a 5,99 + Astral 7,99) a volumen constante | 903,63 | 150,61 | 4,99 | +35,4% |
| Objetivo 5,20 netos/cargo (181 cargos) | 941,20 | 156,87 | 5,20 | +41,1% |

Lecturas:

- La recomendación sube el neto un **21,7%** sin más tráfico; el **97% de esa mejora**
  viene de Goetia (72,0 US$), Sigil Maker (59,4) y Dream Machine (9,0); Astral aporta
  4,2. PSI, Lucid y el resto no cambian frente al catálogo actual.
- El plan A4 uniforme daría más (+35,4%) **si las 7 apps aguantaran 5,99**, pero las
  anclas competitivas de Moon (1,99–3,99), I Ching (2,99) y PSI (sin pago comparable)
  no lo sostienen. Además, su neto/cargo de 4,99 sigue por debajo de 5,20.
- Para llegar a 5,20 con 181 cargos hace falta una **lista media de 6,86 entre los
  cargos que se cobran** (167 de 181, con la tasa media de reembolso del 7,7%);
  la recomendación deja esa lista media en **5,92**. Con la mezcla actual habría que
  subirla un 16%, o pasar **~34 cargos (19% del volumen) del peldaño 4,99 al de 9,99**
  (o prácticamente todo el peldaño de 3,99 al de 9,99, que son 31 cargos). Eso es un
  problema de mix y de distribución, no de precio.
- El techo de tráfico: la meta de 3.000 US$/mes de Play exige **577 cargos/mes a
  5,20** o **~500 a 6,00**; hoy son 30,2 cargos/mes. El precio puede aportar el
  +22%; el resto tiene que venir de instalaciones y conversión de ficha.

---

## 9. Cómo validar sin engañarse

### 9.1 Lo que no se puede hacer

- Con **30 cargos/mes en total** y **1–15 por app**, el intervalo de confianza al 95%
  de un conteo mensual de 2–12 cargos es de ±50% a ±200%. Cualquier subida o bajada
  menor que eso es ruido. No se puede declarar «significativo» un cambio de 1–2
  cargos.
- Play Console permite experimentos de precio de productos in-app; **no hay A/B nativo
  de precio de app de pago**. No se puede dividir el tráfico de la ficha en dos precios.
- Las ventas por semana son pocas; no usar ventanas de 7 días para decidir. Usar
  **28 días mínimo**, mejor 56 días o comparar el mismo mes del año anterior.

### 9.2 Regla de decisión por app (umbral de break-even)

Aplicar las 4 subidas y retirar las 2 promos. Leer a los **28 días** y confirmar a
los **56 días**. Para cada app, el ingreso no cae si las unidades no caen más de lo
indicado:

| App | Cambio | Unidades mínimas vs periodo previo |
|---|---|---:|
| Chaos Sigil Maker | 3,99 → 4,99 | ≥ 80% |
| Arcana Goetia | 3,99 → 6,99 | ≥ 57,1% |
| Dream Machine | 3,99 → 4,99 | ≥ 80% |
| Astral Lab | 6,99 → 7,99 | ≥ 87,5% |
| PSI GYM | 2,99 → 3,99 | ≥ 74,9% |
| Lucid Dream | 8,99 → 9,99 | ≥ 90% |

**Reversión:** si dos periodos de 28 días seguidos quedan por debajo del umbral, o si
el neto total de la app cae mientras las impresiones de ficha no caen, volver al
precio anterior. **No revertir por una semana mala** (ruido).

**Guardarraíl de reembolsos:** si la tasa de reembolsos de una app sube más de 10
puntos porcentuales sobre su histórico (p. ej. Goetia de 6,5% a >16,5%), investigar
ficha y expectativas antes de revertir el precio; el reembolso puede ser el verdadero
freno.

**Ajuste por tráfico:** si las impresiones de ficha cambian >20% en la ventana, usar
**conversión por impresión** (ventas/impresiones) en lugar de unidades absolutas. Sin
ese dato (hoy no está en la DB), la lectura es más débil; pedirlo en Play Console.

### 9.3 Fecha propuesta

- Aplicar los cambios en Play Console en cuanto el dueño abra la consola. Si se puede
  elegir, **empezar el 5-ene-2027** (evitar la semana del 1 de enero, donde la compra
  está distorsionada) y leer el **2-feb-2027** (28 días) y el **2-mar-2027** (56 días).
- Registrar fecha, precio anterior y precio nuevo en
  `docs/ESTADO.md` (no se ejecutan subidas mientras los precios estén congelados) para que
  la siguiente lectura tenga el antes/después.

---

## 10. Supuestos, evidencia y riesgos (assumption mapping)

| Supuesto | Importancia | Evidencia | Qué lo valida o refuta |
|---|---|---|---|
| Los reembolsos no suben al subir el precio | Alta | **Refutado**: 25,7% en ≥6,99 vs 3,4% en 3,99 (p=0,00014) | Tasa de reembolsos de cada app tras 28 días |
| El neto de US es 0,821 × lista | Alta | **Fuerte**: 12 apps, rango 0,8195–0,8220 | Calcular en el primer extracto de Play tras el cambio |
| Las unidades no caen más que el umbral de break-even | Alta | **Débil**: no hay test; Spearman precio-unidades −0,33 (p=0,30) | Unidades a 28 y 56 días por app |
| El contenido de Goetia justifica 6,99 | Alta | **Media**: 31 cargos, 6 valoraciones, 72 espíritus; sin comparable pago | Unidades ≥57,1% y reembolsos ≤25% |
| Las personas comparan con suscripción y no con gratis | Media | **Mixta**: valor alto frente a 48–90/año; pero top de Play es gratis | Conversión y quejas de precio; el mercado de pago sigue siendo de nicho |
| Los precios de competidores de dic-2026 se mantienen | Media | **Media**: muestra de Play US del 26-dic | Revisión trimestral |
| Los ceros son reembolsos | Alta | **Fuerte**: 14 ceros = 14 refunds en `play_monthly` | Conciliación de los próximos meses |
| La reducción de NOCTEM 14,99 → 9,99 recupera +50% de unidades | Media | **Sin datos** posteriores (catálogo 24-dic) | Unidades de NOCTEM en 28 días |
| Las promos de PSI/Lucid siguen activas | Media | **Débil**: el catálogo las marca; las notas se contradicen | Play Console |

**Riesgos principales, en orden:**

1. **Goetia 6,99**: si las unidades caen más del 43% o los reembolsos suben al >25%
   con caída de neto, revertir a 5,99. Es la única subida agresiva.
2. **Reembolsos del escalón alto**: NOCTEM (33%) y Astral (37,5%) ya muestran la
   tensión; subir Astral a 7,99 puede empeorar la tasa. Si Astral no baja del 25%,
   volver a 6,99.
3. **Reclutamiento de la prueba**: con 1–3 valoraciones en la mitad de las apps, el
   precio alto puede bajar la conversión de ficha más de lo que sube el ticket. La
   respuesta es más reseñas, no precio.
4. **Catálogo confuso**: dos apps de sueño con precios distintos; dos apps de sigilo
   (3,99/6,99) con propuestas distintas. Las fichas deben explicar la diferencia.
5. **Tipo de cambio local**: Google no refresca solo; si se revisa, puede subir el
   precio local en mercados sensibles y caer la conversión. Refrescar y revisar
   mercado por mercado.

---

## 11. Qué queda fuera (y por qué)

- **Suscripciones / anuncios / IAP**: contradicen la propuesta «pago único, offline,
  sin cuentas» y la regla de la casa; no se evalúan.
- **Precio por debajo de 3,99 o encima de 9,99**: prohibido por la regla del dueño.
- **A/B test de precio de app paga**: Play no lo ofrece; con este volumen no es
  viable estadísticamente.
- **Encuesta de disposición a pagar**: no hay panel; sería un siguiente paso si se
  quiere estimar elasticidad real, pero coste y tiempo no están justificados hoy.
- **Auditoría de los 172 países**: solo hay muestra de 31 países con ventas; se
  mantiene el ajuste automático y se recomienda revisión trimestral.
- **Precios de libros y cursos**: fuera del alcance; solo se usaron como contexto de
  escalera.
- **Play Console**: no se abrió ni se cambió nada; los precios se aplican a mano. La
  promesa de este documento es el análisis, no la ejecución.
- **Datos de diciembre-2026**: no estaban en la instantánea; cualquier afirmación
  sobre el efecto de las promos vigentes es una inferencia, no una medición.

---

## 12. Próximo paso concreto

1. **Dueño, en Play Console:** aplicar las 4 subidas (Chaos Sigil Maker 4,99; Arcana
   Goetia 6,99; Dream Machine 4,99; Astral Lab 7,99), retirar las promos que sigan
   activas (PSI GYM a 3,99; Lucid Dream a 9,99) y revisar que NOCTEM esté a 9,99.
   Fecha objetivo si el dueño levanta la congelación: **5-ene-2027**; registrar el estado en `docs/ESTADO.md`.
2. **A los 28 días (2-feb-2027):** extraer de Play Console unidades, ingresos y
   reembolsos por app; actualizar `data/cha0smagick.db`; comparar contra los umbrales
   de §9.2. A los 56 días (2-mar-2027), confirmar o revertir.
3. **Antes de la próxima revisión:** conseguir 5 valoraciones nuevas en las apps con 0–2
   (I Ching, Lucid Dream, Eerie Roads, Moon, Runes) usando el post-compra ya previsto;
   sin prueba social, ninguna subida adicional es defendible.
4. **Revisión trimestral del catálogo local:** refreshing de tipos en Play Console y
   revisión de los 5 países top (US, GB, DE, MX, BR).

---

## Anexo A — Fórmulas usadas

- **Neto por cargo esperado** = `P × 0,821 × (1 − r)` — `P` = precio de lista;
  `r` = tasa histórica de reembolsos de la app (reembolsos / cargos).
- **Precio mínimo para un neto objetivo** = `objetivo / (0,821 × (1 − r))`.
  Para 5,20 con r = 7,7%: `5,20 / (0,821 × 0,923) = 6,86`.
- **Caída de unidades que iguala ingreso** = `1 − P_actual / P_nuevo` (para subidas).
- **Unidades necesarias tras una bajada** = `P_viejo / P_nuevo`.
- Verificación de reembolsos: `sum(usd = 0 en play_sales) = sum(refunds en play_monthly)`
  → 14 = 14.
- Razón neto/lista US: mediana de `usd / precio_lista` de las líneas US con `usd > 0`
  → 0,8212 (rango 0,8195–0,8220).

## Anexo B — Evidencia competitiva (resumen con fecha)

- Play Store US, búsquedas del **26-dic-2026** (`gl=US&hl=en`): «sigil maker»,
  «goetia sigil», «natal chart astrology», «tarot reading», «lucid dreaming»,
  «lucid dream journal», «moon phases calendar», «rune oracle», «i ching»,
  «ghost hunting», «esp test zener», «paranormal map ghost radar».
- Precios de pago único vistos en la muestra: 1,99; 2,99; 3,49; 3,99; 4,99; 5,49;
  6,49; 9,99; 14,99 (en distintas categorías).
- Suscripciones: Co-Star Pro 8,99/mes; Labyrinthos 9,99/mes–89,99/año; Oniri
  59,99/año; Lucidity 48–49,99/año; Shape 79/año; LucidMe 69/año; Moonly 3,99–9,99/mes
  y 19,99–59,99/año; GhostTube 2,99/mes, 11,99–12,99/año, bundle 49,99.
- Pago único de competidores citados: Awoken 4,99; Dream Journal Ultimate 2,99;
  Necrophonic 9,99; Spirit Talker 4,99–5,49; Ovibox 9,99; Ghost Finder Pro 14,99;
  Deluxe Moon 3,99; Phases of the Moon Pro 1,99; My Moon Phase Pro 3,99; ORACLE 2,99;
  Runes Elder Futhark 1,99; Runes & Tarot 6,49; Sigil Suite 3,99; Chaos Magick Sigil
  3,49.
- Todo precio de competidor es una observación de ese día en la tienda US; no es una
  promesa de permanencia ni cubre otros países.
