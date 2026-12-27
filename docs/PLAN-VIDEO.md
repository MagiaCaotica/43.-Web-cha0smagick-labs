# Plan para vender más a precio actual + prueba de vídeo corto — 26-dic-2026

> **Estado: EN EJECUCIÓN desde el 26-dic-2026.** S1–S4 producidas: 12 shorts BTL/deep
> dive (una por app) publicados en **YouTube Shorts del canal Magia Caotica: Magia del
> Caos** (`UCglU9np0SqGcnrCMLyVOqKA`), Instagram Reels y Telegram ES/EN (enlaces en
> `content-calendar/video-shorts-s*.json` y `...video-shorts-cha0smagick\status.md`).
> **Incidencia de canal (27-dic-2026):** los 12 shorts se subieron primero por error al
> canal “Alekos lo juega 2.0” (`UC9DIByXSYIoH3_l4ZnKU_dA`); se re-subieron todos al canal
> correcto (Magia Caotica) y las copias del canal equivocado las retira el dueño (sin
> acceso desde esta sesión). Regla fija: solo Magia Caotica; nunca otro canal.
> **Créditos Flow usados:** 20 de 50 del día (2 clips Veo 3.1 Lite 9:16 8 s); 0 US$.
> Precios congelados: no se aplican subidas ni rebajas; el estudio de precios queda como
> referencia, no como tarea de esta fase.
> **Aportes:** `biz/ventas`, `biz/publicista`, `media/guionista` y auditoría propia con
> `data/data-analyst`/`soc/economista`; datos de Play, CSV de diciembre, cuentas y
> herramientas conectadas el 26-dic-2026.

## 0. Conclusión

1. **No es un problema de precio. Es un problema de alcance cualificado, prueba y ruta de
   clic.** A precio actual (media 3,80 US$ netos por cargo) el negocio hace ~115 US$/mes
   con ~30 cargos/mes. Vender “en masa” no es un ajuste de precio: exige multiplicar
   tráfico y conversión.
2. **Las promos de diciembre sí hicieron pico.** El CSV del 1–23-dic muestra 31 cargos
   brutos (28 netos) y una semana fuerte: 16–19-dic concentró **11 cargos en 4 días
   (2,75/día)** frente a **1,05/día** el resto. Pero el mes sigue en ~31 cargos y el ticket
   bajó (Sigil/VÖLVA a 2,00 US$, Tarot a 5,00). El pico fue de calendario, no un ritmo
   sostenido. **Corrijo mi lectura anterior:** con noviembre solo no se veía; con
   diciembre, el pico existe. Lo que no existe es un pico que se sostenga al precio de lista.
3. **Higgsfield está conectado, pero no sirve para volumen hoy:** cuenta @cha0smagick
   (miembro desde dic-2026) en plan gratis, **0 créditos**, sin plan pago activo. El plan
   mínimo (Starter) ronda 15–19 US$/mes y Seedance 2.5 cuesta 80 créditos por un clip de
   5 s: 2–3 clips al mes. No compensa.
4. **La alternativa ya está pagada y conectada:** Google Flow con **Google AI Plus**.
   Tu plan incluye 50 créditos/día + 200/mes; Veo 3.1 Lite cuesta 10 créditos por clip
   de 4/6/8 s y Omni 1.2 Flash 3 créditos/s a 720p. Es suficiente para 3–4 vídeos/semana
   con b-roll reutilizado, **sin gastar dinero extra**.
5. **Plan:** 3 conceptos/semana × 2 idiomas = 6 clips/semana, 28 días, en YouTube
   Shorts + Instagram Reels; Telegram (2.752) como canal principal de venta; Reddit
   manual; $0 de medios. Primero se arregla la ruta de clic y la medición; si no, el vídeo
   es un adorno.
6. **Techo honesto:** con la audiencia actual (384 sesiones/28d; 4,49k subs; 169 IG;
   1 seguidor en X; 2.752 Telegram) el techo realista es **40–60 ventas/mes** a 60–90
   días. Cien ventas/mes exigen 2.500–5.000 sesiones/mes o 200k–1M views/mes de vídeo.
   Quinientas ventas/mes no salen de esta audiencia: exigen otro canal o publicidad con
   CAC validado.

---

## 1. La evidencia al 26-dic-2026

### 1.1 Diciembre: la promo funcionó como pico, no como ritmo

Fuente: `projects/salesreport_202612.csv` (cargos y reembolsos hasta el 23-dic).

| Periodo | Cargos brutos | Reembolsos | Netos | Días | Ritmo bruto/día |
|---|---:|---:|---:|---:|---:|
| Noviembre (mes completo) | 31 | 3 | 28 | 30 | 1,03 |
| Diciembre 1–23 | 31 | 3 | 28 | 23 | 1,35 |
| Dic 16–19 (días con promo) | 11 | 2 | 9 | 4 | **2,75** |
| Resto de diciembre (19 días sin promo marcada) | 20 | 1 | 19 | 19 | 1,05 |

- Descuentos explícitos de esos días: Sigil Maker 2,00 US$ (3 cargos, 1 reembolsado),
  VÖLVA 2,00 US$, Tarot Rider-Waite 5,00 US$. También hubo PSI GYM a 2,99 US$ y
  precios locales por debajo de lista.
- El pico de 4 días duplicó el ritmo, pero **el mes (hasta el 23) no superó los 31
  cargos brutos de noviembre**. A precio de lista, sin descuento, ese mismo volumen
  valdría más; aun así, 31–40 cargos/mes no es “venta en masa”.
- No hay datos del 24–31 de diciembre en el CSV; no se extrapola.

### 1.2 Plataformas y tráfico: lo que veo y lo que no

| Fuente | Dato | Lectura |
|---|---|---|
| GSC 28d (cierre 23-dic) | 23.524 impresiones, 322 clics, CTR 1,37%, pos. 24,5 | Hay visibilidad; el clic no está. |
| GA4 28d | 384 sesiones; 14 clics de compra; 12 clics a Play | El embudo web es diminuto; la mayoría de ventas ocurre dentro de Play y no se atribuye. |
| YouTube enlazado desde la web | “Magia Caotica: Magia del Caos”, 4,49k subs, 597 vídeos; últimos largos 65–431 views; Shorts 14–248 views | Base grande para el nicho hispano, pero el alcance por vídeo reciente es bajo y el idioma es español; EE.UU. es ~46% del neto. |
| Instagram | 169 seguidores, 25 publicaciones; últimos posts con actividad visible | No es un canal de alcance todavía; sirve para reciclar, no para liderar. |
| X @Cha0smagickLABS | 97 posts, 28 following, **1 seguidor** | No es un canal de venta hoy. |
| TikTok | No existe la cuenta @cha0smagicklabs | Hueco, pero no se abre hasta validar formato. |
| Telegram | 2.752 (canal + coven) | **El activo más grande y el único que se puede activar hoy sin algoritmo.** |
| Email | 3 suscriptores | Casi nulo; capturar es una deuda. |
| Reddit | 4 respuestas publicadas y verificadas el 25-dic | Útil si se hace a diario y con reglas; no es volumen instantáneo. |

**Lo que no pude verificar:** el YouTube Studio del canal “Magia Caotica” no es accesible
desde la cuenta de Google conectada (`no tienes permiso`); el Studio logueado es otro
canal (“Alekos lo juega 2.0”). Por tanto, “muchas visitas” no lo pude comprobar en YouTube
Studio. Si el panel que miras es otro (TikTok, otro canal, Instagram insights), dilo y lo
reviso; la estrategia de abajo no depende de eso: cambia el *dónde*, no el *qué*.

**Actualización 27-dic-2026:** el YouTube Studio de “Magia Caotica: Magia del Caos” ya es
accesible y es el único canal donde se suben los vídeos de este proyecto; el Studio de
“Alekos lo juega 2.0” quedó sin permiso. Los 12 shorts están re-subidos en Magia Caotica.

### 1.3 ¿Por qué no vende en masa? La aritmética

- **Cargos actuales:** ~30/mes. **Cargos equivalentes a la semana promo:** ~82/mes
  (11 cargos/4 días × 30).
- **Embudo desde vídeo** (supuestos conservadores 0,5–1% clic a Play × 2–5% compra en
  ficha = 0,01–0,05% views → venta): 82 ventas/mes exigirían **165k–825k views/mes**;
  100 ventas/mes, **200k–1M views/mes**. Hoy un Short del canal hace 14–248 views.
- **Embudo desde web** (2–4% de sesión a cargo, el orden de magnitud del histórico):
  100 ventas/mes exigen **2.500–5.000 sesiones/mes**; hoy hay 384/28d. Multiplicar por
  6–13.
- **Audiencia propia** (Telegram + YouTube): 7.242 personas. A 2% de conversión serían
  ~145 ventas **una vez**, no al mes. No se puede exprimir dos veces la misma gente sin
  nueva entrada.

**Conclusión:** no hay masa todavía. El plan no promete viralidad; construye el embudo
que puede producir 40–60 ventas/mes y monta el vídeo como canal de entrada a 60–90 días.

---

## 2. Herramientas de vídeo: Higgsfield vs. Google Flow

### 2.1 Higgsfield (conectado, no recomendado ahora)

- Cuenta conectada: **@cha0smagick · “Magia Caotica: Magia del Caos Práctica”**, miembro
  desde diciembre de 2026; perfil con 0 seguidores y **0 créditos** (indicador bajo el
  avatar). Plan gratis: **0 créditos/mes**, modelos seleccionados, una generación a la
  vez; la marca de agua de Higgsfield puede aparecer en la salida.
- Precios vistos en tu sesión (toggle anual): **Starter 15 US$/mes** (200 créditos/mes),
  **Plus 25 US$/mes** (1.000), **Ultra 45 US$/mes** (3.000). En mensual son más caros.
- Coste real de un clip: Seedance 2.5 a 5 s/1080p marca **80 créditos**. Starter = 2–3
  clips/mes. Para 12 clips/mes hace falta Plus (1.000 créditos) o pagar extra.
- **Decisión:** no pagar Higgsfield ahora. Con 0 créditos no se puede generar; pagar
  ~15–25 US$/mes para 3–12 clips no se justifica con 30 cargos/mes. Si en el futuro un
  formato concreto demuestra conversión, se reevalúa Starter.

### 2.2 Google Flow (conectado, incluido en tu Google AI Plus)

- Tu suscripción: **Google AI Plus (400 GB)**, activa desde el 19-ene-2026. La sesión de
  Flow ya está iniciada; no hace falta pagar ni configurar nada.
- Créditos: **50/día + 200/mes** (los diarios no acumulan). Veo 3.1 Lite: **10 créditos**
  por clip de 4/6/8 s a 720p. Omni 1.2 Flash: **1 crédito/s a 360p, 3/s a 720p**; 10 s a
  720p = 30 créditos. AI Plus añade 1080p de upscaling y clips de hasta 15 s.
- Capacidad mensual si se usa a diario: ~1.700 créditos ≈ **170 clips Veo Lite** o **56
  clips Omni 10 s/720p**. Para el plan de 12 conceptos/mes con 1 b-roll por concepto
  (12 clips × 10 créditos = 120 créditos) sobra; el b-roll se reutiliza.
- **No se generó nada ni se gastó crédito** en esta auditoría; solo se abrieron y leyeron
  las páginas.

### 2.3 Alternativas gratuitas (si algún día hace falta más)

| Herramienta | Gratis | Límite / pega |
|---|---|---|
| Google Flow | 50 créditos/día (sin plan); más con AI Plus | 720p; 4–8 s Veo Lite / 10 s Omni; invisible SynthID |
| Krea | 100 unidades/día | modelos y watermark según plan; verificar términos |
| Runway | 125 créditos una vez | no renueva; watermark |
| Adobe Firefly | generaciones diarias limitadas | no publica cuántas; watermark competitivo |
| Kling | créditos mensuales gratuitos | cantidad variable; watermark; uso comercial solo pago |
| ComfyUI local (Wan/LTX) | ilimitado en tu GPU | requiere GPU y montaje técnico; no es “gratis” en tiempo |
| Higgsfield | 0 créditos | no sirve para volumen sin pagar |

**Decisión:** Flow para todo el plan. Nada de contratar Higgsfield ni otras herramientas
hasta que haya un formato con clics >1% durante dos semanas.

### 2.4 Skills de motion graphics instaladas (26-dic-2026)

Se instalaron en `C:\Users\USER\.config\opencode\skills\` las 10 skills de
`github.com/iart-ai/motion-skills` (MIT): `explainer-video`, `repo-launch-video`,
`chart-animation`, `animated-infographic`, `talking-head-b-roll`, `remotion-video`,
`javascript-animation`, `lower-thirds`, `motion-art-direction` y `animation-principles`.
Son guías y scripts para motion graphics por código (títulos, lower thirds, contadores,
infografías, Remotion); sirven para las piezas de texto/overlay de los cortos y para
animar los ganchos. **No sustituyen las capturas reales** (regla 70% pantalla real):
los planos `[IA]`/`[TEXTO]` del guion pueden montarse con estas skills/Remotion, pero
los 2 planos de Flow y las 6 pantallas reales siguen siendo obligatorios.

**Generado 26-dic-2026 (20 créditos de Flow):** b-roll de S1 en
`C:\Users\USER\Documents\opencode projects\video-shorts-cha0smagick\assets\`:
`broll-01-tinta-luz.mp4` (concepto 4, Sigil Maker) y `broll-02-lluvia-ventana.mp4`
(concepto 5, Tarot), ambos 720×1280, 8.0 s, 24 fps, QA visual en `output/qa-broll-*.png`.
Sin texto, personas, manos, dispositivos ni interfaz.

---

## 3. Estrategia a 28 días (precio actual, 0 US$ de medios)

### 3.1 La oferta

> **Actualizaci?n 26-dic-2026:** los 5 redirects `/go/<app>-app` ya est?n creados en `go/` (ver `.opencode/plans/go-app-redirects.md`); faltan las 6 grabaciones reales y los 2 primeros b-roll.

- **Puerta única:** Chaos Sigil Maker (5,0★/24 valoraciones, 73 cargos en 6 meses).
  Mensaje: **“Convierte una frase en un sigilo, sin conexión, sin cuenta, sin
  suscripción. Pago único.”**
- **Secundarias:** Arcana Goetia (4,83★/6), Tarot Rider-Waite (4,5★/10), NOCTEM, PSI GYM.
  No meter las 12 apps en el mismo mensaje.
- **Prueba:** las 24 valoraciones reales de Sigil Maker y los 72 espíritus/review real de
  Goetia. Cero testimonios inventados, cero promesas de resultados mágicos.
- **Sin descuentos:** nada de bajar a 2,99/2,00; si se quiere acelerar, se da **valor
  extra** (guía, PDF, código para creador), no precio.
- **Precio en el copy:** “$3.99 once · offline · no account” en cada pieza de Sigil;
  “$9.99 once” en Tarot/NOCTEM.
- **Ruta de clic (arreglar antes de grabar):** hoy `/go/sigilo` manda a la guía de lead
  magnet, no a la app; `/go/apps/` manda al catálogo. Para esta campaña:
  1. Crear 5 redirects cortos (`/go/sigil-app`, `/go/goetia-app`, `/go/tarot-app`,
     `/go/noctem-app`, `/go/psi-app`) que apunten a la ficha de Play con
     `referrer=utm_source=...&utm_medium=...&utm_campaign=...` (o a la página de la app
     con UTM). Sin esto, no hay atribución por pieza.
  2. En YouTube: link directo a Play en descripción y comentario fijado.
  3. En Instagram/TikTok: link en bio al redirect de la app que toque; cambiar la bio
     solo cuando cambie la app.
  4. Medir: clics a Play, clics de compra, ventas; no impresiones ni likes.
- **Nota:** los redirects son un cambio de código pequeño; va en su propio plan
  (`.opencode/plans/`), no se hacen en esta fase.

### 3.2 Canales y cadencia

| Canal | Rol | Cadencia | Formato | CTA |
|---|---|---|---|---|
| **Telegram** (2.752) | Venta directa al público que ya confía | 3 value posts/semana + 1 oferta/semana | Clip de 15–20 s + 2–3 frases de valor + 1 enlace | Redirect de la app con UTM |
| **YouTube Shorts** (4,49k) | Descubrimiento en español | 3/semana | 20–28 s, 9:16, gancho en 2 s | Comentario fijado + descripción |
| **Instagram Reels** (169) | Reciclaje y marca | 3/semana (mismo clip, versión EN o ES) | 20–28 s | Link en bio |
| **TikTok** | **No abrir** hasta tener 6 piezas validadas | — | — | — |
| **X** | **No usar para vídeo** | — | — | — |
| **Reddit** | Respuestas que resuelven | 3–5/semana | Texto + link solo si lo piden | Directo a app |
| **Web/SEO** | Capturar demanda existente | 1 corrección/semana | Fix de títulos/meta con 0 clics | `/apps/...` → Play |

- **No abrir más canales** de los que se puedan sostener 28 días. El plan de `publicista`
  es correcto en esto: 3 publicaciones buenas en 2 canales > 6 mediocres en 5.
- **Idioma:** versión ES para YouTube/Telegram; versión EN (texto en pantalla + copy) para
  Instagram/TikTok cuando se abra. El público que paga (EE.UU.) no es el que más ve.
- **Cada video = una app.** Nunca “las 12 apps” en el mismo clip.

### 3.3 Calendario de 28 días

| Semana | Producción | Publicación | Medición |
|---|---|---|---|
| **S1 (27-dic–2-ene)** | Arreglar redirects/UTM; grabar 6 pantallas reales (Sigil, Goetia, Tarot, NOCTEM, PSI, Dream Machine); generar 2 b-roll en Flow | 2 Shorts/Reels (conceptos 4 y 5: prueba/producto); 2 posts TG; 1 oferta TG a Sigil | Clics a Play; CTR; ventas atribuidas; retención 3 s |
| **S2 (3–9-ene)** | 3 conceptos nuevos (1, 2, 3); 1 b-roll por concepto | 3 Shorts (ES) + 3 Reels (ES/EN); 3 value TG; 1 oferta TG (Goetia) | Comparar hooks; matar el peor |
| **S3 (10–16-ene)** | Rotar mejores hooks; reutilizar b-roll; según resultados, 3 o 4 conceptos | 3 Shorts + 3 Reels; 3 value TG; 1 oferta TG (Tarot) | Clic a Play ≥1% del alcance en Shorts; Telegram ≥0,5% clic |
| **S4 (17–23-ene)** | Duplicar el concepto ganador; clip de prueba real de PSI/noctem; cierre | 3 Shorts + 3 Reels; 3 TG; 1 directo/audio TG con la app (0 coste) | Decisión D28: escalar, iterar o parar |

**Semana 0 (antes del 27):** verificar que cada función que se muestra existe en el build
actual (exportar/guardar sigilo, guardar registro, tiradas, etc.). El guionista lo dejó
marcado; no grabar una función antes de verla en pantalla.

### 3.4 Conceptos de vídeo (6)

| # | Hook (0–2 s) | App | Real (70% del clip) | B-roll IA (1 clip de 8 s) | CTA |
|---|---|---|---|---|---|
| 1 | “Lo hiciste. No lo anotaste.” | Goetia | Registro de una operación y su histórico | Cuaderno cerrándose | `/go/goetia-app` |
| 2 | “Modo avión forzado.” | Sigil Maker | App abriéndose sin datos y generando un sigilo | Móvil en otra habitación / avión | `/go/sigil-app` |
| 3 | “Esta tirada la haces mal.” | Tarot | Pregunta mal formulada → corrección en pantalla | Fundido oscuro con la frase | `/go/tarot-app` |
| 4 | “5,0★ con 24 personas.” | Sigil Maker | Ficha de Play real + 2 s de instalación | Destello de tinta/luz | `/go/sigil-app` |
| 5 | “Airplane mode tarot.” | Tarot | Barra de modo avión + 78 cartas + Cruz Celta | Lluvia en ventana (8 s) | `/go/tarot-app` |
| 6 | “Log first.” | NOCTEM | Protocolo, SLS/EVP/EMF y registro real | Noche, bosque, linterna | `/go/noctem-app` |

**Regla fija:** máximo 2 planos de IA; **nunca** IA mostrando la interfaz, la salida del
producto (sigilo, tirada, sello), manos usando el móvil, testimonios ni “evidencia”
paranormal. La IA ambienta; la pantalla real prueba.

### 3.5 Guiones cortos (5) — adaptados de `media/guionista`

**1 · Chaos Sigil Maker · 22 s · EN · hook: “Sentence in. Sigil out.”**
- 0–2 s `[IA]` tinta negra, papel, humo; texto **SENTENCE IN. SIGIL OUT.**
- 2–4 s `[REAL]` app abierta, escribir la frase; texto “Type it plainly.”
- 4–8 s `[REAL]` elegir alfabeto y kamea → generar; texto “6 alphabets · kameas”.
- 8–12 s `[REAL]` sigilo resultante a pantalla completa, zoom manual; texto “That’s the output.”
- 12–15 s `[REAL]` guardar en la biblioteca; texto “No account. No ads.”
- 15–18 s `[TEXTO]` “$3.99, one time. Offline.”
- CTA: “Chaos Sigil Maker → link in bio” (`/go/sigil-app`). Audio: drone grave, sin VO.
- Recorte: plano 5. **Verificar antes de grabar** que la biblioteca/guardado está en el build.

**2 · Arcana Goetia · 25 s · EN · hook: “72 spirits, offline.”**
- 0–2 s `[IA]` mesa de piedra, incienso, sombra de páginas; texto **SEAL. RANK. HOUR.**
- 2–5 s `[REAL]` lista de los 72, scroll real; texto “72.”
- 5–10 s `[REAL]` abrir un espíritu: sello, rango, hora planetaria.
- 10–15 s `[REAL]` texto de invocación en pantalla.
- 15–20 s `[REAL]` guardar una entrada en el registro.
- 20–25 s `[TEXTO]` “72 seals · offline · $3.99 one time.” CTA `/go/goetia-app`.
- Audio: campana + coro bajo, sin VO. Recorte: planos 4+5.

**3 · Tarot Rider-Waite · 24 s · EN · hook: “Airplane mode tarot.”**
- 0–2 s `[REAL]` barra de estado con modo avión activado; texto “Airplane mode.”
- 2–5 s `[REAL]` abrir la app: las 78 cartas.
- 5–10 s `[REAL]` sacar una carta y invertirla a mano; texto “Reversals.”
- 10–16 s `[REAL]` Cruz Celta, 10 posiciones, scroll; texto “Celtic Cross · 10 positions.”
- 16–20 s `[REAL]` tocar una carta: nombre y significado; texto “Offline. No signal needed.”
- 20–24 s `[TEXTO]` “78 cards · $9.99 once.” CTA `/go/tarot-app`.
- Audio: silencio de cabina + drone mínimo. Recorte: plano 5.

**4 · NOCTEM · 28 s · EN · hook: “Log first. Then interpret.”**
- 0–2 s `[IA]` noche, luna, hierba, sin figuras; texto **LOG FIRST.**
- 2–5 s `[REAL]` nueva sesión / protocolo.
- 5–10 s `[REAL]` SLS (cámara) y EVP (micrófono) en pantalla real.
- 10–15 s `[REAL]` EMF y temperatura; lecturas del móvil.
- 15–20 s `[REAL]` registro: notas, hora, etiquetas.
- 20–24 s `[REAL]` lista de sesiones guardadas.
- 24–28 s `[TEXTO]` “4 sensors · protocol · log. Offline. No account.” → `/go/noctem-app`.
- Audio: ambiente nocturno capturado con el micro del móvil. Recorte: plano 6.
- En pantalla: “readings”, nunca “prueba de fantasma”.

**5 · PSI GYM · 20 s · EN · hook: “Guess. Then check the log.”**
- 0–2 s `[IA]` cartas boca abajo sobre mesa oscura, sin interfaz; texto **GUESS.**
- 2–5 s `[REAL]` elegir símbolo Zener, iniciar ronda.
- 5–10 s `[REAL]` 5–8 rondas reales, dedo tocando.
- 10–14 s `[REAL]` resultado de la ronda y comparación con el azar.
- 14–18 s `[REAL]` historial de sesiones.
- 18–20 s `[TEXTO]` “$3.99 one time. Offline.” → `/go/psi-app`.
- Audio: percusión seca, sin VO. Límite: no promete “desarrollar psi”; el gancho es el
  contraste honesto contra el azar.

### 3.6 Plantilla reutilizable “X en 20 segundos” (7 planos)

1. 0–2 s · `[IA]` o `[TEXTO]`: hook de 3 palabras. Para el scroll.
2. 2–4 s · `[REAL]`: app abierta en su pantalla de inicio, sin logo ni placa.
3. 4–8 s · `[REAL]`: la acción única que define la app.
4. 8–12 s · `[REAL]`: resultado en pantalla, zoom manual.
5. 12–15 s · `[REAL]`: una función secundaria (registro, historial, biblioteca).
6. 15–18 s · `[TEXTO]`: precio único, offline, sin cuenta (uno por línea).
7. 18–20 s · `[TEXTO]`: nombre exacto de la app + CTA.

Rotación: Sigil → Goetia → Tarot → NOCTEM → PSI → Dream Machine → I Ching → Moon →
VÖLVA → Astral Lab → Lucid Dream → Eerie Roads.

### 3.7 Regla BTL y deep dive (dueño, 26-dic-2026)

**Todo vídeo lleva contenido deep dive y vende en BTL (below the line):** nada de venta
directa, precio como gancho ni CTA duro. La venta va dentro de una **historia** con la
que el target se identifique y que conecte con sus **sueños y esperanzas** — conseguir
dinero es clave para muchos de ellos. El producto aparece como herramienta dentro de la
historia (lo que alguien hace con ella), no como oferta al final.

- Los guiones de §3.5 y los hooks de §3.4 se reescriben con esta regla antes de grabar;
  el CTA pasa a ser una invitación suave (“si te pasa esto, mira cómo lo resolvió…”).
- Deep dive = por qué funciona / cómo se hace paso a paso / qué hace distinto, con
  prueba real (pantalla de la app, cifras propias verificadas). No basta un clip bonito.
- Se mantiene la honestidad: sin promesas mágicas de resultados, sin testimonios falsos,
  sin dinero fácil. La historia muestra el proceso y el producto como parte de él.
- Aplica al canal de vídeo (YouTube Shorts, Reels, Telegram) y a los artículos que
  acompañen la venta: también se escriben en BTL.

### 3.8 Estado de ejecución S1 (26-dic-2026)

- **Producidos y publicados 2 shorts** (27,6 s y 28,2 s, 1080×1920, 30 fps, −14 LUFS,
 VO es + b-roll Flow + capturas reales), regla BTL/deep dive aplicada:
  - `btl-sigil-trabajo` — Chaos Magick Sigil Generator: YouTube `youtube.com/shorts/ux-wEZFiHXE`,
    Instagram `instagram.com/reel/Dha3cjfsrnn/`, Telegram `t.me/magiacaotica/1427` y
    `t.me/cha0smagicklabs/424`.
  - `btl-tarot-dinero` — Tarot Rider Waite: YouTube `youtube.com/shorts/iWVvskYr-PA`,
    Instagram `instagram.com/reel/Dha3-3LsrfT/`, Telegram `t.me/magiacaotica/1428` y
    `t.me/cha0smagicklabs/425`.
- **Etiqueta de contenido de IA** activada en ambos reels de Instagram (el b-roll viene de Flow).
- **Incidencia corregida (26-dic):** el primer intento de Reels salió recortado 1:1 (se aceptó el recorte por defecto de Instagram y se perdía texto). Se borraron y republicaron en 9:16 eligiendo **Original** en “Recortar”; verificado 720×1280 en ambos. Regla fija añadida a `AGENTS.md` (global).
- **Capturas reales:** disponibles en `D:\1. APPS ANDROID\_TikTok_Shorts\` (12 vídeos S1
  renderizados) y en `D:\arreglar todo\remotion-lab\public\<app>-s1\{raw,stills}` (scrcpy
  1080×2400). No hace falta dispositivo para el montaje.
- **Pendiente:** S2–S4 (3 conceptos/semana), medir clics/ventas a 7/14/28 días con las tablas de §4.2, y decidir día 28.
- **S2 publicada (26-dic, adelantada a su ventana 3–9 ene):** `btl-goetia-registro` (Goetia, 26,2 s), `btl-noctem-registro` (NOCTEM, 28,4 s) y `btl-psi-azar` (PSI GYM, 29,7 s); b-roll reutilizado de S1 (0 créditos nuevos); captions y textos por canal en `output/s2-publish.md`; registro en `content-calendar/video-shorts-s2-2027-01.json`.
  - Goetia: YouTube `youtube.com/shorts/vVTKa8l-Uww` · Instagram `instagram.com/reel/Dha7ScjMBx1/` · Telegram `t.me/magiacaotica/1429` y `t.me/cha0smagicklabs/429`.
  - NOCTEM: YouTube `youtube.com/shorts/FKxbVkFZ3no` · Instagram `instagram.com/reel/Dha7ddusG6n/` · Telegram `t.me/magiacaotica/1430` y `t.me/cha0smagicklabs/430`.
  - PSI GYM: YouTube `youtube.com/shorts/3vb0FvP2GRM` · Instagram `instagram.com/reel/Dha7oYpMHrl/` · Telegram `t.me/magiacaotica/1431` y `t.me/cha0smagicklabs/431`.
  - IG verificado vertical 720×1280 con etiqueta de IA en los 3.
- **S3 publicada (27-dic, adelantada a S3 · 10–16 ene):** `btl-dream-machine` (27,0 s), `btl-iching-pregunta` (27,3 s) y `btl-moon-fases` (27,9 s); b-roll reutilizado (0 créditos nuevos); nuevos redirects `/go/dream-app`, `/go/iching-app` y `/go/moon-app` (UTM→referrer, 200 en vivo); captions en `output/s3-publish.md`; registro en `content-calendar/video-shorts-s3-2027-01.json`.
  - Dream Machine: YouTube `youtube.com/shorts/oiZZad2V5fU` · Instagram `instagram.com/reel/DhdQKSKsXnH/` · Telegram `t.me/magiacaotica/1432` y `t.me/cha0smagicklabs/437`.
  - I Ching Oracle: YouTube `youtube.com/shorts/isQp0wEcf38` · Instagram `instagram.com/reel/DhdQVXOM7vM/` · Telegram `t.me/magiacaotica/1433` y `t.me/cha0smagicklabs/436`.
  - Moon Phases: YouTube `youtube.com/shorts/D5xtdVDyb8U` · Instagram `instagram.com/reel/DhdQgcrsVti/` · Telegram `t.me/magiacaotica/1434` y `t.me/cha0smagicklabs/438`.
  - IG verificado vertical 720×1280 con etiqueta de IA en los 3. Labs recibió Dream/Moon en versión ligera 720×1280 (la subida del MP4 completo caducó por red).
- **GSC 27-dic:** snapshot nuevo ingerido; 21 páginas ≥90 imp y 0 clics (era 22); 345 clics / 23.551 impresiones en las 500 páginas top (eran 339 / 23.334). Sin cambios de título adicionales.
- **S4 publicada (27-dic, adelantada a S4 · 17–23 ene):** `btl-volva-runas` (Norse Rune Oracle, 27,3 s), `btl-astral-carta` (Astral Lab, 27,3 s), `btl-lucid-ritual` (Lucid Dream, 27,1 s) y `btl-eerie-azar` (Eerie Roads, 27,8 s); b-roll reutilizado; nuevos redirects `/go/volva-app`, `/go/astral-app`, `/go/lucid-app` y `/go/eerie-app`; captions en `output/s4-publish.md`; registro en `content-calendar/video-shorts-s4-2027-01.json`.
  - VÖLVA: YouTube `youtube.com/shorts/ugukWo5qZ1c` · Instagram `instagram.com/reel/DhdU8CTMT11/` · Telegram `t.me/magiacaotica/1435` y `t.me/cha0smagicklabs/439`.
  - Astral Lab: YouTube `youtube.com/shorts/1IL7oplU5P4` · Instagram `instagram.com/reel/DhdVHIms_vV/` · Telegram `t.me/magiacaotica/1436` y `t.me/cha0smagicklabs/440`.
  - Lucid Dream: YouTube `youtube.com/shorts/nwM02O8qVuQ` · Instagram `instagram.com/reel/DhdVSZJsD_J/` · Telegram `t.me/magiacaotica/1437` y `t.me/cha0smagicklabs/441`.
  - Eerie Roads: YouTube `youtube.com/shorts/HG2jMSiBmzM` · Instagram `instagram.com/reel/DhdVe2rs2Sc/` · Telegram `t.me/magiacaotica/1438` y `t.me/cha0smagicklabs/442`.
  - IG verificado vertical 720×1280 con etiqueta de IA en los 4. Telegram labs recibió versiones lite 720×1280; @magiacaotica los originales. Con S4 quedan **12 shorts BTL, una por app**; el plan de vídeo de 28 días queda producido entero y solo pendiente de la lectura a 7/14/28 días.

---

## 4. Medición, presupuesto y reglas de decisión

### 4.1 Lo que se mide (y lo que no)

- **Sí:** clics a Play por pieza/canal (redirect + UTM/referrer), clics de compra, ventas,
  **retención a 3 s** en Shorts/Reels, comentarios con intención (“¿dónde la bajo?”),
  reseñas nuevas en Play.
- **No:** impresiones, likes, seguidores, “views” sin clic. Son vanidad.
- **Instrumentación mínima:** links con `utm_source` (youtube|instagram|telegram|reddit),
  `utm_medium` (shorts|reel|post|comment), `utm_campaign` (app_v1), y en Play
  `referrer=...` para leer la atribución en Play Console. GA4/Play Console no están
  conectados a esta sesión; el dueño debe mirar los clics y ventas a 7/14/28 días.

### 4.2 Umbrales

| Plazo | Señal | Decisión |
|---|---|---|
| **Día 7** | ¿Los redirects funcionan? ¿Cada pieza tiene clic? | Corregir enlace/UTM antes de grabar más |
| **Día 14** | Retención 3 s <45% o clic a Play <1% del alcance en Shorts | Cambiar gancho, no visual; repetir 3 hooks |
| **Día 14** | Telegram <0,5% de clic a `/go/...` | Reescribir el post: más valor, menos “compra” |
| **Día 28** | Clics a Play, clics de compra, ventas ≥ mes anterior (30–31 cargos) | Escalar el concepto ganador (2 posts/semana más) |
| **Día 28** | Ninguna pieza convierte | No abrir TikTok/X ni pagar herramientas; revisar oferta/landing |
| **Siempre** | Reembolsos >7,7% o queja de expectativa | Revisar ficha y claridad del vídeo; nunca culpar al precio |

### 4.3 Presupuesto de créditos y tiempo

| Concepto | Coste | Nota |
|---|---:|---|
| Google Flow b-roll | 0 US$ extra | Incluido en AI Plus; ~12 clips × 10 créditos = 120/mes de ~1.700 disponibles |
| Higgsfield | 0 US$ | No se usa; 0 créditos en la cuenta |
| Edición (CapCut/FFmpeg) | 0 US$ | Ya hay FFmpeg y scripts de vídeo en el repo |
| Música/ambiente | 0 US$ | Usar bancos libres o ambiente propio |
| Grabación de pantalla | 0 US$ | Móvil/emulador; verificar app real |
| Medios pagados | 0 US$ | No hasta validar CAC y conversión |
| Tiempo estimado | 6–8 h/semana | 3 conceptos × 2 versiones; 70% recorte/edición |

---

## 5. Lo que NO se hace en esta fase

- **No** se sube ni se baja ningún precio; no se aplican las 4 subidas del estudio de
  precios; quedan en pausa por decisión del dueño.
- **No** se repiten descuentos ni promos permanentes. La promo de diciembre ya demostró
  que hace pico, no ritmo; y el precio de referencia se erosiona.
- **No** se genera vídeo con IA que muestre interfaz, producto, manos, testimonios o
  evidencia paranormal. La IA solo ambienta.
- **No** se usa Higgsfield de pago ni se compran créditos mientras 30 cargos/mes no
  justifiquen 15–25 US$/mes.
- **No** se abren TikTok, X ni Pinterest para vídeo hasta validar un formato en Shorts/
  Reels.
- **No** se han producido vídeos todavía. Este documento es el plan que se aprueba antes
  de grabar/generar; se gastaron 0 créditos.

## 6. Próximo paso concreto

1. **Dueño aprueba** este plan (28 días, 3 conceptos/semana, canales Telegram + YouTube
   Shorts + Instagram Reels, Flow, $0 de medios).
2. **S1 antes de grabar:** crear los 5 redirects `/go/<app>-app` con UTM/referrer (plan de
   código aparte, 10 minutos), confirmar que cada app tiene las funciones que salen en el
   guion y capturar las 6 pantallas reales.
3. **Primer día de producción:** generar 2 clips de b-roll en Flow (10 créditos cada uno)
   y montar los conceptos 1 y 2 (Sigil + Goetia); publicar y medir 7 días.
4. **Día 14:** leer resultados con la tabla de §4.2; iterar hooks; no abrir canales nuevos.
5. **Día 28:** decidir: escalar el ganador, iterar o parar. Si se escala, entonces sí
   evaluar TikTok/EN y un presupuesto de ads con CAC validado.

---

## Anexo · Fuentes y estado de acceso (26-dic-2026)

- Play/CSV: `data/cha0smagick.db`, `data/play-catalog.json` (24-dic), `_play-listings.json`,
  `projects/salesreport_202612.csv` (cortado al 23-dic).
- Docs: `docs/archive/crecimiento-100-a-500-2026-12-25.md`, `docs/archive/reach-*.md`,
  `docs/PRECIOS.md`, `docs/ESTADO.md`.
- Cuentas vistas con BrowserOS neo (sesión del dueño): YouTube público “Magia Caotica”
  (UCglU9np0SqGcnrCMLyVOqKA; 4,49k subs, 597 vídeos), YouTube Studio logueado ahora en Magia Caotica
  (27-dic; “Alekos lo juega 2.0” quedó sin permiso); Instagram `@cha0smagick.labs` (169 seguidores, 25 posts);
  X `@Cha0smagickLABS` (97 posts, 1 seguidor); TikTok `@cha0smagicklabs` no existe.
- Higgsfield: `higgsfield.ai` sesión @cha0smagick, 0 créditos, sin plan pago; precios del
  día (anual): Starter 15 US$/mes (200 cr.), Plus 25 US$/mes (1.000), Ultra 45 US$/mes
  (3.000); Seedance 2.5 5 s 1080p = 80 créditos.
- Google: One “Google AI Plus (400 GB)” activo desde 19-ene-2026; Flow abierto como
  Alejandro. Límites de Flow: 50 cr/día + 200/mes; Veo 3.1 Lite 10 cr/clip; Omni 1.2
  Flash 1 cr/s (360p) y 3 cr/s (720p); según la ayuda de Flow y páginas de precios de
  dic-2026.
- No se generó ningún vídeo ni se gastó crédito. No se abrió Play Console. No se tocó
  precio ni se publicó en redes.
