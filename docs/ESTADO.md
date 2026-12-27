# ESTADO — Cha0smagick Labs

**Corte:** 27-dic-2026 · **Detalle histórico:** `docs/archive/` · **Datos:** `data/cha0smagick.db`

## 1. En diez líneas

- 12 apps Android offline de pago único (3,99–9,99 US$), 9 libros PDF, 2 bundles y
  cursos en Hotmart (Sigilo 67 US$, Goetia 97 US$, Magia del Caos EN/ES 147 US$ / 97
  fundador). Sin suscripciones, sin anuncios, sin cuentas.
- Google Play, jun–nov 2026: **181 cargos, 687,84 US$ netos, 14 reembolsos (7,7%)**;
  ~30 cargos/mes y ~115 US$/mes. 4 apps = 76% del neto (Sigil Maker, NOCTEM, Goetia,
  Tarot).
- Diciembre 1–23: **31 cargos brutos / 28 netos** (nov: 31/28). La semana 16–19
  (promos de 2/5 US$) hizo pico: 11 cargos en 4 días vs 1,05/día el resto; el mes
  sigue en ~31 y bajó el ticket. **Pico, no ritmo.**
- Tráfico: GSC 28d 23.524 impresiones / 322 clics / CTR 1,37% / pos. 24,5; GA4 384
  sesiones, 14 clics de compra, 12 clics a Play.
- Audiencia propia: Telegram 2.752; YouTube 4,49k subs / 597 vídeos; Instagram 169;
  X 1 seguidor; TikTok no existe; email 15 activos en MailerLite.
- El cuello de botella es **alcance cualificado + CTR + prueba social + ruta de clic**,
  no el precio ni el contenido.
- **Precios congelados** por decisión del dueño (26-dic): no se aplican subidas del
  estudio `PRECIOS.md` ni nuevas promos.
- Plan de 28 días **aprobado** (26-dic): vídeo corto con Google Flow, Telegram +
  YouTube Shorts + Instagram Reels, $0 de medios → `PLAN-VIDEO.md`.
- Higgsfield: cuenta conectada (`@cha0smagick`) pero **0 créditos** y plan gratis; no se
  usa. Google Flow ya está incluido en Google AI Plus (50 cr/día + 200/mes).
- La documentación quedó consolidada el 26-dic; el detalle anterior vive en
  `docs/archive/` y en `git log`.

## 2. Activos y estado

| Activo | Estado | Fuente de verdad |
|---|---|---|
| 12 apps Play | Publicadas; 0 problemas de límites en fichas EN/ES; ratings 0–24 | `data/play-catalog.json` |
| Libros y bundles | 9 títulos EN, biblioteca ES 10, 2 bundles a 19,99 | `data/catalog-extra.json` / `products` |
| Cursos Hotmart | Sigilo 9134929; Goetia 9079189; Magia del Caos EN 9422031 / ES 9422942; todos activos | `CURSOS.md` |
| Web | 76 herramientas con enlace a Play (73 directas); ~1.000 URLs; sitemap activo | `data/`, `APPS.md`, `CRECIMIENTO.md` |
| Base de datos | `data/cha0smagick.db`: ventas, GSC, GA4, keywords, reseñas, reach, precios | `OPERACION.md` |
| Analítica | GSC operativo (OAuth 26-dic, snapshot ingerido); GA4 MP/webhook operativos; Play Console se revisa a mano en BrowserOS | `OPERACION.md` |
| Reputación | 41 reseñas escritas en Play; 56 valoraciones; 9 de 12 apps con alguna | `data/play-reviews-2026-12-24.json` |
| Canal YouTube | “Magia Caotica: Magia del Caos” (español), 4,49k subs / 597 vídeos; últimos 65–431 views; Shorts 14–248 | Público; Studio no accesible desde esta cuenta |
| Redes | IG 169 seguidores / 25 posts; X @Cha0smagickLABS 97 posts / 1 seguidor; TikTok sin cuenta | Público |
| Vídeo IA | Google AI Plus (Flow); 10 skills `motion-skills`; S1–S4 publicadas: 12 shorts BTL (una por app) en YT Shorts, IG Reels y Telegram (26–27-dic) | `PLAN-VIDEO.md` · `video-shorts-cha0smagick\status.md` |

## 3. Decisiones vigentes

1. **Precios actuales congelados.** No ejecutar las subidas de `PRECIOS.md`; no bajar
   precios; no repetir promos de 2/5 US$; los códigos promocionales solo para
   reseñas/creadores.
2. **Pago único, offline, sin cuentas, sin anuncios, sin suscripciones.** No cambiar la
   app a gratuita en Play (es irreversible).
3. **Vídeo:** regla 70% pantalla real + ≤2 planos de IA; la IA nunca muestra interfaz,
   producto, manos, testimonios ni evidencia paranormal.
4. **Herramientas:** Google Flow (incluido) manda. Higgsfield no se paga mientras no
   haya un formato validado; no comprar créditos.
5. **Canales del plan de vídeo:** Telegram + YouTube Shorts + Instagram Reels. TikTok y
   X no se abren para vídeo hasta validar un formato; X no es canal de venta hoy.
6. **Nada de testimonios falsos, promesas de resultados mágicos, engagement comprado,
   listas compradas ni urgencia falsa.**
7. **Proveedor de pago:** Hotmart para libros/cursos; Google Play para apps.
8. **La documentación activa son los 8 docs de `docs/README.md`.** Lo demás va a
   `docs/archive/` o a la DB.
9. **Vídeo y artículos: deep dive + venta BTL (26-dic-2026).** Todo vídeo lleva
   contenido deep dive y vende a través de historias con las que el target se
   identifique, conectadas con sus sueños y esperanzas (conseguir dinero es clave para
   muchos). Nunca venta directa ni CTA duro. Detalle en `PLAN-VIDEO.md` §3.7.
10. **Instagram vertical (26-dic-2026):** al subir un 9:16, en “Recortar” elegir **Original/9:16** antes de Siguiente; nunca aceptar el 1:1 por defecto. Verificar que el reel publicado sea vertical. Si sale cuadrado, borrar y resubir. Regla global en `AGENTS.md`.
11. **Precios (27-dic-2026):** PSI GYM vuelve a 3,99 (promo retirada); **Lucid Dream se queda en su precio actual 6,99** por decisión del dueño; precios congelados, nunca pasar una app a gratuita.
12. **Builds de apps (27-dic-2026, actualizado):** el dueño autorizó tocar las 7 apps restantes solo para añadir (sin quitar features); se añadió el prompt In-App Review y se subieron AAB firmados a producción: Goetia 41, Tarot 27, NOCTEM 32, PSI GYM 13, Lucid Dream 12, Eerie Roads 10, Moon 14. Revisión de Play pendiente.

## 4. Acciones abiertas

### 4.1 Dueño / consolas externas

| # | Acción | Dónde | Hecho cuando | Prioridad |
|---|---|---|---|---|
| O1 | Reordenar los módulos del curso de Sigilo (hoy 1,2,3,5,4,6) | Hotmart (ticket) | Orden 1→6 visible; el ticket está redactado en `docs/archive/PENDIENTE.md` | Alta |
| O2 | ~~Reautorizar GSC~~ **Hecho 26-dic** (cuenta alekos20; snapshot `seo-snapshot-2026-12-26.json` ingerido) · ~~webhook Hotmart→GA4/MailerLite~~ **Hecho 26-dic**: Worker `hotmart-ipn` con hottok, GA4 MP y MailerLite grupo Customers; webhook legacy 405 desactivado. Falta el primer evento real de compra para confirmar en producción | Google / Hotmart / Cloudflare | Compra real en GA4 + grupo Customers | Hecho (verificar 1ª compra) |
| O3 | ~~Activar secuencias de email y arreglar DNS~~ **NO HACER hasta tener dominio de email propio** (decisi?n due?o 26-dic) | MailerLite / DNS | Retomar solo cuando exista buz?n propio | Parqueada |
| O4 | ~~Legal del sitio: quitar “draft”, versión ES y datos fiscales~~ **Hecho 26-dic-2026** (términos, privacidad, cookies, descargo y reembolso EN/ES; ver `CURSOS.md`) | Sitio | Páginas publicadas sin draft; solo faltan datos fiscales completos si el dueño quiere añadirlos | Hecho |
| O5 | Reseñas y prueba social de Goetia (0 reseñas, precio 97 US$): conseguir 10 reseñas y testear precio | Hotmart / clientes | ≥10 reseñas reales; decisión de precio documentada | Media |
| O6 | Play Console: capturas/feature graphics y prompt nativo de reseña (A2); revisar avisos de políticas si reaparecen | Play Console | Capturas revisadas; prompt enviado | Media |
| O7 | Verificar los IDs fuera de catálogo: `archeokit`, `oracos` (en `data/play-reviews-2026-12-24.json`) y `ufotoolkit` (en `apps/*` y `es/apps/*`) | Repo / Play Console | `node scripts/verify_play_catalog.mjs` en verde | Media |
| O8 | Confirmar si “muchas visitas sin interacción” es de un panel concreto (TikTok/YouTube Studio/otro) | Cuenta que sea | Dato compartido y medido | Baja |

### 4.2 Agente / repo (cuando el dueño apruebe o lo pida)

| # | Acción | Criterio de aceptación | Prioridad |
|---|---|---|---|
| A1 | ~~Crear los 5 redirects `/go/<app>-app` con UTM/`referrer`~~ **Hecho 26-dic** | `go/sigil-app/`, `go/goetia-app/`, `go/tarot-app/`, `go/noctem-app/`, `go/psi-app/`; probar en vivo tras deploy | Hecho |
| A2 | Capturar 6 pantallas reales y verificar que cada función del guion existe en el build | 6 grabaciones; checklist de funciones firmada | Alta |
| A3 | Producir los primeros 2 conceptos (Sigil + Goetia) con 2 b-roll de Flow | 2 clips publicables; 0 créditos extra gastados | Alta |
| A4 | Pedir/añadir prompt de reseña en la app y pedir reseña a compradores (día 3, no al comprar) | 41 → 50 reseñas escritas; ≥10 apps con reseña | Media |
| A5 | ~~Rutina semanal de DB~~ **Automatizada 27-dic**: `scripts/db/weekly_routine.ps1` + tarea Windows `Cha0smagick Weekly DB Ingest` (lunes 09:00; primera ejecución correcta, `ingested_runs` 11 filas). Quedan 4 ejecuciones para confirmar | 4 semanas registradas; incidencias anotadas | Media (automatizada) |
| A6 | Pipeline de apps nuevas: validar Geomancia y abrir plan `.opencode/plans/geomancia.md` | Keywords/GSC validados; plan aprobado | Baja |
| A7 | Mantener el índice: cada doc nuevo debe sustituir o actualizar uno de los 8 activos | Sin duplicados en `docs/` | Continua |

### 4.3 Verificación de pendientes (27-dic-2026)

- **Ya hecho (no estaba reflejado):** respuestas a las 41 reseñas de Play (23-dic; verificado en Play Console: Sigil Maker 15/15 y Rider-Waite 9/9 con «Editar respuesta»); capturas y feature graphic en Play Console (Sigil Maker 6/8 capturas + feature; Tarot 8/8 + feature, dic-19/22); prompt de reseña: Play In-App Review en `astralchart`, `Ichingoracle`, `Norse_rune_oracle11` y `ArcheoKit` + prompt propio en `Magickal Seals Generator` (abre ficha) y `DReammachine`; PSI GYM de vuelta a 3,99 (promo retirada); captura de email activa (MailerLite 19 activos: 15 EN + 4 ES).
- **Sigue faltando (27-dic, tras subir los 7 prompts):** F6: 3 apps sin reseña y ≥10 reseñas nuevas (gate) y verificación tras la revisión de Play; H2: bloque Order Bump insertado y persistido en EN/ES el 27-dic; la tarjeta no se ve en el checkout anónimo y falta confirmarla en una compra/paso de pago real; H3: 0 reseñas Hotmart (0 ventas de curso); H4: 20 afiliados/creadores sin contactar (envío manual del dueño); H5: 11/12 piezas en cola automática; F4: primera compra real; mediciones de shorts y CTR a 7/14/28 días; Geomante en Android Studio (dueño); email de dominio propio parkeado.

## 5. Riesgos activos

- **Reembolsos altos en el escalón caro** (NOCTEM 4/12, Astral 3/8, Tarot 2/13): precio
  alto + expectativa mal fijada. No subir precios; aclarar fichas.
- **Prueba social insuficiente:** apps con 0–2 valoraciones no convierten. Reseña antes
  que más tráfico.
- **Atribución:** GSC y webhook GA4/MailerLite operativos; todos los CTAs de venta (Play y Hotmart) llevan UTM y los `/go` propagan referrer. Play Console sigue siendo manual.
- **Documentación vs realidad:** `PROJECT-BIBLE.md` (ago-2026) quedó desfasado y se
  archivó; la fuente operativa es este doc + `PLAN-UNICO.md` + DB.
- **Verificación de catálogo:** falla por 3 IDs no catalogados; no introduce esos IDs
  en páginas nuevas.

## 6. Progreso al 27-dic-2026

**Método:** avance de cada línea = media simple de sus tareas atómicas; global = media
ponderada (F 25%, C 30%, A 25%, H 10%, D 10%). Una tarea cuenta por evidencia en repo,
DB o plataforma; los bloqueos del dueño cuentan 0. **No es avance de ingresos:** la meta
de 5.000 US$/mes va al **2,5%** (124 US$/mes) y el gate G1 (450 US$/mes) al **27,6%**.

| Línea (peso) | Avance | Tareas atómicas (avance) |
|---|---:|---|
| **F — Fugas y cimientos** (25%) | **93,3 %** | F1 cursos en páginas top 100 · F2 captura email 100 (MailerLite: 19 activos, era 15) · F3 post-compra/reseña: **NO HACER hasta dominio de email propio** (excluida) · F4 webhook 100 (Worker `hotmart-ipn`; test Hotmart 200; sin compra real aún: grupo Customers=0) · F5 GSC 100 (snapshots 26 y 27-dic) · F6 ASO pack/prompt 90 (respuestas a 41 reseñas Play hechas 23-dic; capturas y feature graphic verificados en Play Console; prompt en las 12 apps: Play In-App Review en Astral Lab, I Ching, Völva, ArcheoKit + propio en Sigil Maker y Dream Machine + 7 nuevos In-App Review subidos a producción 27-dic —Goetia 41, Tarot 27, NOCTEM 32, PSI GYM 13, Lucid Dream 12, Eerie Roads 10, Moon 14, firmados con la upload key existente—; faltan reseñas reales: 3 apps sin reseña y ≥10 nuevas —gate) · F7 rescate CTR 100 (21/21 páginas ≥90 imp y 0 clics con título/meta revisados; 6 últimas el 27-dic: paranormal-investigation, fehu-rune, 78-tarot-cards, iching-changing-lines, astral-projection, death-card-tarot; medición 14/28 días como gate) · F8 Reach/Telegram 90 (12 shorts BTL en YouTube Shorts del canal Magia Caotica, Instagram Reels y Telegram ES/EN con UTM; 12 redirects `/go`; serie de apoyo del curso en cola Telegram 2/semana, 1/12 publicada 27-dic; Reddit 27-dic: 2 respuestas retiradas por filtro de Reddit, cuenta marcada, pausar) · F9 Hotmart afiliados/bump/reseñas 60 · UTM/redirects 100 |
| **C — Curso Magia del Caos** (30%) | **100%** | C1 apertura 100 · C2 currículo 100 · C3 contenido ES/EN 100 · C4 quizzes/examen 100 · C5 workbook/figuras 100 · C6 landings 100 · C7 producto Hotmart 100 · C8 emails: **NO HACER hasta dominio de email propio** (excluida por decisión del dueño) · C9 lanzamiento 100 (publicado Telegram/X/Reddit; resultados se siguen en H4/F9) · C10 legal 100 · C11 QA 100 |
| **A — Apps y distribución** (25%) | **66,5 %** | A1 auditoría listings 100 · A2 captura/prompt reseña 90 (capturas reales usadas en shorts; prompt en las 12 apps: Play In-App Review en Astral Lab, I Ching, Völva, ArcheoKit + propio en Sigil Maker y Dream Machine + 7 nuevos In-App Review subidos a producción 27-dic; faltan reseñas reales y verificación tras la revisión de Play) · A3 pipeline 8 apps 60 (Geomante: nombre decidido con 7 agentes, app Android debug verificada en emulador (5 tests, 65.536 tiradas), web `/tools/geomancia.html` + tarjeta en `/tools/` + sitemap en vivo, textos de ficha ES/EN listos; faltan icono, capturas, AAB y publicación; plan `.opencode/plans/geomancia.md`, diseño en `docs/NAMING.md`) · A4 estudio de precios/decisión 100 · A5 tools→Play 85 · A6 creadores 30 · A7 ads con CAC 0 · A8 CRO/ASO operativo 10 · A9 plan de vídeo 90 (12 shorts BTL publicados, una por app; falta medición/decisión) · A10 retirar promos en Play Console 100 (PSI GYM de vuelta a 3,99; Lucid Dream se queda en su precio actual 6,99 por decisión del dueño 27-dic) |
| **H — Motor Hotmart** (10%) | **59%** | H1 escalera 100 · H2 order bump 95 (27-dic: bloque Order Bump insertado y guardado en Checkout Builder EN página 2031203 → Codex Chaoticus US$ 4,99 y ES página 2031209 → Biblioteca ES US$ 19,99; persiste al recargar; el checkout público anónimo aún no muestra la tarjeta: falta confirmar en compra/paso de pago) · H3 reseñas Hotmart 0 (0 ventas de curso; solo reseñas reales, prohibido simular) · H4 afiliados 60 (programa activo 60/60/50 %, kit + 20 objetivos; 0 contactados: envío manual del dueño) · H5 contenido de apoyo 40 (12 piezas escritas; 12 posts ES en `data/telegram-support-posts-2026-12.json`; cola automática `scripts/telegram-support-queue.py` + tarea Windows diaria 11:00, 2/semana; 1/12 publicada en @magiacaotica 27-dic, id 1439) |
| **D — Datos y medición** (10%) | **100%** | DB e ingesta base 100 · datos de docs/precios/canal 100 · rutina semanal 100 (automatizada: `scripts/db/weekly_routine.ps1` + tarea Windows `Cha0smagick Weekly DB Ingest` lunes 09:00; ejecución verificada 27-dic con `ingested_runs` 11 filas) · eventos/webhook 100 (Worker `hotmart-ipn`: GA4 MP 204 y alta de comprador en MailerLite verificados) · GSC fresco 100 · atribución UTM 100 (0 enlaces Play sin UTM y 0 enlaces Hotmart sin UTM; redirects `/go` propagan UTM) · documentación consolidada 100 |
| **GLOBAL ponderado** | **85,9 %** | 0,25×93,3 + 0,30×100 + 0,25×66,5 + 0,10×59 + 0,10×100 = **85,9 %** |

**Lectura:** curso de Magia del Caos al **100%**; 12 shorts BTL en YouTube Shorts (Magia Caotica; copias del canal equivocado borradas por el dueño el 27-dic), Instagram Reels y Telegram; webhook Hotmart operativo (sin compra real aún); GSC y UTM al día. F7 completa: 21/21 páginas con 0 clics revisadas (medir 14/28 días). D al 100%: rutina semanal automatizada (tarea Windows + `ingested_runs`). H5 en marcha: serie de 12 piezas de apoyo con cola automática en @magiacaotica (2/semana; 1 publicada el 27-dic). Geomante: nombre, app debug, web online y ficha lista. El 27-dic se añadieron los 7 prompts In-App Review que faltaban y se subieron a producción (Play en revisión): F 91→93,3 y A 64→66,5. También se insertó y guardó el Order Bump en los checkouts EN/ES (H2 90→95; tarjeta visible pendiente de compra real). Faltan para F/H: reseñas reales (3 apps sin reseña; ≥10 nuevas), verificación del bumper en compra de prueba, reseñas Hotmart reales (0 ventas de curso), contactar 20 afiliados y mediciones 7/14/28 días. El 85,9% de ejecución no es el 2,5% de la meta de ingresos.

### 6.1 Gates de resultado (no son trabajo ejecutable; se miden con fecha)

- **F6:** ≥10 reseñas nuevas en 30 días y ≥10 apps con reseña; los 7 prompts In-App Review ya están subidos a producción (27-dic, revisión de Play pendiente).
- **F7:** CTR 28d ≥2,5 % y ≤14 páginas con ≥90 impresiones y 0 clics en el próximo snapshot GSC (medir 14/28 días).
- **F8/A9:** medición de los 12 shorts a 7/14/28 días y decisión de continuar/ajustar el formato.
- **F9/H1-H5:** H2 bloque Order Bump insertado y persistido (27-dic); falta ver su tarjeta en la próxima compra/paso de pago real; H3 ≥10 reseñas reales de Hotmart (0 ventas de curso); H4 20 afiliados/creadores contactados y 5 con ≥1 venta/mes; H5 11 piezas restantes de la cola (2/semana automáticas).
- **F4/O2:** primera compra real que dispare GA4 + MailerLite Customers.
- **A3:** Geomante (icono, capturas, AAB, Play, web de app y redirect) — en manos del dueño en Android Studio.
- **No simulable:** reseñas reales, ventas, afiliados y periodos de medición no se pueden acortar sin falsificar datos (prohibido).

## 7. Dónde seguir

- Plan y gates: [`PLAN-UNICO.md`](PLAN-UNICO.md)
- Campaña en curso: [`PLAN-VIDEO.md`](PLAN-VIDEO.md)
- Precios y márgenes: [`PRECIOS.md`](PRECIOS.md)
- Apps y ASO: [`APPS.md`](APPS.md) · [`aso-12-apps.md`](aso-12-apps.md)
- Crecimiento y SEO: [`CRECIMIENTO.md`](CRECIMIENTO.md)
- Cursos: [`CURSOS.md`](CURSOS.md)
- Datos y runbooks: [`OPERACION.md`](OPERACION.md)
