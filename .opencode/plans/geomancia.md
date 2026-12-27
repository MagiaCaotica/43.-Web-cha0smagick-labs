# Plan — App Geomancia (candidata #1 del pipeline A3)

**Fecha:** 2026-12-27 · **Origen:** `docs/archive/a3-pipeline-apps-2026-12-25.md`, `docs/APPS.md` §candidatas · **Estado:** APROBADO por el dueño el 27-dic-2026; en construcción en `D:\16-Apps\GeomancerApp` (Android Compose; el package se registra en el catálogo al publicar). Ficha: **Geomante** — ver `D:\16-Apps\GeomancerApp\docs\NAMING.md`.

## Objetivo
App Android offline de pago único, **Geomancia** (16 figuras, escudo de 12 casas, testigos y juez), en ES/EN, con historial local. Precio objetivo **4,99 US$**.

## Validación hecha el 27-dic-2026
- **Play Store, búsqueda "geomancy app" (US):** ~20 resultados; la mayoría nicho/africana/mal valorada o sin rating visible. De pago: *Geomancy: 16 Figures* 2,99 US$, *The Magic of Geomancy* 6,99 US$, *Geomancy Sand Edition* 11,99 US$. Top gratis: *Simple Geomancy* 4,0★.
- **Play Store, "geomancia app" (ES):** mismos títulos en inglés + apps francesas/africanas; ninguna app pulida offline ES/EN con escudo de 12 casas y jueces.
- **GSC (DB, snapshots hasta 27-dic):** 0 consultas para geomancia/geomancy (no hay contenido propio; hueco libre para página+app).
- **Conclusión:** demanda de nicho existente (competencia baja/media, pagos de 2,99–11,99), diferencial claro: offline, pago único, ES/EN, sin cuentas ni anuncios, con escudo completo.

## Supuestos y comprobación
- “Hay demanda suficiente” → señales débiles (sin Keyword Planner/Play Console keyword tool); se valida con la salida a 60 días (instalaciones/ventas) y el CTR de la página web.
- El escudo de 12 casas no tiene variantes que impidan un modo único → usar el método clásico (4 madres → 4 hijas → 4 sobrinas → 2 testigos → juez → reconciliador) y documentar la regla en la app.
- “Offline y sin backend” → el cálculo es local (RNG seguro del dispositivo); sin cuentas ni red.

## Alcance (1 pantalla principal + 3)
1. **Inicio:** pregunta + fecha; botón “Lanzar escudo”.
2. **Escudo:** 12 casas (gráfico de 16 posiciones), figuras con nombre; testigos (Derecho/Izquierdo), Juez y Reconciliador; “Sentence” (frase de síntesis por regla fija del juez).
3. **Figuras:** las 16 figuras con polaridad, elemento, planeta, signo y significado base (ES/EN).
4. **Historial:** consultas guardadas localmente (fecha, pregunta, juez) + exportar/compartir texto.
- **Idiomas:** ES/EN. **Sin anuncios, sin suscripción, sin cuentas.**
- **Web:** `tools/geomancia.html` (herramienta gratis, online) + CTA a Play; `go/geomancia-app/index.html` (redirect UTM→referrer). Añadir al sitemap y a `data/play-catalog.json` cuando exista.

## Cumplimiento
- Precio 4,99 US$ (rango 3,99–9,99), pago único; nunca pasar a gratis. 7 días de garantía vía Play.
- Ficha: título ≤30, subtítulo ≤80, descripción completa ES/EN; icono 512, feature 1024×500, 6–8 capturas 1080×2400; prompt de reseña con Play In-App Review (ya usado en Astral Lab/I Ching/VÖLVA como referencia).
- Clasificación de contenido: herramientas/ocio; sin datos personales; política de privacidad existente.

## Criterio de aceptación
- [ ] AAB firmado y subido a Play Console; precio 4,99; disponible en ES/EN.
- [ ] Test unitario de generación del escudo (4 madres → 4 hijas → 4 sobrinas → 2 testigos → juez → reconciliador) y del escudo de 12 casas.
- [ ] Página web + redirect `/go/geomancia-app` en vivo; UTM en CTA.
- [ ] `verify_play_catalog.mjs` incluye el nuevo paquete (y no rompe).
- [ ] 7 días tras publicar: revisar instalaciones, ventas y reembolsos; decidir si sigue la rotación.

## Fuera de esta fase
- Backend, cuentas, sincronización en nube; variantes regionales africanas del ramil; suscripciones.
- Tocar precios de las 12 apps actuales.

## Próximo paso
Hecho (27-dic): proyecto creado en `D:\16-Apps\GeomancerApp` (plantilla Compose). Motor de escudo, 16 figuras, 12 casas, historial local y pantallas ES/EN implementados; 5 tests unitarios (incluye barrido exhaustivo de las 65.536 tiradas) y `assembleDebug` en verde. Siguiente: icono/ficha, capturas, revisión en emulador, AAB y página web + redirect.
