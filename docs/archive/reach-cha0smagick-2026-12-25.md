# Reach Engine Cha0smagick — el modelo de ReachFront aplicado a nuestras apps (25-dic-2026)

> Copia operativa del modelo descrito en `docs/reachfront-desmontaje-2026-12-25.md`.
> No vendemos un SaaS: aplicamos su mismo bucle a las **12 apps de pago** que ya están
> publicadas. Datos de apps y precios: `data/play-catalog.json` (verificado 24-dic-2026);
> fichas y límites: `_play-listings.json` y `docs/aso-12-apps.md`.

## 0. La tesis, en una línea

ReachFront resuelve «ya construí la app, ¿y ahora quién la encuentra?». Nosotros ya tenemos
las 12 apps y 70+ herramientas web; lo que falta es el bucle de distribución: **buscar hilos
donde ya están preguntando por lo que tenemos, responder como el maker (con divulgación) y
medir**. Ese bucle es gratis: Reddit y X públicos con el navegador real (BrowserOS neo), sin
suscripción de 19 $/mes.

## 1. De ReachFront a nuestra versión

| Pieza de ReachFront | Nuestra versión (25-dic-2026) | Coste |
|---|---|---|
| Growth Engine (Reddit + X, ~20 búsquedas, check de encaje, borradores, estados) | Barrido manual con BrowserOS neo + banco de consultas de abajo; resultados y borradores en `docs/reach-leads-<fecha>.md` | 0 $ |
| ASO Generator | Ya existe: `docs/aso-12-apps.md` + `_play-listings.json`; arreglos pendientes en el PLAN (nombres web↔Play, reseñas) | 0 $ |
| Keyword Research + Rank Tracker | Lista corta de keywords por app (la de su ficha) y comprobación semanal en Play desde la sesión del navegador; registro en tabla | 0 $ |
| Competitor Watch | Lista de rivales por nicho (sacada de los hilos y de las búsquedas) y revisión semanal de título/short/rating | 0 $ |
| Review Intelligence | `data/play-reviews-2026-12-24.json` + `pages/leave-a-review.html` (ya existen) | 0 $ |
| Herramientas gratis como lead magnet | Ya tenemos 70+ tools web (sigilo, I Ching, runas, tarot, fases lunares, Zener, gráfico natal…) con CTA a la app | 0 $ |
| Idea Validator, Screenshot Studio, Marketing Board | **Fuera de alcance**: no hacen falta para el primer bucle | — |

## 2. Qué apps entran y con qué se responde

| App (título en Play, 24-dic) | Precio | Nicho / municipio | Estado hoy |
|---|---|---|---|
| Tarot Rider Waite | 9,99 $ | tarot Rider-Waite, 78 cartas, offline | 4,5★ (10) · 10+ |
| Arcana Goetia | 3,99 $ | grimorio Goetia, 72 espíritus, altar, registro | 4,83★ (6) · 50+ |
| Chaos Arcane Sigil Forge | 3,99 $ | sigilos de intención, 6 alfabetos, kameas | 5,0★ (24) · 50+ |
| Norse Rune Oracle | 3,99 $ | runas Elder Futhark, tiradas | 5,0★ (2) · 10+ |
| I Ching Oracle | 3,99 $ | 64 hexagramas, monedas, líneas móviles | 0 reseñas · 10+ |
| Astral Lab | 6,99 $ | carta natal calculada offline, planetas/casas/aspectos | 4,67★ (3) · 5+ |
| Dream Machine | 3,99 $ | sueño lúcido: MILD/WILD/SSILD, journal, RC | 5,0★ (1) · 10+ |
| Lucid Dream Astral Projection | 9,99 $ | binaurales, journal, temporizador OBE | 0 reseñas · 0+ |
| Moon Phases & Lunar Calendar | 3,99 $ | fases, calendario, planificador ritual | 4,25★ (4) · 10+ |
| NOCTEM | 9,99 $ | kit de investigación paranormal: SLS, EVP, EMF, log | 5,0★ (1) · 10+ |
| PSI Gym / ESP Test: Zener Cards & PSI | 3,99 $ | test Zener contra el azar, historial | 5,0★ (4) · 10+ |
| Eerie Roads | 9,99 $ | «chaos GPS»: coordenadas de azar y registro de sincronicidades | 5,0★ (1) · 1+ |

> La regla de ReachFront es «recomendar tu app solo donde ayudaría de verdad». Varias de
> nuestras apps son de **pago único** (3,99–9,99 $) y eso se dice en el borrador: en hilos
> donde piden gratis, o donde lo que piden no lo hace la app (p. ej. sinastría), no se
> responde con enlace.

## 3. El banco de consultas (~30, sin mantenimiento)

Se lanzan en Reddit con `sort=relevance` y ventana `t=month` (lo reciente) o `t=year`
(si el mes no da); en X con `f=live` desde la sesión de BrowserOS. Salen de título, short y
categoría de cada ficha.

- **Tarot**: `tarot app`, `best tarot app`, `tarot app recommendation`, `digital tarot reading apps`, `tarot app without AI`, `offline tarot app`
- **Goetia/grimorio**: `goetia app`, `goetia where to start`, `goetia grimoire`, `demon grimoire app`
- **Sigilos**: `sigil app`, `sigil generator`, `sigil maker recommendation`, `how do you do sigil work`
- **Runas**: `rune reading app`, `rune app`, `elder futhark app`
- **I Ching**: `i ching app`, `i ching websites or apps`, `online i ching cast`
- **Astrología**: `natal chart app`, `astrology app recommend`, `natal chart calculator apps`
- **Sueño lúcido / astral**: `lucid dreaming app`, `lucid dream journal app`, `astral projection app`
- **Luna**: `moon phase app`, `moon tracking app`
- **Paranormal**: `ghost hunting app`, `paranormal investigation app`, `ghost hunting apps that work`
- **ESP**: `zener cards`, `best way to use zener cards`, `esp test app`

Hoy están probadas 32 ejecuciones de consultas en Reddit (17 con `relevance&t=year`, 10 con
`relevance&t=month` y 5 de control con `sort=new&t=month`; varias consultas se repiten
entre rondas) y 3 en X; resultados en `docs/reach-leads-2026-12-25.md`.

## 4. Criterios de encaje (el filtro «¿ayudaría de verdad?»)

Un hilo **entra** si:

1. Pide recomendación, se queja o compara apps (no si solo presume de la suya).
2. Nuestra app es una respuesta honesta: misma función, Android, y el precio se explica.
3. Tiene ≤180 días (preferible ≤30). Un hilo de hace un año no se toca.
4. El subreddit permite responder con nombre propio (mirar reglas y si hay hilo de promo).

Un hilo **se descarta** si: es un lanzamiento de otro dev, es pidiendo «gratis» y la
nuestra es de pago (salvo que haya una herramienta web gratis equivalente), lo que pide no
lo hace la app, o tiene más de 180 días.

**Reglas de respuesta** (lo que ReachFront deja al usuario, con nuestro añadido):

- Responder primero a la pregunta; el enlace va al final y solo si aporta.
- **Divulgar siempre** que la app es nuestra («full disclosure: I built it»).
- Una respuesta por hilo, editada a mano; nada de autoposteo ni cuentas falsas.
- No recomendar en hilos de competidores que están presentando lo suyo.
- Escribir en el idioma del hilo (hoy todos los vivos están en inglés).
- Si la app no encaja del todo, se dice en el propio borrador (ej.: «no hago sinastría»).

## 5. La rutina (lo que sustituye a la suscripción)

| Cuándo | Qué | Tiempo |
|---|---|---|
| Lunes | Barrido: 10 consultas del banco en Reddit (relevance, t=month) + 3 en X; abrir y verificar los candidatos; apuntar en `docs/reach-leads-<fecha>.md` | 20–30 min |
| Lunes | Responder 3–5 hilos con borrador editado y divulgación; marcar estado (`respondido` / `descartado`) | 10–15 min |
| Viernes | Rank de 3 keywords por app (o solo las apps con hilo vivo) y cambio de rivales: título/short/rating | 15 min |
| Semanal | `python scripts/cro-weekly.py` para el embudo; mirar referidos reddit.com / x.com en GA4 | 5 min |

**Registro de estados**: en la tabla de cada `docs/reach-leads-<fecha>.md` (columnas
Estado y Fecha de respuesta). No hay base de datos ni script: ReachFront tiene 4.000+ apps y
tres planes; nosotros tenemos 12 apps y un navegador.

## 6. ASO: lo que ya está y lo que toca (sin rehacer trabajo)

`docs/aso-12-apps.md` ya contiene títulos/descripciones ES+EN para las 12 apps y
`_play-listings.json` las fichas reales. El modelo de ReachFront añade tres cosas que ya
están en el PLAN ÚNICO:

1. **Unificar nombre web ↔ Play** (tarea 1.6, pendiente): p. ej. la web y el sitio llaman
   «Chaos Sigil Maker» / «Magick Chaos Sigil Generator» / «Chaos Arcane Sigil Forge» a la
   misma app; en `_play-listings.json` el draft dice «Chaos Sigil Maker & Generator» y
   `data/play-catalog.json` dice «Chaos Magick Sigil Generator». **Verificar el título vivo
   en Play y alinear web, ficha y CTA.** Lo mismo con Norse Rune Oracle vs el draft «VÖLVA —
   Viking Rune Oracle».
2. **Reseñas**: 11 apps con 0 reseñas (solo Sigil Maker tiene 24). No es ASO cosmético:
   Play ordena con instalaciones + valoraciones. `pages/leave-a-review.html` y
   `email-sequences/review-request.md` ya están escritos; falta enviarlos a compradores
   (tareas 1.5 / C4).
3. **No reescribir H1/título de lo que ya rankea** sin datos (tarea 1.6b ya lo difiere):
   el generador de sigilos es la página con más clics; se toca con test, no a ojo.

Lo que no hay que inventar: no tenemos API de rankings de Play. El rank se comprueba a mano
en la Play Store (3 keywords por app, mercado US/ES) y se apunta; si algún día duele el
tiempo, se automatiza entonces.

## 7. Competidores observados (semilla para el watch)

Salen de los propios hilos del barrido de hoy; **no** es una auditoría de sus fichas:

- **Tarot**: Labyrinthos, Golden Thread Tarot, Galaxy Tarot, Tarot Simple, Astra, Kismet,
  The Fool’s Dog, Veil, 64tarot (X).
- **Goetia/grimorio**: Goetic Companion (gratis, Android, referencia + trabajos guiados),
  The Emerald App («workspace for every magick practitioner»).
- **Sigilos**: Sigil Engine, Sigilscribe, Anchor: Focus and Intention, Dascent Sigils;
  quejas de usuarios sobre «Sigil Scribe» (mala implementación) y sobre el método pitagórico
  que no ofrecen.
- **I Ching**: castiching.com (el más nombrado en r/taoism), apps de la ola de 2026.
- **Astrología**: The Pattern, Co-Star, AstroClub; quejas de interpretaciones genéricas.
- **Sueño lúcido / astral**: Lucidity, Awoken, WorldWithin, Sleep as Android, Ludream,
  Astralis → Voyage (gratis).
- **Paranormal**: Ovibox, Ghost Hunting Tools, Paranormal Field Kit, Spirit Talker,
  Necrometer.
- **Runas**: sin app dominante en el hilo de r/runes (hueco).
- **ESP/Zener**: nada consolidado mencionado en r/Psychic (hueco).

Huecos que dejan ver los hilos (no son tareas de hoy, solo constancia): método pitagórico
en sigilos, sinastría en astrología, app de runas con buena recepción en comunidad.

## 8. Medición y puertas

- **Qué se mide**: respuestas publicadas/semana; respuestas o votos recibidos; sesiones
  referidas desde reddit.com y x.com en GA4; delta de instalaciones en Play Console (dueño);
  reseñas nuevas por app.
- **Línea base (24-dic-2026)**: 0 respuestas de este programa; instalaciones y reseñas por
  app en `data/play-catalog.json` (todas las cifras de la tabla de arriba).
- **Puertas**: publicar es acción del dueño (no hay autoposteo); la sesión de BrowserOS neo
  tiene que estar viva para los barridos (si dice `browser session not connected`, se avisa;
  no se cambia de navegador en silencio); las reglas de cada subreddit se miran antes de
  postear.
- **Fuera de alcance**: cuentas nuevas, IA que publique, borrar comentarios ajenos, prometer
  resultados o instalar puertas traseras de afiliación.

## 9. Siguiente paso concreto

Publicar hoy los 3 hilos más directos (TarotCards, runes, Psychic) con los borradores de
`docs/reach-leads-2026-12-25.md`, editados a mano y con la divulgación puesta; apuntar la
fecha en la tabla; el lunes repetir el barrido de la sección 5.
