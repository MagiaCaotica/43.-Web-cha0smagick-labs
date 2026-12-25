# Chaos Magick: The Complete System (curso insignia ES/EN)

Estado: **en producción** — aprobado el 2026-12-25. Plan: `docs/plan-5000-apps-curso-2026-12-25.md`.
Avance: `docs/avance-5000.md`.

## Estructura

```
chaos-course/
  outline.json            # 11 módulos (0–10), 52 lecciones, títulos ES/EN, slugs y quizzes
  README.md               # este archivo
  content/
    en/m00.html ... m10.html   # una lección por bloque <section id="..."> (pendiente)
    es/m00.html ... m10.html   # edición española nativa (pendiente)
    en/quiz-mc.json            # 11 quizzes + examen final (pendiente)
    es/quiz-mc.json
  figures/*.svg           # 24 figuras (pendiente)
  templates/              # 18 plantillas del cuaderno (pendiente)
```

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
| Landings waitlist EN/ES | `books/chaos-magick-course.html`, `es/curso-magia-del-caos.html` |
| Contenido de lecciones | 0 / 52 (ES y EN pendientes) |
| Quizzes | 0 / 11 + final |
| Workbook PDF | pendiente (`scripts/build-chaos-course-pdf.py`) |
| Hotmart | pendiente (producto, quizzes, certificado, afiliados 60 %) |
