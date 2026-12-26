# Chaos Magick: The Complete System (curso insignia ES/EN)

Estado: **contenido completo y revisado (25-dic-2026)** — pendiente de carga en Hotmart y
apertura de ventas. Plan: `docs/plan-5000-apps-curso-2026-12-25.md`. Avance:
`docs/avance-5000.md`. QA: `docs/qa-curso-magia-del-caos-2026-12-25.md`. Erratas y método:
`docs/erratas-curso-2026-12-25.md`.

## Estructura

```
chaos-course/
  outline.json            # 11 módulos (0–10), 52 lecciones, títulos ES/EN, slugs y quizzes
  README.md               # este archivo
  content/
    en/m00.html ... m10.html   # 52 lecciones EN completas
    es/m00.html ... m10.html   # 52 lecciones ES completas (edición nativa)
    en/quiz-mc.json            # quizzes m0–m10 (10 preguntas) + final_exam (20)
    es/quiz-mc.json            # quizzes m0–m10 (10 preguntas) + final_exam (20)
  sources.md              # bibliografía, evidencia psicológica y mapa de afirmaciones (m0–m10)
  figures/*.svg           # 24/24 figuras
  templates/*.md          # 18/18 plantillas del cuaderno (EN/ES en el mismo archivo)
  hotmart-manifest.json   # manifiesto de carga (generado por scripts/content/gen-hotmart-manifest.py)
  output/                 # CHAOS-MAGICK-WORKBOOK-EN.pdf y -ES.pdf (107 pp cada uno)
```

Validación: `python scripts/content/validate-course.py` (marcadores, palabras por lección,
10 preguntas por quiz, 4 opciones, respuesta rotada, paridad EN/ES, 0 `U+FFFD`).

Construcción del PDF: `python scripts/build-chaos-course-pdf.py` (107 páginas EN y ES;
portada, índice navegable, 11 módulos, 52 lecciones, cajas de práctica y autochequeo).

## Reglas de contenido

- Cada afirmación lleva etiqueta: documentada / modelo operativo / evidencia / conjetura declarada.
- Sin promesas de resultados; seguridad y derivación incluidas (médico/legal/emergencia).
- ES y EN se escriben de forma nativa; no traducción automática.
- Cada lección: lectura (~800–1.400 palabras), 1 práctica, 1 ítem de quiz, 1 plantilla.
- Revisión antes de dar una lección por terminada: método (`occult/magia-caos`), fuentes
  (`occult/ocultista`), calidad de escritura (`qa/ai-writing-auditor`) y verificación de
  `U+FFFD` / HTML.

## Estado

| Bloque | Estado |
|---|---|
| `outline.json` | 11 módulos / 52 lecciones validados; `reviewed_modules: 11`; figuras 24/24 y plantillas 18/18 listadas |
| Landings waitlist EN/ES | `books/chaos-magick-course.html`, `es/curso-magia-del-caos.html` (vivas 200 + sitemap; enlaces legales verificados) |
| Contenido de lecciones | **52 / 52** escritas en ES y EN (11 módulos, 0–10); ~29.200 palabras EN + ~30.300 ES |
| Quizzes | **11 / 11** (m0–m10, 10 preguntas, 4 opciones, respuesta rotada A–D) + **examen final de 20 preguntas** (80 % para aprobar), EN/ES |
| Fuentes y evidencia | `chaos-course/sources.md` (bibliografía primaria, académica y psicológica + mapa de afirmaciones; cubre m0–m10) |
| Figuras SVG | **24 / 24** (`chaos-course/figures/`, generadas por `scripts/content/gen-chaos-figures.py`) |
| Plantillas | **18 / 18** (`chaos-course/templates/`, EN/ES en el mismo archivo: 6 previas + 12 nuevas) |
| Workbook PDF | **107 páginas** EN y ES (`chaos-course/output/CHAOS-MAGICK-WORKBOOK-EN.pdf` y `-ES.pdf`), texto extraíble, 0 `U+FFFD`, revisado visualmente |
| Legal y QA | `docs/legal-curso-magia-del-caos-2026-12-25.md` revisado (`biz/legal-advisor`); `docs/qa-curso-magia-del-caos-2026-12-25.md`; `docs/erratas-curso-2026-12-25.md` |
| Emails y lanzamiento | `email-sequences/chaos-course-waitlist-{en,es}.json` (5 correos), `chaos-course-postpurchase-{en,es}.json` (4 correos), `content-calendar/chaos-course-launch-2026-12.json`, `docs/afiliados-chaos-course-outreach-2026-12-25.md` — escritos, sin activar |
| Hotmart | **EN 9422031** (`pay.hotmart.com/M109191134U`) y **ES 9422942** (`pay.hotmart.com/E109192267K`) activos: 11 módulos, 52 lecciones, 11 quizzes, examen 20, certificado, cupón `FUNDADOR` 34 % hasta 8-ene-2027. Landings con botón de compra. Pendiente: afiliados (programa desactivado en el panel) y compra/reembolso de prueba. Ver `docs/hotmart-ejecucion-2026-12-25.md` |
