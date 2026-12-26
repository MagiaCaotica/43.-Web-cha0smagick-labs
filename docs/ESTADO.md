# ESTADO — Cha0smagick Labs

**Corte:** 26-dic-2026 · **Detalle histórico:** `docs/archive/` · **Datos:** `data/cha0smagick.db`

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
| Vídeo IA | Google AI Plus activo (Flow); Higgsfield 0 créditos; 10 skills `motion-skills` instaladas (26-dic); 2 b-roll + 2 shorts BTL S1 publicados en YT Shorts / IG Reels / Telegram (26-dic) | `PLAN-VIDEO.md` · `video-shorts-cha0smagick\status.md` |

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
| A5 | Rutina semanal de DB: `python scripts/db/ingest.py --summary` y `python scripts/db/ingest_docs_data.py` | 4 semanas registradas; incidencias anotadas | Media |
| A6 | Pipeline de apps nuevas: validar Geomancia y abrir plan `.opencode/plans/geomancia.md` | Keywords/GSC validados; plan aprobado | Baja |
| A7 | Mantener el índice: cada doc nuevo debe sustituir o actualizar uno de los 8 activos | Sin duplicados en `docs/` | Continua |

## 5. Riesgos activos

- **Reembolsos altos en el escalón caro** (NOCTEM 4/12, Astral 3/8, Tarot 2/13): precio
  alto + expectativa mal fijada. No subir precios; aclarar fichas.
- **Prueba social insuficiente:** apps con 0–2 valoraciones no convierten. Reseña antes
  que más tráfico.
- **Atribución parcial:** GSC y webhook GA4/MailerLite operativos desde 26-dic; Play Console sigue manual y faltan UTMs en CTAs fuera de Play.
  cualquier campaña es fe ciega.
- **Documentación vs realidad:** `PROJECT-BIBLE.md` (ago-2026) quedó desfasado y se
  archivó; la fuente operativa es este doc + `PLAN-UNICO.md` + DB.
- **Verificación de catálogo:** falla por 3 IDs no catalogados; no introduce esos IDs
  en páginas nuevas.

## 6. Progreso al 26-dic-2026

**Método:** avance de cada línea = media simple de sus tareas atómicas; global = media
ponderada (F 25%, C 30%, A 25%, H 10%, D 10%). Una tarea cuenta por evidencia en repo,
DB o plataforma; los bloqueos del dueño cuentan 0. **No es avance de ingresos:** la meta
de 5.000 US$/mes va al **2,5%** (124 US$/mes) y el gate G1 (450 US$/mes) al **27,6%**.

| Línea (peso) | Avance | Tareas atómicas (avance) |
|---|---:|---|
| **F — Fugas y cimientos** (25%) | **78%** | F1 cursos en páginas top 100 · F2 captura email 100 (formularios en 14 páginas top + 5 herramientas; 2 automatizaciones MailerLite verificadas activas) · F3 post-compra/reseña: **NO HACER hasta dominio de email propio** (excluida) · F4 webhook 100 (Worker Cloudflare `hotmart-ipn`: hottok + GA4 + MailerLite Customers; test Hotmart 200 y webhook legacy 405 desactivado) · F5 GSC 100 (OAuth renovado; snapshot 26-dic ingerido) · F6 ASO pack/prompt 10 · F7 rescate CTR 70 (26→22 páginas con 0 clics; títulos/meta ajustados en 7 páginas) · F8 Reach/Telegram 60 (2 shorts BTL/deep dive publicados en YouTube Shorts, Instagram Reels y Telegram ES/EN con UTM; rutina de 4 semanas en curso) · F9 Hotmart afiliados/bump/reseñas 60 · UTM/redirects 100 (0 enlaces Play sin UTM; 5 redirects propios) |
| **C — Curso Magia del Caos** (30%) | **100%** | C1 apertura 100 · C2 currículo 100 · C3 contenido ES/EN 100 · C4 quizzes/examen 100 · C5 workbook/figuras 100 · C6 landings 100 · C7 producto Hotmart 100 · C8 emails: **NO HACER hasta dominio de email propio** (excluida por decisión del dueño) · C9 lanzamiento 100 (publicado Telegram/X/Reddit; resultados se siguen en H4/F9) · C10 legal 100 · C11 QA 100 |
| **A — Apps y distribución** (25%) | **48%** | A1 auditoría listings 100 · A2 capturas reales verificadas y usadas en shorts 50 (raw 1080×2400 en `remotion-lab/public/*-s1` y 12 S1 en `D:\1. APPS ANDROID\_TikTok_Shorts`; falta prompt nativo de reseña) · A3 pipeline 8 apps 40 · A4 estudio de precios/decisión 100 · A5 tools→Play 85 · A6 creadores 30 · A7 ads con CAC 0 · A8 CRO/ASO operativo 10 · A9 plan de vídeo 65 (S1 producida y publicada: 2 shorts BTL + 2 b-roll Flow + capturas; falta S2–S4 y medición) · A10 retirar promos en Play Console 0 |
| **H — Motor Hotmart** (10%) | **56%** | H1 escalera 100 · H2 order bump 90 · H3 reseñas Hotmart 0 · H4 afiliados 60 · H5 contenido de apoyo 30 |
| **D — Datos y medición** (10%) | **84%** | DB e ingesta base 100 · datos de docs/precios/canal 100 · rutina semanal 25 · eventos/webhook 100 (Worker `hotmart-ipn`: GA4 MP 204 y alta de comprador en MailerLite verificados 26-dic) · GSC fresco 100 (reauth 26-dic + snapshot ingerido) · atribución UTM 60 (0 enlaces Play sin UTM; faltan otros CTAs web) · documentación consolidada 100 |
| **GLOBAL ponderado** | **76%** | 0,25×78 + 0,30×100 + 0,25×48 + 0,10×56 + 0,10×84 = **75,5%** |

**Lectura:** curso de Magia del Caos al **100%**; S1 de vídeo producida y publicada (2 shorts BTL/deep dive en YouTube Shorts del canal Alekos lo juega 2.0, Instagram Reels y Telegram ES/EN) con 20 créditos Flow (0 US$); fugas/cimientos al **78%** (webhook cerrado) y apps al **48%**. Quedan S2–S4 y medir a 7/14/28 días, CTR a ≤14 páginas, reseñas/afiliados Hotmart y el email de dominio propio parkeado. El 76% de ejecución no es el 2,5% de la meta de ingresos.
es ejecución medida**: GSC/webhook/DNS, reseñas, lanzamiento y la campaña de vídeo (aún
0% producida). El 55% de ejecución no debe confundirse con el 2,5% de la meta de ingresos.

## 7. Dónde seguir

- Plan y gates: [`PLAN-UNICO.md`](PLAN-UNICO.md)
- Campaña en curso: [`PLAN-VIDEO.md`](PLAN-VIDEO.md)
- Precios y márgenes: [`PRECIOS.md`](PRECIOS.md)
- Apps y ASO: [`APPS.md`](APPS.md) · [`aso-12-apps.md`](aso-12-apps.md)
- Crecimiento y SEO: [`CRECIMIENTO.md`](CRECIMIENTO.md)
- Cursos: [`CURSOS.md`](CURSOS.md)
- Datos y runbooks: [`OPERACION.md`](OPERACION.md)
