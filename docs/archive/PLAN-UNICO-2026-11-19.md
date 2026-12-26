# PLAN ÚNICO — Cha0smagick Labs (v3, 19-nov-2026)

> **Este es el único plan.** Absorbe y sustituye a: `.opencode/plans/seo-top1.md`,
> `.opencode/plans/contenido-p1-03.md`, `.opencode/plans/cro-ventas-apps-bundles.md`,
> `docs/plan-guerrilla-2026-10.md`, `docs/audit-5000-usd-gap-2026-10-01.md`,
> `docs/plans-completados.md`, `docs/ASO-play-titles.md`, `docs/aso-audit-checklist.md`
> y la versión anterior de este mismo fichero. Los absorbidos se borraron; su
> histórico queda en `git log`.
>
> **Cómo se usa:** cada tarea es atómica, tiene un responsable y una condición de
> aceptación que se puede comprobar. Se marca `[x]` aquí mismo con la evidencia
> (commit, URL, salida de comando). Un fichero local no prueba que algo funcione
> en producción.

**Fecha de corte de datos:** 2026-11-19. Todo lo que sigue está medido, no estimado,
salvo lo que lleva la etiqueta *(estimación)*.

> **META VIGENTE (2026-12-25): US$5.000 netos/mes** — apps ~60 % (US$3.000) y Hotmart
> ~40 % (US$2.000, con el curso bilingüe de Magia del Caos como insignia). Plan atómico:
> `docs/plan-5000-apps-curso-2026-12-25.md` (**APROBADO 2026-12-25**; sustituye la
> meta 100→500 de `docs/crecimiento-100-a-500-2026-12-25.md`). Avance por porcentajes:
> `docs/avance-5000.md`. Lista atómica paso a paso para terminar todo:
> `docs/ejecucion-atomica-5000-2026-12-25.md`.

---

## 0. Resumen para dirección

La empresa tiene producto y empieza a tener distribución. No tiene conversión.

| | |
|---|---|
| Catálogo | 12 apps Android, 7 libros PDF (EN/ES), 71 herramientas web |
| Superficie | 1.051 URLs en sitemap, 1.157 HTML, 882 artículos |
| Tráfico | 607 sesiones/28d · 420 clics orgánicos · 15.050 impresiones en octubre |
| Audiencia | Telegram 1.998 + 717 · correo 7 (2 activos) · YouTube sin verificar |
| Ingresos verificados 2026 | 9 ventas Hotmart · ≈70 USD · ticket medio 8,30 USD |
| Embudo | 1,98 % sesión→clic de compra · 0,16 % sesión→venta |
| Decisión | Subir el 1,98 % a 4 % en 90 días y multiplicar el tráfico útil, no el número de páginas |
| **Ejecución** | **49 % de las tareas atómicas** (23 de 47 desde la Fase M; eran 23 de 41 = 56 % antes de añadirla, así que el avance no retrocede: crece el plan). **0 % de los KPI objetivo**: ninguno ha tenido aún ventana de medición. Casi todo lo pendiente depende de cuentas o de una ventana de 30 días |

---

## 1. Estado verificado (19-nov-2026)

### 1.1 Lo que ya está resuelto

| Cambio | Evidencia |
|---|---|
| Checkout de Hotmart identificado y abierto (EN `N108147778I`, ES `V107097103W`, Codex `W106595764X`, Servidores `U108075109V`) | apertura real en navegador; API de ventas devuelve pedidos |
| GA4 consultable (propiedad 521860259) y eventos llegando | 993 `page_view`, 12 `purchase_click`, 10 `app_store_click` en 28d |
| API de Hotmart operativa | `python scripts/cro-weekly.py` imprime 9 ventas |
| MailerLite operativo | 7 suscriptores (2 activos) vía API |
| Promesa imposible del bundle de apps eliminada | `landing-pages/apps-bundle.html`, `apps/index.html` |
| Ofertas muertas cerradas | `flash-sale.html` → redirect; `complete-access.html` con las dos compras reales |
| Prueba social fabricada eliminada | «David S.» y «4,7★/128+» fuera; queda la reseña real con enlace |
| Contadores unificados | 7 libros, 23 reseñas, 12 apps, 100+ instalaciones |
| PII y cookies fuera del sitio público | `projects/clientes/`, `projects/cookies*.json` → 404 |
| **Ancla de producto cambiada a Arcana Goetia** (72 espíritus), verificada en código: 72 entidades con comando de invocación, altar, hora planetaria y registro | `docs/posicionamiento-goetia-2026-11.md` |
| Claims de offline corregidos en Moon, Lucid Dream y Eerie Roads (usan red/ubicación) | fichas de las tres apps |

### 1.2 Lo que sigue roto

| Problema | Evidencia |
|---|---|
| 84 % de las páginas con impresiones no reciben un clic | 568 de 680 páginas, GSC 28d |
| La página con más tráfico orgánico no produce ni un clic de compra | guía de iniciación: 46 sesiones, 0 `purchase_click` |
| 191 consultas tienen más de una URL compitiendo | GSC, dimensión query+page |
| La herramienta gratuita dibuja sellos goéticos, no sigilos caóticos | `tools/sigil-generator.html` + iframe externo |
| El correo no existe como canal | 7 suscriptores con 607 sesiones/mes |
| La app estrella tiene 23 reseñas; las otras 11, ninguna | fichas de Play |
| El historial de git conserva los datos de clientes retirados | `git log -- projects/clientes` |
| El 37 % de las sesiones medidas es automatización (Singapur, 1 página, ~7 s, 0 compras) | GA4, 90d: 963 de 2.584; `cro-weekly.py` ya muestra las dos cifras |

---

## 2. Mega-auditoría

Cada dominio termina con un veredicto. La evidencia manda; las hipótesis van marcadas.

### 2.1 Producto y catálogo

- 12 apps de pago único, 3,99–9,99 $. **Solo Sigil Maker tiene valoraciones** (5,0 · 23 · 100+ instalaciones). El resto: 0–50 instalaciones y ninguna opinión.
- 7 libros, 3,99–9,99 $, bundle a 29,99 $ (suma 58,93 $). El bundle es la única compra conjunta posible: Play prohíbe empaquetar apps.
- La app estrella y la herramienta gratuita **no hacen lo mismo**, y el sitio no lo dice hasta la mitad de la página.

**Veredicto:** el catálogo no necesita más producto. Necesita que el producto existente se vea y se entienda. Toda app nueva antes de arreglar el embudo es capital inmovilizado.

### 2.2 Web y SEO técnico

- 680 páginas reciben alguna impresión; **568 (84 %) tienen cero clics** y 631 (93 %) menos de dos.
- El 56 % de los clics se concentra en 10 URLs.
- CTR global 2,18 % con posición media 19,9. En octubre, 15.050 impresiones y 407 clics (2,7 %).
- 191 consultas con más de una URL del sitio compitiendo. Ejemplo: «sigil maker» reparte impresiones entre la herramienta (6 clics) y tres artículos con 0.
- Deuda estructural: 758 páginas con etiquetas desbalanceadas. Los navegadores lo toleran; los parsers y algunos rastreadores, no siempre.

**Veredicto:** el problema no es publicar menos, es publicar sin intención. 84 % de páginas sin un clic es un almacén, no un activo.

### 2.3 CRO y embudo

Datos de 28 días (GA4 + Hotmart):

| Paso | Personas | Tasa sobre el paso anterior |
|---|---|---|
| Sesiones | 607 | — |
| Vio un producto | 129 | 21,3 % |
| Abrió ficha | 82 | 63,6 % |
| Clic de salida | 26 | 31,7 % |
| Clic de compra | 12 | 46,2 % |
| Venta | 1 | 8,3 % |

Por página, los clics de compra se reparten así: home 5 (de 69 sesiones, **7,2 %**), `best-occult-apps` 2 (de 16, 12,5 %), `books/` 2, y **1 o 0** en cada ficha y en cada artículo.

Es decir: **la home convierte 3,6 veces mejor que el resto del sitio**, y las páginas de blog que traen el tráfico orgánico no convierten nada. El embudo no está roto en el checkout; está roto en el salto de «leer» a «ver el producto».

Tres fugas verificadas y ya corregidas esta semana (testimonio inventado, 4,7/128 falso, política de reembolso doble) y una cuarta pendiente: el CTA del artículo principal aparece tras el 40 % del texto.

**Veredicto:** el 1,98 % es un problema de ubicación y de oferta, no de precio. Con la misma audiencia, mover el CTA a la primera pantalla es la intervención más barata del año.

### 2.4 Contenido

- 882 artículos; 568 páginas sin un clic. La cola larga produce impresiones, no dinero.
- El contenido que sí funciona es el que responde a una intención concreta: «sigil maker», «goetic magic», «ghost hunting apps».
- El contenido genérico («what is chaos magick» repetido en 30 variantes) infla el índice y diluye la autoridad.

**Veredicto:** no escribir más hasta consolidar. Regla nueva: una URL nueva solo si responde a una consulta con demanda demostrada y enlaza a un producto.

### 2.5 ASO (Google Play)

- Sigil Maker: nombre comercial distinto al del sitio («Sigil Maker: Chaos Magick» vs «Magick Chaos Sigil Generator»). Rompe el reconocimiento y la atribución.
- 11 fichas sin reseñas: Play ordena por instalaciones y valoraciones; sin ninguna, no aparecen.
- Precios entre 3,99 y 9,99 $: coherentes con el sitio; NOCTEM es la más cara y la de mayor margen por unidad.

Detalle por app en docs/aso-12-apps.md.

**Veredicto:** el ASO no es cosmético: con 23 reseñas en una app y 0 en once, la tienda no puede recomendar el catálogo. Pedir reseña tras la compra es la acción de mayor retorno por hora.

### 2.6 Libros y Hotmart

- 9 ventas en 2026, 4 monedas. Ticket medio 8,30 USD. La única venta del bundle fue a 24,99 $ (precio anterior; hoy 29,99 $).
- La landing ES existe y funciona; la EN va directa al checkout sin portada, índice ni autor.
- El comprador ve «US$29.99» en la web y la moneda local en el checkout: sin aviso, parece un error.
- El bundle se ofrece como **única** puerta. No hay escalera: nadie compra 29,99 $ como primera compra de un autor que no conoce.

**Veredicto:** el bundle no es una oferta de entrada. Es una oferta de segunda compra. Primero el Codex de 4,99 $.

### 2.7 Datos y medición

- GA4 registra el embudo, pero **no registra `purchase`**: el checkout vive en Hotmart. Las ventas se leen de la API, que es la fuente de verdad.
- No hay ingresos de Play en ningún informe: la consola no los expone por API y la Reporting API solo da estabilidad (crashes, ANR), no instalaciones. Verificado contra el discovery de `playdeveloperreporting v1beta1`.
- El informe semanal existe y se ejecuta: `python scripts/cro-weekly.py`.

**Veredicto:** se puede decidir con lo que hay. Falta cerrar el círculo venta↔campaña, y eso depende del webhook de Hotmart.

### 2.8 Seguridad, legal y confianza

- **El repositorio es público** (`private: false`) y la raíz del repo se sirve tal cual. Eso convierte cualquier fichero trackeado en una URL pública.
- Expuesto y retirado hoy (verificado 404 tras el deploy): `projects/clientes/*` (CSV/XLSX con datos de clientes), `projects/cookies*.json` (sesiones de Google, MailerLite, Pinterest, Stripe, X, Reddit, LinkedIn), **11 archivos con un JWT de MailerLite embebido**, exports de Play con ciudad/estado/CP del comprador, `reviews.csv`, `stats.csv` y métricas internas.
- Los blobs **siguen en el historial**: cualquiera puede clonarlos. La única respuesta completa es revocar los tokens y rotar las sesiones, además de purgar el historial (`git filter-repo`) o pasar el repo a privado.
- Cabeceras del dominio (comprobadas 19-nov): `strict-transport-security`, `content-security-policy`, `x-frame-options`, `referrer-policy` y `x-content-type-options` **ausentes**. GitHub Pages no permite cabeceras propias: el `_headers` del repo solo lo respeta Cloudflare. Ver `docs/action-cloudflare-headers.md`.
- 349 páginas embeben YouTube sin `youtube-nocookie`, y las fuentes de Google se cargan antes del consentimiento.
- Se publica superficie interna que no debería estar en el dominio: `package.json`, `ecosystem.config.js`, código de bots, `deploy/` y `docs/`.
- El sitio promete «7 días de garantía» y hasta esta semana también «48 horas» en una página.
- Consentimiento por defecto denegado y banner funcional; sin CSP ni HSTS comprobados (ver informe de seguridad adjunto en la conversación).

**Veredicto:** la confianza es el activo más frágil del nicho. Una reseña falsa o un CSV de clientes expuesto valen más que cualquier campaña, en negativo.

---

## 3. El objetivo, en una línea

> **Pasar de 12 clics de compra por 607 sesiones a 60 clics por 1.500 sesiones en 90 días**
> — de 1,98 % a 4 % de conversión y 2,5× de tráfico útil, con el mismo catálogo.

Traducido a dinero, con el ticket medio actual: de ~8 $/mes en libros a 40–60 $/mes, más apps.

---

## 4. Plan de 90 días

Responsables: **DIR** dirección, **CRO** copy y embudo, **SEO** buscadores, **ASO** Play,
**CONT** contenido, **DAT** datos, **SEC** seguridad, **LEG** legal.
Aceptación = cómo se comprueba, no cómo se siente.

### Fase 0 — Cerrar brechas (días 0-7)

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| 0.1 | **Revocar el JWT de MailerLite y rotar sesiones** (Google, MailerLite, Pinterest, Stripe, X, Reddit, LinkedIn) + decidir purga del historial o repo privado | SEC/DIR | tokens viejos devuelven 401; sesiones cerradas; decisión escrita |
| 0.2 | ~~301 de `/index.html` a `/`~~ **HECHO 2026-11-19**: Pages no permite 301; la URL se reescribe con `history.replaceState` antes de configurar GA4 | SEO | una sola home en GA4 |
| 0.3 | ~~CTA de producto en la primera pantalla de la guía de iniciación~~ **HECHO 2026-11-19**: banda con botón a Play y enlace a la herramienta, bajo el segundo párrafo | CRO | `purchase_click` desde esa URL > 0 en 14 días |
| 0.4 | ~~Sustituir el iframe goético por un generador de sigilos caóticos~~ **HECHO 2026-11-19**: generador SVG determinista en `tools/sigil-generator.html`, sin dependencias, con descarga | CRO/DIR | la herramienta dibuja lo que promete el H1 |
| 0.5 | ~~Claims~~ **HECHO 2026-11-19**: 12 tarjetas «All 12 apps — $29.99» sustituidas por el enlace al desarrollador; reembolso unificado en `best-occult-apps-android.html` | LEG | `grep` de claims = 0 |
| 0.6 | **Registro abierto**: `docs/decision-gdpr-2026-11.md` con hechos, riesgo y decisiones. La notificación a la AEPD la decide dirección | LEG | decisión firmada |
| 0.7 | ~~Purgar el historial de git~~ **HECHO 2026-11-19**: `git filter-repo` sobre `.env`, `projects/clientes/`, cookies, tokens de MailerLite, ventas, reviews y métricas; force-push. Los SHA antiguos pueden seguir accesibles hasta que GitHub recoja basura: pedir purga a soporte si se quiere garantía | SEC | `git log --all -- .env` vacío |

### Fase 1 — Monetizar el tráfico que ya existe (días 8-30)

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| 1.1 | **Parcial**: Codex 4,99 $ como entrada en la herramienta y bundle EN/ES en la home; falta en las fichas de app | CRO | ≥3 ventas de Codex/mes |
| 1.2 | ~~Landing EN del bundle~~ **HECHO 2026-11-19**: `landing-pages/books-bundle-en.html` con las 7 portadas, precios, FAQ y aviso de moneda; la home EN ya no manda al checkout. Muestra de 4 páginas pendiente (requiere el PDF) | CONT | la home EN deja de mandar al checkout |
| 1.3 | ~~Nota de moneda local~~ **HECHO 2026-11-19** en home, landing EN, landing ES y escalera de la herramienta | CRO | 0 páginas con precio sin aviso |
| 1.4 | ~~Módulo de oferta en las 3 páginas con más clics~~ **HECHO 2026-11-19**: banda en la guía, NOCTEM en ghost hunting, bundle en goetic | CRO | `purchase_click` por sesión ≥ 2 % en cada una |
| 1.5 | **Preparado**: `pages/leave-a-review.html` con las 12 apps y sus enlaces. Falta enviarlo a compradores (lista de Hotmart) | ASO | de 23 a 35 reseñas |
| 1.6 | Unificar el nombre comercial entre web y Play | ASO | mismo nombre en ficha, home y CTA |
| 1.6b | **Diferido con motivo**: cambiar el H1 de `apps/chaos-sigil-generator.html` (pos 8,5 y 70 clics/28d) sin datos de prueba puede costar la página. Se hará cuando haya un test con muestra suficiente | SEO/ASO | decisión escrita |

### Fase 2 — Construir la audiencia propia (días 31-60)

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| 2.1 | ~~Secuencia de bienvenida~~ **REESCRITA 2026-11-19**: `email-sequences/quickstart-to-buyer.json`, 3 correos honestos (fuera el «4,5★/221 reseñas», el precio en COP y el experimento inventado). Falta activarla en MailerLite | CONT/DAT | 100 suscriptores y ≥2 ventas atribuidas |
| 2.2 | **Preparado**: `email-sequences/telegram-offer-2026-11.md` con el mensaje y UTM separados. Falta publicarlo | CRO | clics medidos; ≥1 venta atribuida |
| 2.3 | Publicación diaria de resultado compartible (la tarjeta 1080×1080 ya existe) | CONT | 30 piezas/mes |
| 2.4 | Webhook Hotmart → GA4 (purchase real) | DAT | `purchase` visible en GA4 con producto y valor |
| 2.5 | **Medido y listo**: `scripts/seo/zero-click-pages.py` → 343 de 1.052 URLs sin clic ni impresión en 90 días. No se aplica noindex hasta la fase 2 | SEO | sitemap ≤ 700 URLs útiles |

### Fase 3 — Escalar lo que funcione (días 61-90)

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| 3.1 | ~~Reescribir títulos y metas~~ **PARCIAL 2026-11-19**: 4 páginas con truncamiento o intención desalineada (goetia, iniciación, ghost hunting, astrología). El resto espera 14 días de datos | SEO | CTR global ≥ 3 % |
| 3.2 | Freemium en 1 app (la segunda mejor valorada) para entrar en el ranking de Play | ASO/DIR | instalaciones ×10 en 60 días |
| 3.3 | Export mensual de finanzas de Play y anexo al informe | DAT | ingresos de apps auditados |
| 3.4 | Solo si el embudo supera el 4 %: probar paid con presupuesto de 100 $ | DIR | CAC < 30 % del ticket |

### Fase G — Goetia como ancla (paralela a 0-3, días 0-30)

Decisión y evidencia en `docs/posicionamiento-goetia-2026-11.md`. La app está verificada en código:
72 entidades con `invocation_command`, altar, hora planetaria y registro de operaciones.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| G1 | ~~Hero y ficha vendiendo lo que la app entrega~~ **HECHO 2026-11-22**: home, barra fija y ficha de Arcana Goetia con comando, altar, hora planetaria y registro | CRO | clic de compra por sesión en `/apps/arcana-goetia.html` ≥ 4 % |
| G2 | ~~10 páginas de espíritu~~ **HECHO 2026-11-22: las 72**. 67 nuevas + 5 previas, generadas desde `entities.json`: rango, legiones, correspondencias, comando, protocolo y CTA; hub agrupado por rango con los 72 enlaces | SEO/CONT | 72 URLs publicadas y enlazadas; medir indexación a 30 días |
| G3 | **Liberar rastreo**: sacar del sitemap y marcar `noindex` las URLs con 0 clics y 0 impresiones en 90 días (`scripts/seo/zero-click-pages.py`) | SEO | 0 URLs muertas en sitemap; el hub de los 72 pasa a indexada |
| G4 | ~~Protocolo de 7 días~~ **HECHO 2026-11-22**: PDF EN y ES, dos landings con captación y descarga directa, enlazado desde hub, ficha, círculo y banda | CONT | 100 suscriptores y ≥ 1 venta atribuida |
| G5 | **Parcial**: `pages/leave-a-review.html` listo con las 12 apps; falta enviarlo a compradores | ASO | ≥ 5 reseñas en 60 días |
| G6 | ~~Segunda campaña: Tarot con IA en el dispositivo~~ **PARCIAL 2026-11-22**: landing `landing-pages/tarot-on-device.html` con comparativa nube/local, límites y CTA; enlazada desde la ficha. Falta el A/B de hero | CRO | clics a Play desde la landing |

### Fase C — Pertenencia y comunidad (aplicada 2026-11-22)

Base: identidad social (Tajfel), rito de paso (van Gennep/Turner), don y reciprocidad (Mauss), efervescencia colectiva (Durkheim).
La hipótesis: el visitante no compra una app, se afilia a una práctica. La comunidad no es un adorno del embudo, es el motivo para volver.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| C1 | ~~Página `/community.html`~~ **HECHA**: qué es el círculo, tres salas, calendario compartido, reglas y rito de entrada | CRO | sesiones a `/community.html` > 0 y clics salientes a Telegram medidos |
| C2 | ~~Banda de pertenencia en la home~~ **HECHA**: 1.998 / 717 / 72 + dos CTA (entrar, protocolo) | CRO | clic en la banda ≥ 3 % de las sesiones de home |
| C3 | ~~Rito de entrada~~ **HECHO 2026-11-22**: el protocolo de 7 días enlazado desde la banda, el círculo y las landings | CONT | descargas del protocolo y paso al grupo |
| C4 | **Parcial**: `email-sequences/review-request.md` escrito (a los 3 días, una vez, sin pedir 5 estrellas); falta enviarlo | ASO | ≥ 5 reseñas en 60 días |
| C5 | **Parcial**: ornamento reutilizable y lenguaje de círculo en home, comunidad y banda; falta en las fichas de producto | DIS/CRO | coherente en home, comunidad y fichas |
| C6 | ~~Estrategia de difusión en Telegram~~ **HECHA 2026-11-29**: `docs/telegram-playbook-2026-11.md` (análisis y roles canal/grupo) + `content-calendar/telegram-2026-12.json` (12 posts de canal y 12 consignas de coven, con UTM) | CRO/CONT | 40 clics desde canal y 15 desde grupo en 30 días |

---

### Fase T — Telegram: cuatro salas (planificada 2026-11-29)

Hay **cuatro** salas y cada una tiene una función. No son intercambiables y no se publica lo mismo en las cuatro.

| Sala | Enlace | Tamaño | Función |
|---|---|---|---|
| Magia del Caos — canal | `t.me/magiacaotica` | 1.998 | Autoridad y calendario ritual |
| Magia del Caos — grupo | `t.me/magiacaoticacoven` | 717 | Práctica, dudas y resultados |
| Cha0smagick Labs — canal | `t.me/cha0smagicklabs` | 9 | Producto: changelog y novedades |
| Cha0smagick Labs — grupo | `t.me/+krfQJgro4hBkNTE5` | 2 | Soporte y beta |

Estrategia detallada en `docs/telegram-playbook-2026-11.md`. Calendario de diciembre en `content-calendar/telegram-2026-12.json`.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| T1 | ~~Cuatro salas enlazadas en el sitio~~ **HECHO 2026-11-29**: 525 pies, banda inyectada, 72 fichas y landings | CRO | 4 enlaces en toda página con comunidad |
| T2 | Aplicar la cadencia del playbook (canal 3/semana; grupo 1 consigna/día, sin producto) | CONT | 4 semanas sin romper la regla 60/30/10 |
| T3 | Ejecutar el calendario de diciembre (12 posts + 12 consignas) | CONT | 24 publicaciones enviadas |
| T4 | Artefacto compartible con marca de agua y UTM por miembro | CRO | ≥10 tarjetas compartidas fuera del canal |
| T5 | Arranque en frío: 5 practicantes reales publican su primer registro | CONT | 5 hilos con resultado de un miembro |
| T6 | Medir a 30 días: clics por sala y ventas atribuidas | DAT | 40 clics canal + 15 grupo; 1-2 ventas |

### Fase M — Momento de compra, no estado de ánimo (planificada 2026-11-29)

Análisis y evidencia en `docs/estado-de-animo-y-momento-2026-11.md`. Tesis: no compran por
tristeza, compran por intención con un paso siguiente; la tristeza trae búsquedas, no mercado.
La palanca accionable es el **momento** (calendario, post-rito, regalo, progreso, cadencia).

Datos propios que la sostienen (GA4, 12 meses, 116 `purchase_click`): miércoles 5,2 % y sábado
4,7 % de clic de compra por sesión frente a 1,9 % del lunes; la home y las fichas hacen 60 de
los 116 clics y el blog entero, 4. Contradicción anotada: las 9 ventas reales de Hotmart se
reparten martes 4, sábado 2, lunes 2, domingo 1, y **cero** en miércoles, jueves y viernes.
Dos métricas, dos historias, 9 casos: hay hipótesis, no ley.

Corrección de medición descubierta aquí: **el 37 % de las sesiones de los últimos 90 días son
automatización desde Singapur** (963 de 2.584; 1 página, ~7 s, 0 compras, jueves 05-07 h). Las
sesiones reales son 1.621, así que el clic de compra real es ~3,2 %, no 1,98 %: el objetivo del
4 % está más cerca de lo que decía la auditoría. `scripts/cro-weekly.py` ya imprime las dos
cifras.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| M1 | Publicar el hilo de resultados del viernes durante 4 semanas (ya previsto en Fase T, aquí con KPI propio) | CONT | 5 registros de miembros reales |
| M2 | Medición limpia: excluir Singapur del denominador (hecho en `cro-weekly.py`) y comparar el martes contra el resto de la semana; identificar quién genera ese tráfico | DAT | informe con las dos cifras; 30 días de comparación |
| M3 | Vía de regalo del Codex (4,99 $): página con dedicatoria y enlace directo | CRO | ≥1 compra declarada como regalo |
| M4 | Contador de progreso «te faltan N» en el hub de los 72 espíritus | CRO/CONT | sesiones repetidas en el hub |
| M5 | Calendario 2027 de 12 fechas generado por cálculo de fase, no escritas a mano | CONT | 12 fechas publicadas y enlazadas |
| M6 | Medir el efecto a 60 días sobre ticket medio, reseñas y recompra | DAT | ticket ≥ 10 $ y ≥5 reseñas nuevas |

### Fase R — Reach Engine (aplicada 2026-12-25)

Copia operativa del modelo de <https://reachfront.ai/> para las 12 apps: buscar en Reddit/X
hilos donde ya preguntan por lo que tenemos, filtrar por encaje, borrador de respuesta y
publicación manual con divulgación. Sin suscripción ni autoposteos; navegador real
(BrowserOS neo) + las tools gratuitas que ya existen como lead magnet.
Documentos: `docs/reachfront-desmontaje-2026-12-25.md` (modelo),
`docs/reach-cha0smagick-2026-12-25.md` (método y banco de consultas),
`docs/reach-leads-2026-12-25.md` (barrido, reglas por sub y publicaciones Reddit),
`docs/reach-x-2026-12-25.md` (proceso X y publicaciones),
`docs/reach-x-growth-2026-12-25.md` (plan de credibilidad/engagement de marca en X).

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| R1 | ~~Desmontar el producto y el embudo de ReachFront y copiar el bucle~~ **HECHO 2026-12-25**: desmontaje + versión Cha0smagick (4 trabajos: Growth Engine, ASO, keywords/rank, competitors) enlazados desde aquí | DIR | ambos docs existen y se citan |
| R2 | ~~Barrido Reddit y publicación~~ **HECHO 2026-12-25**: 32 consultas; reglas de 18 subs leídas; 4 comentarios publicados y verificados en r/GhostHunting, r/AstralProjection, r/LucidDreaming y r/chaosmagick (con divulgación; sin enlaces donde la regla lo prohíbe); subs con prohibición de promo descartados | CRO | ≥3 respuestas publicadas y verificadas (permalink en `docs/reach-leads-2026-12-25.md`); 0 autoposteos |
| R3 | Rutina semanal: lunes barrido + 3–5 respuestas; viernes rank de 3 keywords/app y cambios de rivales; medir referidos reddit.com / x.com en GA4 y delta de instalaciones en Play Console | CRO/DAT | 4 semanas de registro en `docs/reach-leads-*.md`; sesiones referidas > 0; 1 línea de lectura |
| R4 | Huecos vistos en los hilos (método pitagórico de sigilo; sinastría en astrología): no construir aún; decidir con la demanda que traiga R2/R3 | DIR | decisión escrita; sin app nueva antes del 4 % de compra |
| R5 | ~~Proceso X formal~~ **HECHO 2026-12-25**: reglas de X leídas; ~25 búsquedas live; 7 tweets originales (6 de producto + índice) + 3 respuestas con divulgación publicados y verificados en @Cha0smagickLABS (9 URLs en `docs/reach-x-2026-12-25.md`; el índice queda fijado); cola de tweets pendientes anotada | CRO | ≥3 piezas/día en X; URLs verificadas; 0 textos duplicados |
| R6 | **Hecho (fase 1) 2026-12-25**: credibilidad de marca en X — perfil optimizado (bio, ubicación, web, banner `assets/images/x-banner.png` 1500×500), tweet índice fijado, **15 follows** del nicho (13→28), **2 piezas de utilidad/pregunta**, **5 respuestas útiles con like** (4 sin promo, 1 con divulgación) y **11 likes**; verificación humana resuelta por el dueño y actividad retomada sin bloqueo; **1 seguidor real** (@SanpakuSoul). Plan de 7 días, bucles y 22 cuentas en `docs/reach-x-growth-2026-12-25.md` | CRO | verificación resuelta; 15 follows y 5 respuestas el primer día; 1 seguidor espontáneo; métricas semanales en el doc |

### Fase D — Datos (aplicada 2026-12-25)

Diagnóstico del salto 100 → 500: `docs/crecimiento-100-a-500-2026-12-25.md`.
Esquema y uso de la base: `docs/base-datos-2026-12-25.md`.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| D1 | ~~Base SQLite única e ingesta incremental~~ **HECHA 2026-12-25**: `data/cha0smagick.db` + `scripts/db/ingest.py` (ventas Play/Hotmart, GSC, GA4, catálogo, reseñas, audiencia, outreach, keywords, leads Reddit/X, Play Console). Segunda ejecución = 0 filas nuevas / 0 actualizadas | DAT | `python scripts/db/ingest.py --summary` termina con `verificacion OK` y suma de ventas = agregados |
| D2 | Rutina semanal: ingesta + leer el resumen antes de decidir | DAT | 4 ejecuciones registradas en `ingested_runs` |

### Fase S — Escalar de 100 a 500 (propuesta 2026-12-25 · **SUSTITUIDA por Fase $5K**)

> Sus tareas S1–S6 quedan absorbidas por el plan `docs/plan-5000-apps-curso-2026-12-25.md`
> (fugas L1–L12 y fases F/C/A/H). Se conserva como histórico.

Base medida: Play ~114 USD/mes netos (32 cargos), Hotmart 75 USD en 2026 (10 ventas),
correo 3 suscriptores, Telegram 2.752, cursos de 97/67 USD enlazados en 2–3 páginas de 1.000+.
Faltan ~380 USD/mes: 4–5 ventas de curso/mes o 102 cargos más de Play.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| S1 | Poner el curso ($97 Goetia / $67 Sigilo) en las 5 páginas top que ya reciben clics, con UTM propio | CRO | ≥1 `purchase_click` de curso por página en 30 días |
| S2 | Webhook Hotmart → GA4 + MailerLite con etiqueta de comprador (cierra G7) | DAT | evento `purchase` en GA4 con producto y valor |
| S3 | Secuencia post-compra: gracias + reseña en Play (`leave-a-review.html`) + upsell | CRO | enviada a los 10 compradores Hotmart; ≥5 reseñas nuevas |
| S4 | Captura de correo en las 5 páginas top + bienvenida activada | CRO | de 3 a ≥100 suscriptores en 30 días |
| S5 | Oferta en Telegram 2×/semana durante 4 semanas con UTM | CRO | 40 clics atribuidos y ≥2 ventas de curso |
| S6 | Mantener Reach Engine (R3) y medir con la DB cada lunes | CRO/DAT | 4 semanas de registro; referidos reddit/x > 0 |

### Fase $5K — Apps primero + Curso bilingüe de Magia del Caos (plan 2026-12-25, **APROBADO**)

Plan atómico completo, aritmética, gates y mapa de especialistas:
`docs/plan-5000-apps-curso-2026-12-25.md`. Avance y porcentajes: `docs/avance-5000.md`.
Tanda 1 (2026-12-25): 0.1, 0.3 selftest, 0.4 parcial, F1/F2 parciales, C1 waitlist ES/EN,
C2 `chaos-course/outline.json` (11 módulos, 52 lecciones).

**Meta:** US$5.000 netos/mes a 12 meses con gates a 30/90/180/365 días:
Apps ~3.000 $ (577 cargos × 5,20 $ neto o 500 × 6,00 $) + Hotmart ~2.000 $ (10 curso
insignia + 5 cursos + 20 libros/bundles al mes). Base: ~125 $/mes.

| # | Tarea | Resp. | Aceptación |
|---|---|---|---|
| $5K-0 | Fase 0: GSC renovado (dueño), webhook Hotmart→GA4/MailerLite desplegado, UTMs, tablas de embudo del curso en la DB | DAT/CRO | `purchase` real en GA4; `ingest.py --summary` con embudo |
| $5K-F | Fase 1: cerrar las 12 fugas verificadas (L1–L12): cursos en páginas top, captura de correo, post-compra, ASO pack, CTR SEO, Reach/Telegram, Hotmart (reseñas/afiliados/Blueprint/order bump), precio apps | CRO/ASO/DAT | cada fuga con su aceptación en el plan §2 |
| $5K-C | Curso insignia bilingüe de Magia del Caos (11 módulos: 0–10, 52 lecciones ES/EN, 11 quizzes + examen final, workbook PDF, plantillas, landings ES/EN, Hotmart completo, afiliados 60 %, lanzamiento fundador) | CONT/HOTMART | waitlist ≥150 o ≥10 preventas antes de escribir; ≥20 ventas fundador y ≥10 reseñas a 30 días |
| $5K-A | Motor de apps: listings 12/12, prompt de reseña nativo, 6–12 apps nuevas, herramientas→app, precio/promos, distribución, ads solo con CAC validado | ASO/DEV | gates G1–G4 del plan §6 |
| $5K-H | Motor Hotmart: escalera de oferta, order bump/upsell, reseñas, 20 microafiliados, contenido de apoyo | CRO | 5 afiliados con ≥1 venta/mes; gate G4 |
| $5K-D | Medición: ingesta semanal + revisión de gates con la DB | DAT | 4 semanas registradas por gate |

## 5. Backlog absorbido (de los planes eliminados)

Estos puntos vienen de los planes anteriores y siguen vigentes, con su estado corregido:

| Origen | Punto | Estado hoy |
|---|---|---|
| guerrilla 4.1 | listmonk autoalojado para volumen de correo | **Pendiente**; MailerLite ya funciona con 7 suscriptores. Decidir cuando la lista pase de 500 |
| guerrilla 4.2 | astronomy-engine para el ascendente en herramientas web | **Pendiente**; afecta a `tools/full-birth-chart.html` y a Astral Lab (fuera del repo) |
| guerrilla 4.3 | Bundle EN | **Hecho** (`N108147778I`); falta landing propia |
| guerrilla 4.4 | Freemium en 1-2 apps | **Pendiente**; pasa a Fase 3 |
| guerrilla 4.6 | Lista de correo propia | **Desbloqueado**: API operativa, 7 suscriptores, sin secuencia |
| guerrilla 4.7 | Ritmo en Telegram + tarjeta compartible | **Pendiente**; la tarjeta ya está implementada |
| audit-5000 §5.1 | Checkout verificado | **Hecho** (abrir + ventas reales) |
| audit-5000 §5.2 | Reconciliación financiera | **Parcial**: Hotmart sí (API), Play no |
| audit-5000 §5.3 | Eventos GA4 probados | **Hecho**: ≈970 page_view y 12 purchase_click en 28d |
| seo-top1 | Estabilizar el sitio antes de perseguir top-3 | **Vigente**: 84 % de páginas sin clic |
| seo-top1 | Cluster de sigilos a top-3 | **Vigente**: hoy pos 10-12, CTR 2 % |
| contenido-p1-03 | 145 artículos pendientes del cluster servitors | **Congelado**: no se escribe hasta consolidar |
| contenido-p1-03 | 12 herramientas de segunda capa | **Congelado** por la misma razón |
| ASO-play-titles | Títulos ≤30 caracteres y consistencia | **Vigente**: pasa a tarea 1.6 |

---

## 6. Puertas externas (actualizadas)

| # | Puerta | Estado | Qué falta |
|---|---|---|---|
| G1 | IDs de checkout de Hotmart | **Cerrada** (4 IDs verificados) | — |
| G2 | Transacción de prueba + refund | **Parcial** | hacer una compra real de 3,99 $ y su refund |
| G3 | CSV financieros de Play | **Abierta** | export mensual desde Play Console |
| G4 | GA4 | **Cerrada** (API operativa) | — |
| G5 | Service account GSC | **Cerrada** | — |
| G6 | MailerLite | **Cerrada** (API responde) | — |
| G7 | Webhook Hotmart → GA4/MailerLite | **Abierta** | URL del receptor + secreto |
| G8 | Meta Pixel / Google Ads | **Abierta** | IDs reales (hoy `PONER_...`) |
| G9 | Play Console | **Parcial** | precios por país y disponibilidad |
| G10 | Código promo de Play | **Abierta** | crear el código |
| G11 | Bot en Telegram | **Abierta** | añadirlo a canal y grupos |
| G12 | Consentimiento legal | **Abierta** | matriz de proveedores firmada |
| G13 | Acceso GSC | **Cerrada 2026-10-21** | — |

---

## 7. Histórico cerrado (absorbe `plans-completados.md`)

- Inventario canónico de URLs (`docs/canonical-asset-inventory.md`, v1.2.0).
- Reconciliación catálogo apps/páginas/Play (`docs/reconciliacion-catalogo.md`).
- Instrumentación del embudo y allowlist de analítica (`docs/event-contract.md`).
- Auditoría de indexación, E-E-A-T y herramientas gratuitas (P1-11 a P1-15).
- Corrección de la oferta: apps-bundle sin promesa imposible, flash-sale retirada, complete-access con compras reales.
- Corrección de prueba social: reseña real, contadores unificados, claims de reembolso unificados.
- Retirada de datos de clientes y cookies del árbol público.
- Referencias vivas: docs/canonical-asset-inventory.md, docs/event-contract.md, docs/reconciliacion-catalogo.md, docs/aso-12-apps.md, docs/OWNER-MANUAL-CHECKLIST.md, docs/ecosistema-telegram-2026-10.md.
- Informe público 2026 en PDF (`projects/informe-2026/`).

---

## 8. Medición

Un comando: `python scripts/cro-weekly.py [días]` → GSC + GA4 + ventas Hotmart.
Revisión semanal. Un cambio sin métrica asociada no se considera hecho.

| Métrica | Hoy | 30 días | 90 días |
|---|---|---|---|
| Sesiones/mes | 607 | 900 | 1.500 |
| Clic de compra / sesión | 1,98 % | 3 % | 4 % |
| Venta / sesión | 0,16 % | 0,35 % | 0,5 % |
| Reseñas de la app estrella | 23 | 30 | 40 |
| Suscriptores de correo | 7 | 100 | 300 |
| Ventas Hotmart/mes | 1 | 3 | 6 |

> **Nota de medición (2026-11-29):** las cifras de sesiones de esta tabla incluyen el tráfico
> automatizado de Singapur (37 % en los últimos 90 días). Sobre sesiones reales, el clic de
> compra es ~3,2 % y no 1,98 %. Los objetivos de conversión se mantienen; el punto de partida
> es mejor. Ver `docs/estado-de-animo-y-momento-2026-11.md` §1.3.

## 9. Reglas de ejecución

1. Nada se declara hecho sin evidencia en producción (URL, commit o salida de comando).
2. Un cambio que no se puede medir no se hace, salvo que sea un defecto de confianza o legal.
3. No se publican testimonios sin enlace verificable, ni urgencias con fecha falsa.
4. No se prometen bundles de apps: Play no los permite.
5. Cada URL nueva responde a una consulta con demanda y enlaza a un producto.
6. Antes de escalar tráfico, el embudo debe superar el 3 %.

## 10. Registro de cambios

| Fecha | Cambio |
|---|---|
| 2026-10-01 | v1: plan único tras absorber el backlog de ventas, SEO, legal y Telegram |
| 2026-11-07 | v2: se añaden los planes de contenido y de top-3 del cluster de sigilos |
| 2026-11-19 | v3: mega-auditoría con datos frescos (GSC/GA4/Hotmart/Play), cierre de 6 puertas, corrección de estados obsoletos, plan 90 días orientado a conversión |
| 2026-11-29 | v4: Fase T (cuatro salas de Telegram) y Fase M (momento de compra frente a estado de ánimo), con datos de GA4 por día de la semana |
| 2026-12-24 | Fase N: herramientas gratuitas con lógica de las apps (motor astro, Zener, sigilo), auditoría visual y SEO de captura. Plan atómico: `docs/plan-atomic-2026-12-24.md`; informes: `docs/app-logic-to-web-tools-2026-12-24.md`, `docs/design-audit-tools-2026-12-24.md` |
| 2026-12-24 | Fase N2: cohesión de botones de compartir (iconos SVG de marca), 5 oráculos web (lunar, I Ching, Rider-Waite, Futhark, Goetic Altar) con datos de las apps, sitemap e índice; `docs/visual-cohesion-oracles-2026-12-24.md` |
| 2026-12-25 | **Tanda 8**: Bloque 1 cerrado (18/18 plantillas, PDF 107 pp auditado y corregido, erratas/método/citas revisados con `reviewed_modules: 11`, legal revisado, QA actualizado, manifiesto regenerado) y Bloque 3.1 escrito (4 secuencias de email EN/ES, calendario de lanzamiento, 20 objetivos de afiliados + kit); F1 completo con `es/index.html` vivo; **Hotmart**: productos EN 9422031 y ES 9422942 activos con 52 lecciones, 11 quizzes, examen, certificado, cupón FUNDADOR y landings con botón de compra (`docs/hotmart-ejecucion-2026-12-25.md`); tracker global 41 % |
| 2026-12-25 | **Tanda 7**: landing de venta completa ES/EN (programa 11 módulos, 52 lecciones, 107 pp, FAQ, legales, schema), `chaos-course/hotmart-manifest.json` + guion de carga Hotmart, borrador legal y checklist QA, 7 figuras SVG y 6 plantillas; tracker global 23 % |
| 2026-12-25 | **Tanda 6**: curso COMPLETO — módulos 8–10 ES/EN (52/52 lecciones, ~29,2k palabras EN / ~30,3k ES), quizzes m8–m10 + examen final de 20 preguntas EN/ES (120 preguntas por idioma), workbook 107 pp por idioma; tracker global 17 % |
| 2026-12-25 | **Tanda 5**: curso — módulos 6 y 7 ES/EN (40/52 lecciones por idioma, ~23,1k palabras EN / ~24k ES), quizzes m6/m7, PDF regenerado a 84 pp, 4 figuras SVG y 3 plantillas; tracker global 16 % |
| 2026-12-25 | **Tanda 4**: curso — módulos 4 y 5 ES/EN (30/52 lecciones por idioma, ~17,7k palabras EN / ~18,4k ES), quizzes m4/m5, workbook PDF EN/ES de 64 páginas (`scripts/build-chaos-course-pdf.py`, `chaos-course/output/`); tracker global 14 % |
| 2026-12-25 | **Tanda 3**: curso — módulos 2 y 3 ES/EN (20/52 lecciones por idioma, ~12,3k palabras EN / ~12,8k ES), quizzes m2/m3, `chaos-course/sources.md` (bibliografía + mapa de evidencia); validador OK; tracker global 12 % |
| 2026-12-25 | **Tanda 2**: curso — módulos 0 y 1 completos ES/EN (8/52 lecciones) y quizzes m0/m1 (`chaos-course/content/`), validador `scripts/content/validate-course.py` OK; captura MailerLite en 5 herramientas top (`scripts/content/add-tools-capture.py`); tracker actualizado (global 11 %) |
| 2026-12-25 | Plan $5K **APROBADO**. Tanda 1: waitlist del curso EN/ES (`books/chaos-magick-course.html`, `es/curso-magia-del-caos.html`), CTA + captura MailerLite en 6 páginas top (`scripts/content/add-waitlist-cta.py`), `chaos-course/outline.json` (11 módulos/52 lecciones), tracker `docs/avance-5000.md`; webhook `--selftest` OK; GSC bloqueado (`invalid_grant`, dueño) |
| 2026-12-25 | **Meta vigente US$5.000 netos/mes** (antes 100→500). Fase $5K — Apps primero + curso bilingüe de Magia del Caos: plan atómico en `docs/plan-5000-apps-curso-2026-12-25.md` (pendiente de aprobación); Fase S marcada como sustituida |
| 2026-12-25 | Fase D — Datos: `data/cha0smagick.db` (SQLite) + `scripts/db/ingest.py` incremental; `docs/base-datos-2026-12-25.md`. Fase S — Escalar de 100 a 500: diagnóstico `docs/crecimiento-100-a-500-2026-12-25.md` (cuello: oferta de curso sin conectar, sin lista propia ni bucle post-compra) |
| 2026-12-25 | Fase R — Reach Engine: desmontaje de ReachFront, versión Cha0smagick y primer barrido Reddit/X con 8 hilos verificados y borradores; `docs/reachfront-desmontaje-2026-12-25.md`, `docs/reach-cha0smagick-2026-12-25.md`, `docs/reach-leads-2026-12-25.md`. Ejecución: 4 comentarios Reddit verificados (r/GhostHunting, r/AstralProjection, r/LucidDreaming, r/chaosmagick) y 9 piezas en @Cha0smagickLABS (6 tweets + 3 respuestas), en `docs/reach-x-2026-12-25.md`. Crecimiento de marca X: perfil optimizado + banner + tweet índice fijado (R6); verificación humana resuelta por el dueño; 15 follows, 2 piezas de utilidad, 5 respuestas con like y 11 likes; 1 seguidor real (@SanpakuSoul); plan en `docs/reach-x-growth-2026-12-25.md` |
