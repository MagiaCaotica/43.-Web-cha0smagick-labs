# Chaos Magick: The Complete System (curso insignia ES/EN)

Estado: **en producción** — aprobado el 2026-12-25. Plan: `docs/plan-5000-apps-curso-2026-12-25.md`.
Avance: `docs/avance-5000.md`.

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
  sources.md              # bibliografia, evidencia psicologica y mapa de afirmaciones (m0-m3)
  figures/*.svg           # 24 figuras (pendiente)
  templates/              # 18 plantillas del cuaderno (pendiente)
```

Validación: `python scripts/content/validate-course.py` (marcadores, palabras por lección,
10 preguntas por quiz, 4 opciones, respuesta rotada, paridad EN/ES, 0 `U+FFFD`).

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
| `outline.json` | 11 módulos / 52 lecciones validados |
| Landings waitlist EN/ES | `books/chaos-magick-course.html`, `es/curso-magia-del-caos.html` (vivas 200 + sitemap) |
| Contenido de lecciones | **52 / 52** escritas en ES y EN (11 módulos, 0–10); ~29.200 palabras EN + ~30.300 ES |
| Quizzes | **11 / 11** (m0–m10, 10 preguntas, 4 opciones, respuesta rotada A–D) + **examen final de 20 preguntas** (80 % para aprobar), EN/ES |
| Fuentes y evidencia | `chaos-course/sources.md` (bibliografía primaria, académica y psicológica + mapa de afirmaciones; cubre m0–m10) |
| Figuras SVG | 7 de 24 (`chaos-course/figures/`: rueda de sigilos, cuadrado de Saturno, 7 cuadrados, arquitectura del ritual, espectro de gnosis, ciclo de vida del servidor, bucle intención→acción→revisión; `scripts/content/gen-chaos-figures.py`) |
| Plantillas | 6 de 18 (`chaos-course/templates/`: diario de 10 campos, guion de ritual, hoja de servidor, protocolo de 30 días, auditoría de 30 días, código de práctica) |
| Hotmart | `chaos-course/hotmart-manifest.json` + guion `docs/hotmart-curso-magia-del-caos-2026-12-25.md`; producto pendiente de sesión del dueño |
| Workbook PDF | **borrador completo 107 páginas** por idioma: `chaos-course/output/CHAOS-MAGICK-WORKBOOK-EN.pdf` y `-ES.pdf`, módulos 0–10 (`scripts/build-chaos-course-pdf.py`) |
| Hotmart | pendiente (producto, quizzes, certificado, afiliados 60 %) |
