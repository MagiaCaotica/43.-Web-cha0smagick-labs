# PLAN ÚNICO — Cha0smagick Labs

**Vigente desde:** 26-dic-2026 · **Sustituye:** versiones anteriores (en `docs/archive/`)
**Meta:** **5.000 US$ netos/mes** en 12 meses: apps ~60% (3.000 US$) y Hotmart ~40%
(2.000 US$). **Punto de partida (nov-2026):** 124,35 US$/mes (Play 115,45 + Hotmart 8,90).
**Estado y acciones abiertas:** [`ESTADO.md`](ESTADO.md).

## 1. La aritmética (sin optimismo)

| Palanca | Cuenta | Qué exige |
|---|---|---|
| Solo apps a 3,80 US$/cargo | 3.000 / 3,80 = **789 cargos/mes** (26× lo actual) | Tráfico 10–20× y conversión |
| Apps con mezcla a 5,20 netos/cargo | 3.000 / 5,20 = **577 cargos/mes** | Subir ticket medio (hoy en pausa) + volumen |
| Solo Hotmart a ~87 netos/curso | 2.000 / 87 = **23 ventas/mes** | Curso con tráfico y prueba social |
| Mezcla realista | Apps 1.200 + Hotmart 800 → 2.000 | 4–6 ventas/mes de curso + 4× cargos |

**Conclusión:** el precio no es la palanca principal; el **alcance cualificado, la prueba
social y la ruta de clic** sí. El estudio de precios queda como referencia y los precios
actuales están congelados.

## 2. Gates (revisión con la DB)

| Gate | Día | Apps neto/mes | Hotmart neto/mes | Total | Decisión |
|---|---|---:|---:|---:|---|
| G0 | 0 | 114 US$ | 11 US$ | ~125 US$ | Línea base |
| G1 | 30 | ≥300 US$ | ≥150 US$ | ≥450 US$ | ¿Mueven la aguja las fugas? Si no, revisar oferta/canal |
| G2 | 90 | ≥700 US$ | ≥400 US$ (curso lanzado, ≥20 ventas) | ≥1.100 US$ | ¿Convierte el curso? ¿Suben las instalaciones? |
| G3 | 180 | ≥1.400 US$ | ≥900 US$ | ≥2.300 US$ | ¿Escalar apps nuevas y afiliados? |
| G4 | 365 | ≥3.000 US$ | ≥2.000 US$ | **≥5.000 US$** | Meta |

Si a los 90 días el curso tiene visibilidad y no vende, se testea precio/posición. Si las
apps no suben con ASO y el plan de vídeo, se pasa a apps nuevas y/o anuncios solo con CAC
validado. No se insiste en lo que no da señal.

## 3. Líneas de trabajo

### F — Fugas y cimientos (0–14 días)
Cerrar las fugas que bloquean todo lo demás: GSC operativo, webhook Hotmart→GA4/MailerLite,
UTM obligatorio, captura de email, legal del sitio, reseñas y ASO. **Responsable:** dueño
para credenciales y consolas; agente para código y verificación.

### C — Curso insignia bilingüe de Magia del Caos (30%)
Productos Hotmart EN 9422031 / ES 9422942 ya activos (11 módulos, 52 lecciones, 11
quizzes, examen, certificado, workbook 107 pp, cupón FUNDADOR 34% hasta 8-ene-2027,
order bump, afiliados 60%). Pendiente: orden de módulos de Sigilo, activar secuencias de
email, publicar lanzamiento, 10 reseñas reales. Detalle en [`CURSOS.md`](CURSOS.md).

### A — Motor de apps (25%)
Precio congelado; foco en volumen: ASO de fichas (reseñas, capturas, prompt nativo),
redirects de campaña, plan de vídeo de 28 días, pipeline de apps nuevas solo tras validar
huecos (Geomancia, Sinastría, Sigilo pitagórico, Bindrunas, Péndulo, Gestor de servidores,
Diario de ritual, Runas avanzadas). Detalle en [`APPS.md`](APPS.md) y
[`PLAN-VIDEO.md`](PLAN-VIDEO.md).

### H — Motor Hotmart (10%)
Escalera app → libro 3,99–9,99 → bundle 19,99 → Sigilo 67 → Goetia 97 → Magia del Caos
97/147. Afiliados activos; 20 microafiliados objetivo; order bump; reseñas reales;
contenido de apoyo. Dueño: contactar y responder; agente: copy y seguimiento.

### D — Datos y medición (10%)
`python scripts/db/ingest.py --summary` semanal + `python scripts/db/ingest_docs_data.py`
cuando cambien precios/canal. GSC y webhook Hotmart→GA4/MailerLite operativos desde el
26-dic-2026 (Worker `hotmart-ipn`); queda verificar la primera compra real. Play Console
sigue manual. Sin atribución no se puede optimizar: primero UTM/redirects.

### R — Reach y distribución
Telegram (2.752), YouTube Shorts, IG Reels, Reddit (Reach Engine), X no prioritario,
Facebook grupos cuando haya capacidad. Detalle en [`CRECIMIENTO.md`](CRECIMIENTO.md).

## 4. Backlog atómico (ordenado por retorno/esfuerzo)

| # | Tarea | Responsable | Criterio de aceptación |
|---|---|---|---|
| 1 | Arreglar redirects `/go/<app>-app` con UTM/`referrer` | Agente | 5 links abren Play con UTM; clic visible |
| 2 | Capturas reales + verificar funciones de los 5 guiones | Agente | 6 capturas; checklist |
| 3 | Producir conceptos 1–2 (Sigil, Goetia) y publicar | Agente | 2 clips en Shorts/Reels + 2 posts TG |
| 4 | ~~GSC OAuth + webhook~~ **Hecho 26-dic-2026** (GSC activo con alekos20; Worker `hotmart-ipn` con hottok + GA4 MP + MailerLite Customers) · DNS MailerLite: **NO HACER** hasta buzón propio | Dueño/Agente | GSC responde; evento `purchase` aceptado 204 (prueba); falta primera compra real |
| 5 | Hotmart: orden de módulos Sigilo; activar secuencias | Dueño | Orden 1→6; secuencias activas |
| 6 | Reseñas: prompt nativo + pedido a compradores | Agente/dueño | 41 → ≥50 reseñas escritas; ≥10 apps con reseña |
| 7 | Legal: quitar draft, versión ES, datos fiscales | Dueño | Páginas publicadas sin draft |
| 8 | Goetia: 10 reseñas reales y decisión de precio (97 vs 47) | Dueño | 10 reseñas; decisión documentada |
| 9 | Contenido de apoyo del curso (12 piezas) | Agente | 12 piezas publicadas con UTM |
| 10 | 20 microafiliados y 20 creadores (envío manual) | Dueño/agente | 20 contactados; ≥1 reseña externa/mes |
| 11 | Pipeline: validar Geomancia (keywords/GSC) y abrir plan | Agente | Hueco validado; plan en `.opencode/plans/` |
| 12 | Limpieza y verificación de catálogo (IDs fuera de catálogo) | Dueño/agente | `verify_play_catalog.mjs` en verde |

## 5. No hacer (para no repetir el error)

- No bajar precios, no promos permanentes, no pasar apps a gratuitas.
- No más artículos SEO genéricos ni traducciones ES nuevas mientras el CTR ES sea 2 clics.
- No abrir TikTok/X/Pinterest para vídeo antes de validar un formato en Shorts/Reels.
- No pagar Higgsfield ni anuncios antes de tener CAC validado y conversión medida.
- No comprar reseñas, seguidores ni listas; no inventar testimonios ni prometer resultados.
- No crear documentos nuevos por cada tanda: actualizar `ESTADO.md` o `PLAN-UNICO.md`.

## 6. Riesgos y supuestos

| Supuesto | Evidencia | Velocidad de validación |
|---|---|---|
| El curso de 97–147 US$ tiene demanda en esta audiencia | Débil (0 ventas de curso aún) | Waitlist + lanzamiento 30 días |
| Subir precio no hunde unidades | Media; reembolsos suben con precio | En pausa por decisión del dueño |
| Las reseñas suben instalaciones/ventas | Media | Prompt + 60 días |
| El vídeo corto trae ventas a precio actual | Débil; techo de cuenta pequeño | 28 días, umbrales en `PLAN-VIDEO.md` |
| 577–789 cargos/mes en 12 meses | Muy débil (hoy ~30) | Gates cada 30/90 días |
| El webhook y MailerLite funcionan | Fuerte (Worker desplegado 26-dic; dry-run + prueba aceptada 204/alta y baja en MailerLite) | Primera compra real en GA4 + grupo Customers |

## 7. Documentos de trabajo

- Estado y acciones: [`ESTADO.md`](ESTADO.md)
- Campaña de vídeo: [`PLAN-VIDEO.md`](PLAN-VIDEO.md)
- Precios: [`PRECIOS.md`](PRECIOS.md)
- Apps y ASO: [`APPS.md`](APPS.md) · [`aso-12-apps.md`](aso-12-apps.md)
- Crecimiento: [`CRECIMIENTO.md`](CRECIMIENTO.md)
- Cursos: [`CURSOS.md`](CURSOS.md)
- Operación: [`OPERACION.md`](OPERACION.md)
- Histórico: `docs/archive/` y `git log`
