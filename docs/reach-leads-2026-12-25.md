# Reach Leads — primer barrido Growth Engine (25-dic-2026)

> Lo que hace ReachFront con su Growth Engine, hecho a mano con BrowserOS neo (sesión real
> del dueño): buscar en Reddit y X hilos donde alguien pide una app como las nuestras,
> verificar cada hilo abriéndolo, quedarse solo con los que ayudan de verdad y dejar un
> borrador de respuesta. **Publicación (25-dic, tras autorización del dueño)**: respuestas
> publicadas desde la cuenta real u/Cha0smagick vía BrowserOS neo; ver «Ejecución» abajo.
> Modelo: `docs/reach-cha0smagick-2026-12-25.md`; proceso en X: `docs/reach-x-2026-12-25.md`.

## Ejecución 25-dic (reglas auditadas + publicado)

**Reglas leídas** (`about/rules.json` de cada sub, más el texto visible del hilo):
- **Con prohibición explícita de promoción → NO se publica**: r/TarotCards (no selling/advertising),
  r/TarotReading (enlaces externos solo a verificados), r/goetia (sin publicidad ni autopromoción),
  r/astrologymemes (promo solo para miembros activos), r/runes (sin anuncios; además prohíbe IA),
  r/IChingDivination (sin spam/autopromoción), r/Divination (app ads prohibidos), r/occult
  (autopromoción continuada + sin contenido IA), r/Psychic (sin links a webs/servicios),
  r/Witch (prohíbe texto generado con IA), r/BabyWitch (solo hilo mensual de promo),
  r/realwitchcraft, r/paranormal, r/Androidapps (sin self-promotion ni contenido de dev).
- **Permitido con divulgación y respuesta útil y puntual**: r/GhostHunting (la regla de
  self-promo apunta a canales de vídeo/spam), r/AstralProjection («Share relevant work with
  context. Disclose your connection»), r/LucidDreaming («Some self promotion is ok within
  reason»), r/chaosmagick (sin regla anti-promo; hay filtro anti-spam).

**Publicado y verificado** (cada comentario se releyó en el hilo y es de u/Cha0smagick):

| # | Sub / hilo | App | Cómo | URL |
|---|---|---|---|---|
| 1 | r/GhostHunting — [What are some good devices and apps for starting out](https://www.reddit.com/r/GhostHunting/comments/1yqntbr/) (22-dic) | NOCTEM | Respuesta EN con divulgación, **sin link** (la regla de self-promo prohíbe enlaces repetidos al mismo contenido; la cuenta ya había puesto un enlace a NOCTEM el 28-oct en otro hilo) | https://www.reddit.com/r/GhostHunting/comments/1yqntbr/what_are_some_good_devices_and_apps_for_starting/19unpyv1hyq2p/ |
| 2 | r/AstralProjection — [Best apps for meditation or AP?](https://www.reddit.com/r/AstralProjection/comments/1w16fwr/) (28-ago) | Lucid Dream: Astral Projection | Respuesta EN con divulgación + link de Play | https://www.reddit.com/r/AstralProjection/comments/1w16fwr/best_apps_for_meditation_or_ap/19unqfn15395t/ |
| 3 | r/LucidDreaming — [Journal Apps](https://www.reddit.com/r/LucidDreaming/comments/1vhi72j/) (6-ago) | Dream Machine | Respuesta EN con divulgación + link de Play | https://www.reddit.com/r/LucidDreaming/comments/1vhi72j/journal_apps/19unqw9vpqpxh/ |
| 4 | r/chaosmagick — [sigils... im confused](https://www.reddit.com/r/chaosmagick/comments/1yfuenq/) (8-dic) | Chaos Sigil Maker | Respuesta EN (método + divulgación + link de Play), publicada tras la ventana de cooldown | https://www.reddit.com/r/chaosmagick/comments/1yfuenq/sigils_im_confused/19unre2c59fy8/ |

Notas de ejecución:
- Reddit aplica **cooldown entre comentarios** (RATELIMIT: «9 minutos» tras el primero,
  luego «1 minuto»): se esperó y se reintentó; no se fuerza.
- Se cambió el hilo 1wqzlb3 de la tabla de abajo por el hilo **nuevo** 1yqntbr (misma pregunta,
  sin link duplicado de la cuenta).
- Los hilos 1–8 de la tabla original quedan **sin publicar** cuando su subreddit prohíbe
  promoción; no se fuerza la regla. La fila «nuevo» significa «descubierto», no «publicado».

## Cómo se hizo (método)

- **Reddit**: búsqueda pública con el navegador (sesión BrowserOS neo), sin API.
  32 ejecuciones de consulta: 17 con `sort=relevance&t=year` y 10 con
  `sort=relevance&t=month` sobre el banco de `docs/reach-cha0smagick-2026-12-25.md` §3
  (varias se repiten entre rondas), más 5 de control con `sort=new&t=month`
  (estas devolvieron casi todo ruido: no se usan para discovery). Cada candidato se abrió y
  se leyó: título, texto y primer comentario; la antigüedad es el «hace X» que muestra
  Reddit el 25-dic-2026 (aproximada).
- **X**: 3 búsquedas live desde la sesión firmada (`best tarot app` / recommendation,
  `lucid dreaming app`, `ghost hunting app`). Resultado: cuentas promocionando su propia app
  (64tarot, 2026), listas de terceros y posts de 2018–2024. **0 hilos con encaje**.
- **Filtro**: se quedan solo hilos donde recomendar una app nuestra ayudaría de verdad
  (§4 del modelo). Los de más de 180 días se excluyen. Los que piden algo que la app no
  hace, también.
- Las URLs con `/comments/<id>/` se abrieron y resuelven al hilo; los enlaces a Play salen
  de `data/play-catalog.json`.

## Hilos que pasan el filtro (8)

| # | App | Hilo | Sub | Antigüedad | Encaje | Estado |
|---|---|---|---|---|---|---|
| 1 | Tarot Rider Waite | [What do you think about digital tarot reading apps?](https://www.reddit.com/r/TarotCards/comments/1ypqbhd/) | r/TarotCards | 5 d (≈20-dic) | **alto** | nuevo |
| 2 | Tarot Rider Waite | [are these tarot reading apps accurate/trustable?](https://www.reddit.com/r/TarotReading/comments/1ymfov7/) | r/TarotReading | 9 d (≈16-dic) | medio | nuevo |
| 3 | Arcana Goetia | [New to Goetia. Looking for advice on where to start](https://www.reddit.com/r/goetia/comments/1yntiuw/) | r/goetia | 7 d (≈18-dic) | **alto** | nuevo |
| 4 | Astral Lab | [App Recommendations ?](https://www.reddit.com/r/astrologymemes/comments/1yrqtzp/) | r/astrologymemes | 2 d (≈23-dic) | **alto** | nuevo |
| 5 | Norse Rune Oracle | [Rune reading app](https://www.reddit.com/r/runes/comments/1yaihuw/) | r/runes | 24 d (≈1-dic) | **alto** | nuevo |
| 6 | NOCTEM | [Any ghost hunting apps you've used that worked for you?](https://www.reddit.com/r/GhostHunting/comments/1wqzlb3/) | r/GhostHunting | 3 m (≈sep) | **alto** | nuevo |
| 7 | PSI Gym | [Best way to use zener cards?](https://www.reddit.com/r/Psychic/comments/1y0h3wk/) | r/Psychic | 1 m (≈nov) | **alto** | nuevo |
| 8 | I Ching Oracle | [What do you use I Ching websites or apps for?](https://www.reddit.com/r/IChingDivination/comments/1yo04v1/) | r/IChingDivination | 7 d (≈18-dic) | medio | nuevo |

> Antes de publicar cualquiera: mirar las reglas del subreddit (y si hay hilo de promoción
> semanal). Ojo con **r/runes**: es un sub académico; el borrador reconoce que la app es un
> instrumento de lectura, no una fuente de estudio. En **r/Psychic** y **r/GhostHunting** la
> autopromoción suele estar restringida: si el hilo no permite enlaces, quitar el enlace y
> nombrar la app; si no, no postear.

---

### 1. r/TarotCards — «What do you think about digital tarot reading apps?» (5 d)

- URL: https://www.reddit.com/r/TarotCards/comments/1ypqbhd/
- Pide: si las apps sirven para practicar tarot cuando no puede comprar un mazo físico, si
  las lecturas son fiables, y qué opinan de Galaxy Tarot (ya la usa).
- Por qué entra: pregunta directa por apps de tarot; nuestra app es un mazo RWS completo
  offline. Al ser de pago (9,99 $), el borrador lo dice y ofrece la alternativa gratis.

**Borrador (EN):**

> Short answer: an app is a real way to practise when a physical deck isn't an option, but
> use it as a deck, not as something that does the reading for you.
>
> Full disclosure, I built one: Rider-Waite Tarot: Full Deck (Android, $9.99 one-time, works
> offline). It's the complete 78-card RWS deck, upright and reversed, with one-card,
> three-card and Celtic Cross spreads, no account and no ads. What it gives you is the full
> deck with reversals on your phone; whether you connect with it is the part I can't promise.
>
> If $9.99 isn't worth it right now, staying with Galaxy Tarot while you learn is fine.
> Write your own one-line meaning before you check the app's — the practice is in the draw
> and the notes, not in the app.
>
> Play: https://play.google.com/store/apps/details?id=com.cha0smagick.unofficialraiderwaite

### 2. r/TarotReading — «are these tarot reading apps accurate/trustable?» (9 d)

- URL: https://www.reddit.com/r/TarotReading/comments/1ymfov7/
- Pide: si las lecturas de app son fiables; es principiante y desconfía.
- Por qué entra (medio): no pide recomendación, se puede aportar método sin enlace. No
  promocionar a la primera; si preguntan, ahí sí.

**Borrador (EN), sin enlace:**

> The trust question is mostly in the interpretation layer, not in the draw. What helped me:
> decide what the cards mean to you before you look at the app's text (write one line),
> then read the app's version and compare. Check whether it gives you upright and reversed
> meanings and the position meaning, or just a generic paragraph — that difference matters
> more than the graphics.
>
> A screen can be a prompt for reflection; no app "transfers energy", and any that claims it
> is selling you something. (Disclosure: I built an offline Rider-Waite app, so I'm not a
> neutral voice here.)

### 3. r/goetia — «New to Goetia. Looking for advice on where to start» (7 d)

- URL: https://www.reddit.com/r/goetia/comments/1yntiuw/
- Pide: libros y recursos para empezar en serio; cita el Lesser Key / Ars Goetia.
- Por qué entra: el que empieza necesita la fuente y una referencia de consulta; Arcana
  Goetia es la referencia de los 72 con sello, rango, correspondencias y comando.

**Borrador (EN):**

> Start with the source: the Lesser Key of Solomon (the Ars Goetia), including the
> preliminary instructions, not just the list of 72 spirits. Keep a written log from day
> one: date, spirit, what you asked, what you did, what happened. A lot of what circulates
> online skips the preliminaries.
>
> Full disclosure: I built Arcana Goetia (Android, $3.99 one-time, works offline) for the
> "look it up during the working" part — the 72 spirits with seal, rank and correspondences,
> an invocation command for each, planetary timing, an altar screen and a log of
> operations. It's a reference and a log, not a replacement for the source text or for
> practice.
>
> Play: https://play.google.com/store/apps/details?id=com.cha0smagick.sigilgeneratorfinal

### 4. r/astrologymemes — «App Recommendations ?» (2 d)

- URL: https://www.reddit.com/r/astrologymemes/comments/1yrqtzp/
- Pide: qué apps de astrología usan, tras probar The Pattern; le interesa la precisión.
- Por qué entra: pregunta abierta por apps; Astral Lab calcula la carta natal en el
  dispositivo. No vender sinastría ni compatibilidad: la ficha no la menciona.

**Borrador (EN):**

> Full disclosure: I built one, so filter this accordingly. Astral Lab (Android, $6.99
> one-time, offline) computes your natal chart from birth date, time and place on the
> device and reads planets, houses and aspects in plain language. It's a chart reader, not
> a daily-horoscope or compatibility app like The Pattern.
>
> When comparing apps for accuracy, look at whether they show you the placements and the
> aspects table behind the text, or only a summary. That's the part I'd check before
> switching.
>
> Play: https://play.google.com/store/apps/details?id=com.cha0smagicklabs.astralchart

### 5. r/runes — «Rune reading app» (24 d)

- URL: https://www.reddit.com/r/runes/comments/1yaihuw/
- Pide: si existen apps de lectura de runas.
- Por qué entra: respuesta directa; no hay app dominante en el hilo. El sub es académico:
  el borrador deriva el estudio a su wiki y no vende la app como curso.

**Borrador (EN):**

> Disclosure: I made one, so take the recommendation with that in mind. Norse Rune Oracle
> (Android, $3.99 one-time, works offline) does Elder Futhark readings: all 24 runes,
> single / three-rune / Runic Cross spreads, and meanings by question area (love, work,
> spirituality, decisions) instead of generic one-liners. It's a reading tool, not a rune
> course — for learning the runes themselves, this sub's wiki is the right place to start.
> If you try it and something reads wrong, tell me.
>
> Play: https://play.google.com/store/apps/details?id=com.japps.norse_oracle

### 6. r/GhostHunting — «Any ghost hunting apps you've used that worked for you?» (3 m)

- URL: https://www.reddit.com/r/GhostHunting/comments/1wqzlb3/
- Pide: apps que hayan usado y les hayan funcionado; el hilo ya recomienda Ovibox, Ghost
  Hunting Tools, Paranormal Field Kit.
- Por qué entra: pregunta directa por apps; NOCTEM es un kit de campo (SLS, EVP, EMF,
  temperatura, protocolo, log). El borrador no reclama hablar con espíritus y avisa del
  precio.

**Borrador (EN):**

> Full disclosure: I built NOCTEM (Android, $9.99 one-time, offline), so I'm not neutral.
> It's a field kit rather than a "spirit talker" app: SLS-style body detection on camera,
> EVP capture and playback, EMF and temperature readings, a written investigation protocol
> and a session log. It doesn't claim to talk to spirits — what it records is for you to
> interpret.
>
> If you want free, the apps other people mention in this thread are cheaper ways to start;
> NOCTEM is for when you want the instruments and the log in one place.
>
> Play: https://play.google.com/store/apps/details?id=com.cha0smagicklabs.noctemapp

### 7. r/Psychic — «Best way to use zener cards?» (1 m)

- URL: https://www.reddit.com/r/Psychic/comments/1y0h3wk/
- Pide: cómo desarrollar ESP con cartas Zener; dice que acierta ~90 % de «square cards» con
  un método casero.
- Por qué entra: pide método; la respuesta honesta es protocolo y azar, y PSI Gym
  precisamente compara contra el azar y guarda historial.

**Borrador (EN):**

> Getting 90% on squares after a day is a promising start, but the number that matters is
> hits over full runs versus chance. Fix the protocol before adding anything: 25 cards,
> five symbols, 5 hits expected by chance per run; complete the run and log the total
> instead of counting the hot streak. That's the only way to see whether the effect
> survives attention drift.
>
> Full disclosure: I made PSI Gym (Android, $3.99 one-time, offline) — Zener protocol, hit
> rate compared with chance, session history and guided training. It's a scorekeeper, not
> proof of anything. If you already keep records by hand, the paper version teaches the
> same lesson.
>
> Play: https://play.google.com/store/apps/details?id=com.cha0smagicklabs.zenercards

### 8. r/IChingDivination — «What do you use I Ching websites or apps for?» (7 d)

- URL: https://www.reddit.com/r/IChingDivination/comments/1yo04v1/
- Pide: qué hace la gente con webs/apps de I Ching; **está construyendo su propia
  herramienta**. No es un comprador: encaje medio, participación como maker sin promo.
- Por qué entra: da la respuesta que busca (casos de uso) y abre conversación; no enlazar a
  la app salvo que lo pida.

**Borrador (EN), sin enlace:**

> I'm building an I Ching tool too, so I'm not a neutral answer. From my side, people open
> an app for two different jobs: (1) casting without fiddling with coins — three coins, six
> lines, moving lines and the transformed hexagram; and (2) keeping a log so they can see
> how a question evolved over time. The part people abandon is long AI-style
> interpretation; what keeps them using it is a clean cast and the text in front of them.
>
> Out of curiosity, what are you landing on for the casting: exact three-coin randomness,
> or a shortcut?

---

## Descartados (y por qué) — el filtro también es resultado

| Hilo | Motivo |
|---|---|
| r/occult — [Looking for a Reliable Sigil Maker (PS: Sigil Scribe is HORRIBLE)](https://www.reddit.com/r/occult/comments/1wqv5pu/) (3 m) | Pide método **pitagórico**; Chaos Sigil Maker usa 6 alfabetos + kameas, no ese método. No recomendar. **Hueco**: hay demanda de un generador pitagórico; nuestra tool web de sigilos hace reducción clásica de vocales, no pitagórica. |
| r/AstrologyCharts — [What websites/apps do y'all use?](https://www.reddit.com/r/AstrologyCharts/comments/1wnssxn/) (3 m) | Interés principal: **sinastría**. Astral Lab no la ofrece según ficha. |
| r/AstrologyCharts — [I tried lots of natal chart calculator websites…](https://www.reddit.com/r/AstrologyCharts/comments/1x4sx6a/) (2 m) | Se queja de interpretaciones genéricas; no pide app. Astral Lab no promete interpretación tradicional. Solo escuchar. |
| r/realwitchcraft — [What apps would you recommend for moon tracking?](https://www.reddit.com/r/realwitchcraft/comments/1u6tefk/) (6 m) | >180 días. Además pide iOS gratis; Moon Phases es Android de pago. |
| r/LucidDreaming — [Any good apps for lucid dreaming?](https://www.reddit.com/r/LucidDreaming/comments/1tcw6n1/) (8 m) | >180 días. |
| r/LucidDreaming — [Looking for a simple, cozy lucid dreaming app…](https://www.reddit.com/r/LucidDreaming/comments/1qb4bss/) (1 a) | >180 días. |
| r/Divination — [What tarot apps (if any) do you actually connect with in 2026?](https://www.reddit.com/r/Divination/comments/1strfwd/) (8 m) | >180 días (buen hilo, pero el modelo oculta >180 d). |
| r/taoism — [Apps to learn more about the I Ching/Book of Changes?](https://www.reddit.com/r/taoism/comments/1u2k161/) (7 m) | >180 días. |
| r/astrologymemes — [What's the best astrology app from your experience?](https://www.reddit.com/r/astrologymemes/comments/1smqyn8/) (8 m) · r/Zodiac — [What are the best astrology apps?](https://www.reddit.com/r/Zodiac/comments/1sfp87m/) (9 m) | >180 días. |
| Hilos «I built / I launched my app» (r/iosapps, r/chaosmagick, r/GhostHunting, r/IndieDev…) | Son otros devs presentando lo suyo, o competidores directos. No son clientes; no se responde con promo. |
| X (3 búsquedas live) | Promoción de 64tarot (2026), listas de terceros, posts de 2018–2024 con preguntas ya cerradas. 0 encaje. |

## Siguiente acción (dueño, 15–20 min)

1. Abrir los hilos 1, 3, 5 y 7 (los de pregunta directa), mirar reglas del sub, editar el
   borrador con voz propia, publicar **uno o dos hoy** (no todos de golpe: Reddit filtra
   cuentas que responden muchos hilos de promo seguidos).
2. Apuntar en la tabla `Estado = respondido` y la fecha.
3. Si un hilo pide algo que no damos (p. ej. sinastría, pitagórico), no promocionar; anotar
   como hueco de producto.
