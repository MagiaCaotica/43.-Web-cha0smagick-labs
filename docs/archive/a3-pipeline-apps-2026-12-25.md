# A3 — Pipeline de apps nuevas de pago (borrador 25-dic-2026)

Regla: 1 app cada 3–4 semanas, precio 4,99–9,99 US$, pago único, offline, sin cuentas ni
anuncios; validar el hueco con Keyword Planner/GSC antes de programar. Catálogo actual: 12
apps (ver `data/play-catalog.json`); no duplicar ninguna de las existentes.

| # | App candidata | Hueco / por qué | Precio objetivo | Estado de validación |
|---|---|---|---:|---|
| 1 | **Geomancia** (16 figuras, escudo de 12 casas, jueces) | No hay app de geomancia en el catálogo; sistema tradicional con estructura fija y offline | 4,99 | Validar keywords `geomancy app`, `geomancia app` |
| 2 | **Sinastría** (comparar dos cartas natales: aspectos y casas superpuestas) | Astral Lab calcula una carta; no compara dos personas | 7,99 (o add-on de Astral Lab) | Validar `synastry app`, `sinastría app` |
| 3 | **Sigilo pitagórico** (cuadrado 1–9, reducción, marca) | El generador actual usa 6 alfabetos y kameas; falta el método pitagórico como flujo guiado | 4,99 | Validar `pythagorean sigil`, `sigilo pitagórico` |
| 4 | **Diseñador de bindrunas** | VÖLVA lee runas; no permite componer bindrunas y exportarlas | 4,99 | Validar `bindrune maker`, `creador de bindrunas` |
| 5 | **Péndulo de calibración** (offline: 5 preguntas de control, aciertos vs azar, historial) | La herramienta web existe; app de pago con historial local y modo avión | 4,99 | Validar `pendulum app`, `péndulo app` |
| 6 | **Gestor de servidores** (hoja de diseño, alimentación diaria, caducidad, retirada) | El curso y los libros enseñan el ciclo de vida; no hay app de registro local | 4,99 | Validar `servitor app`, `servidor mágico app` |
| 7 | **Diario de ritual / libro de sombras offline** (cifrado local, exportar PDF) | Hueco entre apps de una sola función; diario con plantillas de 10 campos | 6,99 | Validar `grimoire app offline`, `diario ritual app` |
| 8 | **Runas: tiradas avanzadas + diario** (Norse Cross, Odín, historial) | VÖLVA es básica; la ficha ya promete tiradas avanzadas en la web | 4,99 | Validar `rune reading app`, `tiradas runas app` |

## Criterio de entrada (gates antes de construir)

1. Demanda: ≥1 keyword del hueco con volumen razonable y competencia baja/media en Play.
2. Diferencial: algo que las apps top cobren por suscripción y aquí se hace offline y pago único.
3. Alcance: 1 pantalla principal + cálculo local + historial/export; sin backend ni cuentas.
4. Precio y garantía: 4,99–9,99 US$; 7 días vía Play; sin anuncios.
5. Tiempo: máximo 3–4 semanas de build + ficha + página web + herramienta gratis con CTA.

## Próximo paso concreto

Elegir candidata #1 (Geomancia) y validar keywords en Play Console/Keyword Planner cuando
haya sesión; si pasa, abrir plan `.opencode/plans/geomancia-app.md` antes de programar.
