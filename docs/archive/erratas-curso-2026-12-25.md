# Erratas y revisión de método — Magia del Caos: El Sistema Completo (25-dic-2026)

Revisión hecha con los métodos de `qa/ai-writing-auditor` (pasada de erratas y
anglicismos), `occult/ocultista` (citas, fechas y etiquetas) y `occult/magia-caos`
(método, promesas, reglas de parada). Alcance: 104 textos de lección (EN/ES), 120
preguntas por idioma (11 quizzes + examen final), 18 plantillas, `sources.md`,
`outline.json` y el workbook PDF.

## 1. Erratas corregidas

| Dónde | Hallazgo | Corrección |
|---|---|---|
| `scripts/build-chaos-course-pdf.py` (portada) | «Working draft — modules 0–5 written; the remaining modules are added as they are written» (EN y ES) | «Complete edition — 11 modules, 52 lessons, 11 quizzes and a final exam.» / «Edición completa — 11 módulos, 52 lecciones, 11 cuestionarios y un examen final.» |
| PDF, todas las lecciones | Título de lección duplicado (encabezado «8-1. …» y justo debajo el `<h2>` del contenido) | Se elimina el primer `<h2>` del cuerpo al montar cada lección |
| PDF, encabezados | Encabezados huérfanos al pie de página (p. ej. «The four labels used in every lesson» quedaba en la p. 5 y la tabla en la 6) | `KeepTogether` de encabezado + bloque siguiente; comprobación automática de huérfanos: 0 en EN y ES |
| PDF, cajas | Cajas PRACTICE y SELF-CHECK pegadas sin separación | `Spacer(1, 4)` tras cada caja |
| PDF, paginación | Página en blanco (solo pie) en ES (p. 92) por un espaciador final al saltar de módulo | Se recorta el espaciador final y se usan `PageBreakIfNotEmpty`; 0 páginas vacías |
| `es/curso-magia-del-caos.html` | El enlace «política de reembolso» apuntaba a la página EN | Apunta a `politica-de-reembolso.html` (ES); verificado 200 en vivo |
| `docs/legal-curso-magia-del-caos-2026-12-25.md` | Faltaban partes, derecho de desistimiento UE (14 días), ley aplicable, límite de responsabilidad, DMCA, bases jurídicas RGPD, prelación de idioma | Revisado y ampliado (§0 resume los cambios); ver `docs/qa-curso-magia-del-caos-2026-12-25.md` |
| `chaos-course/outline.json` | `figures` listaba 7 de 24; `templates` listaba 6 de 18; `reviewed_modules: 0` | Listas completas (24 y 18) y `reviewed_modules: 11` tras esta revisión |

## 2. Comprobaciones sin hallazgos

- **`U+FFFD`:** 0 en 104 lecciones, 18 plantillas, `sources.md`, `README.md` y PDFs (texto extraíble con PyMuPDF).
- **Espacios dobles, espacios antes de puntuación, palabras repetidas:** sin casos reales en el texto plano (los «dobles» detectados con reemplazo de etiquetas eran artefactos del parser).
- **Comillas:** ES usa comillas latinas `«»` de forma coherente; EN usa comillas rectas. No hay comillas tipográficas mezcladas.
- **Anglicismos en ES:** aparecen `feedback` (8 usos) y `base rate(s)` (16 usos), ambos como términos de glosario definidos en las lecciones 7-1/7-5 y 9-1 y presentes también en `outline.json`; se mantienen por coherencia con el temario. No hay otros anglicismos (`deadline`, `checklist`, `template`, `tracker`, `insight`, `tips`…).
- **Cifras:** 11 módulos, 52 lecciones, 11 quizzes de 10 preguntas, examen de 20 (80 %, 16/20), 24 figuras, 18 plantillas, PDF de 107 páginas, 147/97 USD, garantía 7 días, afiliados 60 % — coherentes entre contenido, outline, README y manifiesto.
- **Citas y fechas contra `sources.md`:** Spare 1913 (*The Book of Pleasure*) y 1921 (*The Focus of Life*); Sherwin *The Book of Results* 1978 y Carroll *Liber Null* 1978; IOT «finales de los 70» (fecha exacta discutida, anotada en fuentes); RWS 1909 (78 cartas, 22+56); procedencia del tarot, siglo XV como juego; I Ching formado en el periodo Zhou; Futhark antiguo 24 runas, siglos II–VIII (adivinación moderna anotada); Jung 1952; ideomotor (Wegner 2002); Gollwitzer 1999; Locke & Latham 2002; Hobson 2018; Tang 2015; Zeidan 2010; Lally 2010; Harkin 2016; Nickerson 1998. Sin discrepancias con la tabla de fuentes.

## 3. Revisión de método (`occult/magia-caos` + `occult/ocultista`)

- **Sin promesas de resultados externos:** 0 frases que garanticen resultados; las menciones a «guarantee» son negativas («no es un canal hacia un futuro garantizado», «no prometas curación, riqueza ni resultados garantizados»). Las afirmaciones de eficacia se limitan a atención, motivación y conducta, con etiqueta de evidencia.
- **Etiquetas:** las 104 lecciones usan las cuatro etiquetas (documentado / modelo operativo / evidencia / conjetura declarada). Tres lecciones (1-5, 4-4, 7-2) las expresan como encabezados de sección («What is documented», «documented in ceremonial magic») en lugar de prefijo; se revisaron y la etiquetación es correcta.
- **Contraindicaciones y reglas de parada:** presentes en 0-3 (seguridad y límites), 3-6 (dosis, señales de exceso, prohibiciones absolutas), 4-4/4-5 (cierre, retorno, obsesión y cuándo parar), 8-4 (límites de salud) y 9-3 (protocolo de crisis con emergencias y profesional). El workbook incluye el aviso de seguridad en la introducción.
- **Ética:** reglas de consentimiento y terceros en 8-3 y 9-4; no hay técnicas para coaccionar, espiar o dañar; el ritual en grupo exige adultos, consentimiento y salida libre (6-5 y plantilla).
- **Coherencia histórica:** incertidumbres declaradas (fecha del IOT, lista de los «ocho actos», runas usadas para adivinación en época moderna) en lugar de presentarse como hechos cerrados.

Veredicto: método y etiquetas correctos para publicar; `reviewed_modules: 11`.
