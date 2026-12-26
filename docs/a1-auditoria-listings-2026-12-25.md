# A1 — Auditoría de listings Play de las 12 apps (25-dic-2026)

Fuente: `_play-listings.json` (listados ya cargados en Play, con `pkg`, título, descripción
corta/larga e idiomas) y `data/play-catalog.json` (precios y paquetes verificados 24-dic).
Comprobación automática añadida: `python scripts/aso/audit-listings.py`.

## Resultado

- **12 apps**, todas con listado en **en-US y es-ES** (Tarot Rider-Waite añade además zh-CN).
- **0 problemas** de límites: título ≤30, descripción corta ≤80, descripción larga ≤4000.
- Títulos actuales (EN / ES):

| App (pkg) | Título EN (len) | Título ES (len) |
|---|---|---|
| Arcana Goetia (`com.cha0smagick.sigilgeneratorfinal`) | Goetia: 72 Spirits & Sigils (27) | Goetia: 72 Espíritus y Sellos (29) |
| PSI GYM (`com.cha0smagicklabs.zenercards`) | ESP Test: Zener Cards & PSI (27) | Test ESP: Cartas Zener y PSI (28) |
| Dream Machine (`com.cha0smagick.dreammachine`) | Dream Machine: Lucid Dreams (27) | Sueño Lúcido: Dream Machine (27) |
| Astral Lab (`com.cha0smagicklabs.astralchart`) | Natal Chart: Astrology Reader (29) | Carta Natal: Lector Astral (26) |
| Tarot Rider-Waite (`com.cha0smagick.unofficialraiderwaite`) | Rider-Waite Tarot: Full Deck (28) | Tarot Rider-Waite Completo (26) |
| NOCTEM (`com.cha0smagicklabs.noctemapp`) | NOCTEM: Ghost Hunting Toolkit (29) | NOCTEM: Kit Cazafantasmas (25) |
| Eerie Roads (`com.cha0smagicklabs.eerieroads`) | Eerie Roads: Paranormal Map (27) | Eerie Roads: Mapa Paranormal (28) |
| Chaos Sigil Maker (`com.app.goetiansealsgeneratorapp`) | Chaos Sigil Maker & Generator (29) | Creador de Sigilos Caóticos (27) |
| Moon Phases (`com.lunarapp.app`) | Moon Phases & Lunar Calendar (28) | Fases Lunares y Calendario (26) |
| VÖLVA (`com.japps.norse_oracle`) | VÖLVA — Viking Rune Oracle (26) | VÖLVA — Oráculo Rúnico Vikingo (30) |
| I Ching (`com.app.ichingoracle`) | I Ching: 64 Hexagrams (21) | I Ching: 64 Hexagramas (22) |
| Lucid Dream (`com.cha0smagicklabs.luciddreamer`) | Lucid Dream: Astral Projection (30) | Lucid Dream: Proyección Astral (30) |

## Notas y pendiente (requiere Play Console)

- El documento `docs/aso-12-apps.md` propone títulos más largos que 30 caracteres; **no
  usarlos en Play** sin recortar: los listados reales de `_play-listings.json` son los que
  cumplen. Regenerar/actualizar ese doc cuando se toque ASO.
- Capturas y feature graphic: no comprobables desde el repo; revisar en Play Console (A1).
- Paridad web↔Play: nombres web ES (`es/apps/`) coinciden salvo matices de marca
  (p. ej. web «Carta Natal: Lector Astral» = Play «Carta Natal: Lector Astral», OK).
- Reseñas y prompt nativo (A2) y cambios de precio (F10/A4) siguen dependiendo de consola.
