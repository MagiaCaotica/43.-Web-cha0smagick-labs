# CURSOS — Hotmart

**Corte:** 26-dic-2026 · **Ventas y KPIs:** `ESTADO.md` / `data/cha0smagick.db`
(`hotmart_sales`, `hotmart_monthly`) · **Detalle histórico:** `docs/archive/`
(`PENDIENTE.md`, `hotmart-*`, `qa-curso-*`, `legal-curso-*`, `erratas-curso-*`,
`goetia-course-audit-*`).

## 1. Productos activos

| Curso | Producto Hotmart | Checkout | Precio | Idioma | Estado |
|---|---|---|---:|---|---|
| **Magia del Caos: El Sistema Completo** | 9422942 | `https://pay.hotmart.com/E109192267K?checkoutMode=10&src=web` | 147 US$ (97 fundador) | ES | Active Sales |
| **Chaos Magick: The Complete System** | 9422031 | `https://pay.hotmart.com/M109191134U?checkoutMode=10&src=web` | 147 US$ (97 fundador) | EN | Active Sales |
| **Sigil Magic: The Complete Method** | 9134929 | `https://pay.hotmart.com/F108769804A?checkoutMode=10&src=web` | 67 US$ | EN | Activo |
| **Goetia: The 72 Spirits, Seals and Ritual Protocol** | 9079189 | `https://pay.hotmart.com/G108677301A?checkoutMode=10&src=web` | 97 US$ | EN | Activo |

- **Magia del Caos (EN/ES):** 11 módulos, 52 lecciones por idioma, 11 quizzes, examen
  final de 20 preguntas, certificado, workbook de 107 páginas (EN/ES), 24 figuras SVG y
  18 plantillas.
- **Cupón FUNDADOR:** 34% (147 → 97,02 US$) hasta **8-ene-2027**; límite de 50 ventas se
  controla a mano (Hotmart no permite tope automático).
- **Landings:** `/books/chaos-magick-course.html` y `/es/curso-magia-del-caos.html`
  (precio 147/97, cupón, moneda local, garantía 7 días, schema/FAQ actualizados).
- **Order Bump:** EN Codex Chaoticus 4,99 US$; ES Biblioteca 19,99 US$. Checkouts con
  `checkoutMode=10`. 27-dic: bloque Order Bump insertado y guardado en Checkout Builder
  (EN página 2031203; ES página 2031209) y persiste al recargar; el checkout público
  anónimo todavía no muestra la tarjeta: confirmar en la próxima compra/paso de pago real.

## 2. Afiliados y cupones

| Producto | Comisión | Condiciones | Cupón |
|---|---:|---|---|
| Magia del Caos EN/ES | **60%** | afiliación en 1 clic, último clic, cookie 90 días, visible en Market | — |
| Sigilo | **60%** | activo, 1 clic, último clic, Forever, Market | `SIGIL20` (20%) |
| Goetia | **50%** | activo y visible en Market | `GOETIA20` (20%) |

- Kit y lista de 20 objetivos de afiliados: `docs/archive/afiliados-chaos-course-outreach-2026-12-25.md`.
- Creadores (A6): `docs/archive/a6-creators-outreach-2026-12-25.md` (20 slots; 0
  contactados). Regla: divulgación obligatoria, sin reseñas incentivadas ni promesas de
  resultados.

## 3. Estado y pendientes

| Tema | Estado | Siguiente paso |
|---|---|---|
| Orden de m?dulos de Sigilo (hoy 1,2,3,5,4,6) | **Pendiente** | Due?o: ticket a Hotmart con texto listo en `docs/archive/PENDIENTE.md` (Opci?n A). No borrar/recrear m?dulos (destructivo) sin aprobaci?n |
| Quizzes, examen, certificado, entregables | Hecho | Verificado en panel y en vivo (quiz 80%, reintento, respuestas mezcladas) |
| Rese?as Goetia (0) y precio 97 US$ | **Pendiente de negocio** | Conseguir 10 rese?as reales y probar 47 vs 97 antes de subir tr?fico |
| Email/DNS y secuencias | **NO HACER (due?o, 26-dic-2026) hasta tener dominio de email propio** | No a?adir dominio en MailerLite ni tocar DNS; las secuencias quedan escritas en `email-sequences/`. Retomar cuando exista un buz?n propio (p. ej. `hola@` o `contact@`). |
| Legal del sitio | **Hecho 26-dic-2026** | Términos, privacidad, cookies y descargo revisados y sin “draft”; versiones ES en `/es/terminos.html`, `/es/privacidad.html`, `/es/cookies.html`, `/es/descargo.html`; landing ES enlaza a ellas; política de reembolso EN/ES incluye ahora libros + cursos + apps. Datos fiscales completos (razón social/NIF/domicilio) quedan para cuando el dueño los añada a la web; no bloquean el curso |
| Lanzamiento | **Publicado 26-dic-2026** | Telegram ES `t.me/magiacaotica/1425`, Telegram EN `t.me/cha0smagicklabs/422`, hilo X `x.com/Cha0smagickLABS/status/2136825806211174511`, post r/chaosmagick `reddit.com/r/chaosmagick/comments/1yu18g6/` (verificado no retirado). Afiliados/creadores y 20 ventas/10 reseñas se siguen como KPIs de crecimiento (H4/F9), no como requisito de cierre del curso |
| Contenido de apoyo | 12 piezas escritas; 1/12 publicada en @magiacaotica (27-dic, id 1439); 11 en cola automática 2/semana | Seguir la cola (`scripts/telegram-support-queue.py`, tarea Windows diaria 11:00) |
| Compra de prueba y reembolso | Verificados por el due?o | ? |
| QA de m?vil | **Hecho 26-dic-2026** | Landings EN/ES verificadas en 390?844 con BrowserOS: t?tulo, CTA, precio y enlaces Hotmart correctos; 4 enlaces de compra por landing |
| Waitlist / apertura | **Hecho** | Curso abierto en Hotmart; landings con compra directa y gu?a gratuita como bloque secundario; FAQ y metadatos de ?lista de espera? corregidos |

## 4. QA, legal y confianza (resumen)

- **Contenido:** errata corregida (lección 4.1 “regla de uno” eliminada; erratas de
  método revisadas con `occult/magia-caos` + `occult/ocultista`); citas cotejadas con
  `chaos-course/sources.md`; `validate-course.py` OK.
- **Legal:** términos, descargo, reembolso UE 14 días, impuestos/moneda, límite de
  responsabilidad, DMCA, RGPD, ley aplicable; enlaces legales de landings verificados
  200 en vivo. No prometer resultados médicos, psicológicos, financieros ni mágicos.
- **Goetia:** auditoría corrigió errores factuales y clave de quiz; quedan 0 reseñas y 0
  prueba social (riesgo de conversión a 97 US$).
- **No hacer:** prometer resultados mágicos, inventar testimonios, publicar cupones como
  falsa urgencia, vender el curso como terapia o consejo financiero.

## 5. Enlaces

- Contenido del curso: `chaos-course/` (outline, fuentes, plantillas).
- Secuencias de email: `email-sequences/chaos-course-*.json` (waitlist y post-compra ES/EN).
- Calendario de lanzamiento: `content-calendar/chaos-course-launch-2026-12.json`.
- Documentos de referencia archivados: `docs/archive/hotmart-*.md`, `goetia-course-audit-2026-12.md`,
  `qa-curso-magia-del-caos-2026-12-25.md`, `legal-curso-magia-del-caos-2026-12-25.md`,
  `erratas-curso-2026-12-25.md`.
