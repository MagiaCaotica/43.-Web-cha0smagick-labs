# CRECIMIENTO — audiencia, SEO y distribución

**Corte:** 26-dic-2026 · **Datos:** `data/cha0smagick.db` (mapa en [`OPERACION.md`](OPERACION.md))
**Campaña en curso:** [`PLAN-VIDEO.md`](PLAN-VIDEO.md) · **Estado:** [`ESTADO.md`](ESTADO.md)
**Histórico y playbooks completos:** `docs/archive/` (audiencia, keywords, GSC, Reach,
Facebook, Telegram, creadores, afiliados).

## 1. Resumen y decisión

**Estado real:** 12 apps Android offline de pago único (3,99–9,99 US$), 9 libros PDF,
2 bundles, 76 herramientas web y cursos Hotmart. Tráfico: GSC 28d 23.524 impresiones,
322 clics, CTR 1,37%, posición 24,5. GA4: 384 sesiones, 14 clics de compra, 12 clics a
Play. Audiencia: Telegram 2.752; YouTube 4,49k subs / 597 vídeos; Instagram 169; X 1
seguidor; email 15 activos; TikTok no existe. Ingresos: ~30 cargos/mes (~115 US$/mes
netos a 3,80 US$/cargo).

**Decisión:** el cuello de botella no es el precio ni falta de contenido; es **alcance
cualificado + captura (CTR) + ruta de clic + prueba social**. Orden de trabajo:

1. Capturar la demanda que ya existe (CTR, Quick answers, redirects con UTM).
2. Activar Telegram (2.752): único activo que no depende de algoritmo.
3. Reach manual en Reddit (modelo ReachFront, coste 0).
4. Vídeo de 28 días ya aprobado → `PLAN-VIDEO.md`.
5. Creadores y afiliados cuando el embudo esté medido.

**Techo honesto:** 40–60 ventas/mes a 60–90 días con la audiencia actual. 100 ventas/mes
exigen 2.500–5.000 sesiones/mes o 200k–1M views/mes. La audiencia propia (7.242 entre
Telegram y YouTube) da ~145 ventas **una vez** al 2%, no al mes.

## 2. Audiencia y segmentos

| Orden | Segmento | Quién / dónde | Promesa | Prueba | CTA |
|---|---|---|---|---|---|
| 1 | **Goetia** (ancla) | 20–40, inglés; `r/DemonolatryPractices`, `r/goetia`, `r/occult`, BALG, YouTube | «El sello, el comando y la hora, en un sitio» | 72 entidades, registro, hora planetaria | App 3,99 → pack |
| 2 | **Sigilos** (volumen) | 18–34, móvil; `r/chaosmagick`, `r/sigils`, Pinterest, TikTok | «Una frase, un sigilo, sesenta segundos» | Generador real + 5,0★ (24) | Gratis → app 3,99 |
| 3 | **Tarot** | 25–45, mayoría femenina (inferido); `r/tarot`, TikTok, IG | «La tirada se lee en tu teléfono, no en su nube» | IA local, 7 idiomas, sin cuenta | App 9,99 |
| 4 | **Paranormal** (AOV) | 30–55, US/UK; YouTube, `r/GhostHunting` | «Instrumentos que registran, no un juguete» | SLS, EVP, EMF, log | NOCTEM 9,99 |

- **Geografía:** inglés primero (EE. UU. 307 clics/90d, R. U. 59, Canadá, Australia);
  español segundo, con la comunidad existente y México (compra real en Hotmart). 74%
  móvil.
- **Copy:** regla 50/50: cada objeción defensiva con una promesa positiva; vender el
  momento (calendario lunar, post-rito, regalo, progreso), no el estado de ánimo. No
  segmentar por crisis ni usar urgencia.
- **Medición:** UTM `segment=sigils|goetia|tarot|paranormal`; GA4 `purchase_click` por
  puerta; Play Console por app; Hotmart por producto/moneda.
- **Dato a descontar:** Singapur fue 37,3% de sesiones 90d (1 página, 7 s, 0 compras);
  excluirlo del denominador (`scripts/cro-weekly.py` ya imprime ambas cifras).

## 3. Demanda y SEO

### 3.1 Qué dicen GSC y keywords

- **Crecimiento estructural, captura rota:** 90d vs 90d anteriores: clics ×3,3 e
  impresiones ×5,6. Último mes: +31,4% impresiones, −2,4% clics. La semana 16–22 dic
  rompe la tendencia: 106 clics / 6.179 impr / CTR 1,72% / pos 14,5.
- **Astrología infla impresiones y hunde CTR:** 25,1% de impresiones y 3,7% de clics.
  `tools/astrology-sign-calculator`: 4.607 impr, 8 clics, CTR 0,17%, pos 37,3 (7d:
  pos 15,0 con 709 impr y 1 clic). Es la mayor oportunidad inmediata y la principal
  causa del CTR bajo.
- **Clusters (28d):** sigilo CTR 5,67%; servitor 12,5%; goetia 1,27% (mejor volumen +
  posición); astrología 0,31%; luna 0%; paranormal 0,44%.
- **Caída de “chaos magick”:** coincide con el cambio de `<title>` del 19-nov;
  restaurado el 23-dic. Medir 14 días antes de tocarlo otra vez.
- **Keywords (Keyword Planner, 26-nov):** 1.581 (1.579 únicas), 2,38M búsquedas/mes
  declaradas, 92% en el suelo de 50/mes. `goetia`: 50.000/mes, CPC 11,15 US$ (el más
  caro). Astral + astrología = 68,2% del valor publicitario; 212 páginas de caos +
  sigilos = 2,2%. 1.242 keywords con volumen ≥50 no tienen consulta equivalente en las
  1.000 filas visibles de GSC (parte es sesgo de muestreo; no perseguirlas a ciegas).
- **Intención app que GSC no captura:** `moon phase app` 5k, `lucid dreaming app` 5k,
  `birth chart app` 500, `best moon phase app` 500. Acción: reescribir title/description/
  FAQ de fichas existentes, no crear URLs nuevas.
- **No perseguir:** `goetia` a secas / `demon summoning` (ruido de anime), `servitor`
  (mayoría Warhammer 40k), `rune app` (videojuego), astrología genérica de marca.

### 3.2 Palancas actuales

- **Rescate de CTR:** 26 páginas con ≥90 impresiones y 0 clics; 26/26 ya tienen bloque
  “Quick answer”. Objetivo: bajar a ≤14 y CTR 28d ≥2,5% (lectura 8-ene y 22-ene-2027).
- **12 consultas a tiro** (pos 4–20, ≥10 impr): 264 impresiones y 2 clics. Prioridad:
  `goetic magic`, `chiron calculator`, `liber null`, `binding sigil`, `best sweep rate
  for spirit box`, `evp recorder`, `death tarot card reversed`, `72 demons of solomon
  ranking`, `ascendant sign calculator`, `21 celtic spread`.
- **Herramientas → app:** 76/76 herramientas con enlace a Play; 73 directas, 59 con UTM
  (`web`/`tool`); `app_store_click` vía `js/analytics-bridge.js`.
- **Páginas a tiro con 0 clics y buena posición:** `how-long-sigil-takes-to-work`
  (102 impr, pos 6,1), `goetia-cabinet-classification` (92, 6,5), `rune-casting-methods`
  (94, 7,5), `lucid-dreaming-alarm-guide` (91, 8,9), `evp-vs-spirit-box` (87, 8,7),
  `birth-chart-app-accuracy` (79, 10,0).
- **Consolidación:** `astrology-apps-compared` recuperada (noindex retirado, canonical
  propio); recuentos unificados (12 apps, 76 herramientas, 9 libros PDF, 2 bundles).

### 3.3 GEO / AEO

- **Citas en AI Overview: 0/11** consultas no-marca (muestra 23-dic). La marca sí es #1
  con sitelinks.
- **Base técnica:** `llms.txt` (142 KB, 1.064 enlaces) y `llms-full.txt` en sitemap y
  enlazados desde 11+ páginas; 91,4% de páginas con JSON-LD; robots permite GPTBot,
  OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended; Bing Webmaster verificado +
  IndexNow.
- **Falta:** bloques citables (respuesta 40–70 palabras + tabla de 3–5 alternativas + fecha)
  en las 5 páginas que ya están en página 1; hechos el 23-dic, medir citas.
- **Tráfico no-Google:** Bing + DDG + Ecosia ≈ 69 sesiones/28d frente a 6 de AI
  Assistant (chatgpt.com 9). La familia Bing pesa más que la IA.
- **ES:** 50 URLs en sitemap → 147 impresiones y 2 clics/28d. No traducir nada nuevo
  hasta arreglar intención/CTR de las que ya tienen impresiones.

### 3.4 Consultas útiles (`data/cha0smagick.db`)

```sql
-- Páginas con impresiones y 0 clics del último corte
SELECT path, impressions, position FROM gsc_page_snapshots
WHERE snapshot_date = (SELECT MAX(snapshot_date) FROM gsc_page_snapshots)
  AND clicks = 0 AND impressions >= 90 ORDER BY impressions DESC;

-- Consultas a tiro (pos 4-20, >=10 impresiones)
SELECT query, impressions, clicks, position FROM gsc_query_snapshots
WHERE snapshot_date = (SELECT MAX(snapshot_date) FROM gsc_query_snapshots)
  AND position BETWEEN 4 AND 20 AND impressions >= 10 ORDER BY impressions DESC;

-- Keywords de mayor volumen sin cobertura
SELECT keyword, volume_month, cluster, page, verdict FROM keywords
WHERE coverage != 'cubierta' ORDER BY volume_month DESC LIMIT 20;
```

## 4. Distribución y playbooks

### 4.1 Reach Engine (Reddit + X) — modelo ReachFront, coste 0

- **Qué es:** buscar hilos donde ya preguntan por lo que tenemos, responder como maker
  con divulgación y medir. Sin suscripción de 19 US$/mes; con BrowserOS neo.
- **Banco de ~30 consultas** (en `docs/archive/reach-cha0smagick-2026-12-25.md` §3):
  `tarot app`, `goetia where to start`, `sigil generator`, `rune reading app`,
  `i ching app`, `natal chart app`, `lucid dreaming app`, `moon phase app`,
  `ghost hunting app`, `zener cards`…
- **Criterios de encaje:** pide recomendación/compara; nuestra app responde de verdad;
  ≤180 días (preferible ≤30); el sub permite nombrar la app. Se descarta si pide gratis
  y la nuestra es de pago, si no hace lo que piden o si es lanzamiento de otro dev.
- **Reglas:** responder primero a la pregunta; enlace al final y solo si aporta; **“Full
  disclosure: I built it”**; una respuesta por hilo editada a mano; idioma del hilo;
  nada de autoposteo, cuentas falsas ni DM masivo.
- **Rutina:** lunes barrido (10 consultas Reddit + 3 X, 20–30 min) y 3–5 respuestas;
  viernes rank de 3 keywords por app y revisión de rivales; semanal `cro-weekly.py` +
  referidos reddit.com/x.com en GA4.
- **Estado 25-dic:** 4 respuestas publicadas y verificadas (r/GhostHunting sin link,
  r/AstralProjection, r/LucidDreaming, r/chaosmagick); 8 candidatos; 9 descartados.
  **27-dic:** barrido repetido (11 consultas); 2 respuestas con enlace retiradas por el
  filtro de Reddit («Removed by Reddit»), incluso un reintento sin enlace; cuenta marcada.
  **Pausar Reddit 7–14 días**; detalle en `reach-leads-2026-12-27.md`.
  **Subs con prohibición explícita (no publicar):** r/TarotCards, r/TarotReading,
  r/goetia, r/astrologymemes, r/runes, r/IChingDivination, r/Divination, r/occult,
  r/Psychic, r/Witch, r/BabyWitch, r/realwitchcraft, r/paranormal, r/Androidapps.
  **Permitido con divulgación:** r/GhostHunting, r/AstralProjection, r/LucidDreaming,
  r/chaosmagick.
- **Huecos detectados:** generador pitagórico de sigilos, sinastría, app de runas con
  buena recepción.

### 4.2 X — @Cha0smagickLABS

- **Estado:** 97 posts, 28 following, **1 seguidor**. Perfil optimizado (bio, banner,
  web), tweet índice fijado; 17 piezas publicadas el 25-dic y 15 follows.
- **Reglas:** 80/20 (4 piezas útiles/pregunta por cada 1 de producto); 4–6 respuestas
  útiles/día; 10–15 follows/día (máx ~20 el primer mes); 8–12 likes/día; ≤8–10
  piezas/día; nada de follow/unfollow, DMs masivos ni texto repetido. Si X pide
  verificación humana, parar y avisar al dueño.
- **Cuentas objetivo (semilla):** `@plusjealousy`, `@cardcals`, `@spardadelrey`,
  `@L_C_Winters`, `@rose_ward78`, `@tftTarot4today`, `@itspsneha`, `@mp3girl000`,
  `@day_dreamzs`, `@mak_star_`, `@fromthemystics`, `@grogjockey`, `@theladyface`,
  `@Kaleidospode`, `@JackyBalderdash`, `@heyokasamsara`, `@marketthing`,
  `@quartofknee`, `@Higgypop`, `@HauntedArchYT`, `@MichaelRaduga`, `@wizardsextape`.
  Pares: labyrinthos, biddytarot, costarastrology, thepattern, wellseltrua,
  goeticcompanion.
- **Horizonte:** 100–300 seguidores reales en 30 días es objetivo de trabajo, no
  promesa. Hoy **no es canal de venta**.

### 4.3 Telegram — 2.752 (canal 1.998 + coven 717)

- **Roles separados:** canal = autoridad y calendario (3 posts/semana: herramienta, caso,
  calendario lunar); coven = práctica y prueba social (1 consigna/día + 2 hilos abiertos/
  semana, **hilo de resultados del viernes**); estudio = producto y soporte.
- **Regla 60/30/10:** 60% útil sin enlace, 30% miembros (resultados, registros con
  permiso), 10% producto (máx 1/semana en canal, 0 en grupo salvo fijado).
- **Artefacto compartible:** tarjeta 1080×1080 con el sigilo/resultado y UTM; el miembro
  comparte, no el canal.
- **Medición:** `utm_source=telegram&utm_medium=channel|group&utm_campaign=ritual|tool|case|result&utm_content=semana`.
  Objetivo 30d: 40 clics desde canal, 15 desde grupo, 1–2 ventas. Calendario listo en
  `content-calendar/telegram-2026-12.json`.
- **Directorios:** TGStat (formulario relleno; falta reCAPTCHA que marca el dueño),
  telegram.org/dir (requiere más suscriptores), telemetr.io. Reddit queda descartado
  para difundir Telegram (cuenta baneada en varios subs).

### 4.4 Facebook — grupos

- **Inventario:** 1.031 grupos en la cuenta, 141 de nicho, verificados uno a uno:
  **5 A** (venta directa), **9 B** (valor primero, oferta tras 2–3 semanas), **9 C**
  (solo valor, nunca venta).
- **Grupos A:** Chaos Magic (8.369), Sigil Magick Goods & Services (6.453), Goetia and
  Ritual Magick Experiences (20.308, libros), ANUNCIOS ESOTERICOS (1.578), MAGIA DEL
  CAOS (10.256, solo con permiso previo de admin).
- **Reglas:** una técnica completa y usable en cada post; 4 de valor por 1 de oferta;
  enlace en el primer comentario; máx 2 grupos/día y 1 post/grupo/semana; cero DM en
  frío; nunca el mismo texto; en C jamás oferta.
- **Oferta app ↔ libro:** manual (código promocional de Play Console o cupón 100% de
  Hotmart, con recibo por privado). No publicar enlace de regalo automático hasta
  comprobar que se pueden emitir códigos.
- **Huecos:** no hay grupos de runas, I Ching, sueño lúcido ni tarot puro en la cuenta.
  Mensajes ad-hoc (12) y tabla completa (23 grupos) en
  `docs/archive/facebook-grupos-playbook-2026-12.md`.

### 4.5 Creadores y afiliados (borradores, 0 contactados)

- **Creadores (A6):** 20 slots por verificar (YouTube, TikTok, IG, X, Telegram, podcast,
  blog; 500–30.000 seguidores). Kit: códigos promo de Play, ficha de una página, enlaces
  con `utm_source=creator&utm_campaign=creator_outreach_2026_12`. Meta: 20 contactados →
  ≥1 reseña externa/mes. Prohibido: reseñas incentivadas, prometer resultados, ocultar
  relación. Lista en `docs/archive/a6-creators-outreach-2026-12-25.md`.
- **Afiliados del curso:** programa activo en Hotmart (Magia del Caos EN/ES 60%, Sigilo
  60%, Goetia 50%; ver `CURSOS.md`). 97 US$ fundador / 147 US$ regular; garantía 7 días.
  20 slots por verificar; meta 20 invitados, 5 activos con ≥1 venta/mes. Kit en
  `docs/archive/afiliados-chaos-course-outreach-2026-12-25.md`.
- **Regla común:** verificar cada cuenta a mano (activa, último post <30 días, audiencia
  real, reglas del canal) antes de escribir. No comprar listas.

### 4.6 Vídeo

Plan completo en [`PLAN-VIDEO.md`](PLAN-VIDEO.md): 28 días, 3 conceptos/semana × 2
idiomas, Telegram + YouTube Shorts + Instagram Reels, Google Flow incluido en AI Plus,
$0 de medios, Higgsfield no. Antes de grabar: crear redirects `/go/<app>-app` con UTM;
verificar cada función en pantalla; la IA solo ambienta (≤2 planos), nunca interfaz,
producto, manos, testimonios ni evidencia paranormal.

## 5. Qué no hacer y límites

**No hacer**
- No bajar precios ni repetir promos: la de diciembre hizo pico (2,75 cargos/día el
  16–19 vs 1,05 el resto) pero el mes siguió en ~31 cargos brutos con ticket más bajo.
  Precios congelados.
- No publicar artículos nuevos de astrología ni de “what is chaos magick”; no cambiar
  `<title>` de páginas en top 10 sin hipótesis y ventana de 14 días.
- No traducir ES nuevo mientras 50 URLs ES den 2 clics.
- No comprar listas, seguidores, reseñas ni testimonios; no DM masivo, cuentas falsas ni
  autoposteo.
- No prometer resultados mágicos ni usar urgencia; no segmentar por duelo o crisis.
- No pagar ads (CPC de `goetia` 11,15 US$ > app 3,99 US$); no display ni afiliados de
  terceros (RPM 3–8 US$).
- No abrir TikTok, X para vídeo ni Pinterest hasta validar un formato.
- No afirmar “100% offline” sin verificar permisos.

**Límites de los datos**
- GSC oculta consultas raras: 2.614 filas explican 33 de 322 clics (10%) y 36% de
  impresiones. El análisis de páginas sí es completo.
- GSC OAuth en `invalid_grant` desde el 24-dic; instantánea vigente 23-dic. Reautorizar
  antes de la lectura de enero.
- Keyword Planner: COP, redondeado, inflado por alias; 92% en el suelo de 50/mes. Es
  dirección, no promesa.
- Conversiones (0,2–2%) y precios de curso son supuestos de nicho, no mediciones.
- Las 9–10 ventas Hotmart de 2026 no permiten concluir patrón semanal; clics y ventas se
  contradicen.
- Play Console sin API (token revocado); YouTube Studio del canal “Magia Caotica” no
  accesible desde la cuenta conectada; GA4/Play no conectados a la sesión.

## 6. Próximos experimentos con métrica

| Experimento | Métrica de decisión | Fecha |
|---|---|---|
| Redirects `/go/<app>-app` + UTM (semana 0 vídeo) | Clics a Play por pieza; 100% de piezas con enlace vivo | Día 7 (≈3-ene) |
| Rescate CTR 26 páginas 0 clics + 12 consultas a tiro | Páginas ≥90 impr con 0 clics: 26 → ≤14; CTR 28d ≥2,5% | 8-ene / 22-ene |
| Restaurar título de guía de caos + consolidar astrología | “chaos magick” pos ≤10 en 7d y ≥15 clics/28d; una sola URL en top 20 para “best astrology app” | 6-ene / 23-ene |
| GEO: bloques citables en 5 páginas + muestra de 12 consultas | ≥1–2 citas nuevas en AI Overview en 30 días | 23-ene |
| Bing / DDG / Ecosia | ≥100 sesiones/28d (base ~69) | 23-ene |
| Telegram: 3 value + 1 oferta/semana; hilo de resultados 4 semanas | 40 clics canal, 15 grupo, 1–2 ventas; 5 registros de miembros | 30 días |
| Reddit Reach: 3–5 respuestas/semana | Sesiones referidas desde reddit.com; respuestas/votos recibidos | Semanal |
| X: 4–6 respuestas/día, 10–15 follows/día, 1–2 piezas utilidad | 100–300 seguidores reales en 30d; interacción ≥5%; sesiones x.com | 25-ene |
| Facebook: 3 grupos A, primera pieza solo valor, oferta a los 7 días | Comentarios y mensajes (no impresiones); si no hay conversación, no hay oferta | 7 días |
| Creadores (20) y afiliados (20) | ≥1 reseña externa/mes; 5 afiliados activos con ≥1 venta/mes | 30 días |
| Vídeo 28 días (ver `PLAN-VIDEO.md`) | Día 14: retención 3s ≥45%, clic Play ≥1% alcance, TG ≥0,5%. Día 28: ventas ≥30–31 cargos | 23-ene |
| Reseñas Play | 41 → ≥50 escritas y ≥10 apps con reseña (pedir en día 3, no al comprar) | 23-ene |
| Email (15 activos) | Lead magnet “Protocolo de primera invocación (7 días)” → 100 suscriptores | 60 días |
| Reembolsos | ≤7,7%; si suben con la conversión, el mensaje capta al cliente equivocado | Continuo |

**KPIs de la próxima lectura SEO (23-ene-2027):** clics 28d ≥450 (base 322), CTR ≥1,9%,
consultas pos 4–20 con CTR 0% de 10/12 a ≤5, páginas ≥90 impr con 0 clics ≤14, citas AI
≥1–2, reseñas ≥50, sesiones Bing/DDG ≥100.

---

**Fuentes consolidadas:** los 22 documentos de audiencia, SEO, Reach, Facebook, Telegram,
creadores y afiliados están en `docs/archive/` (nombres originales). El plan de vídeo
está en [`PLAN-VIDEO.md`](PLAN-VIDEO.md); la base de datos en [`OPERACION.md`](OPERACION.md).
