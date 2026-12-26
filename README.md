# Cha0smagick Labs

Sitio estático (HTML/CSS/JS + GitHub Pages) de **Cha0smagick Labs**:
<https://cha0smagicklabs.com>

**Oferta:** 12 apps Android offline de pago único (3,99–9,99 US$), 9 libros PDF, 2 bundles,
cursos Hotmart (Sigilo 67 US$, Goetia 97 US$, Magia del Caos EN/ES 97/147 US$), 76
herramientas web gratuitas y ~1.000 páginas de contenido. Sin suscripciones, sin anuncios,
sin cuentas.

## Empieza por la documentación

- **[`docs/README.md`](docs/README.md)** — índice de los documentos activos, datos y reglas.
- **[`docs/ESTADO.md`](docs/ESTADO.md)** — estado actual, KPIs y acciones abiertas.
- **[`docs/PLAN-UNICO.md`](docs/PLAN-UNICO.md)** — plan maestro y gates (meta 5.000 US$/mes).
- **[`docs/PLAN-VIDEO.md`](docs/PLAN-VIDEO.md)** — campaña de vídeo de 28 días (aprobada).
- **[`docs/OPERACION.md`](docs/OPERACION.md)** — base de datos, runbooks y seguridad.

## Datos y comandos

```powershell
python scripts/db/ingest.py --summary        # actualiza data/cha0smagick.db
python scripts/db/ingest_docs_data.py        # precios, competencia y snapshots de canal
node scripts/verify_play_catalog.mjs         # valida IDs de apps contra data/play-catalog.json
python scripts/aso/audit-listings.py         # auditoría de fichas Play
```

- Catálogo de apps (fuente de verdad): `data/play-catalog.json`
- Base de negocio: `data/cha0smagick.db` (ver `docs/OPERACION.md`)
- Histórico de documentos y decisiones: `docs/archive/` y `git log`
- Secretos y datos de compradores: nunca en git (`.env`, `.gsc*`, `.play*`,
  `projects/salesreport_*.csv`)

## Stack

GitHub Pages · HTML/CSS/JS vanilla · Python (scripts de contenido/SEO/DB) · Node.js
(herramientas y bots) · Google Analytics 4 (`G-V6LHCPN9TK`) · MailerLite · Hotmart ·
Google Play Console.
