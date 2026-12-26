#!/usr/bin/env python3
"""Ingesta incremental de los datos de negocio de Cha0smagick Labs en SQLite.

Uso:
    python scripts/db/ingest.py             # crea/actualiza data/cha0smagick.db
    python scripts/db/ingest.py --summary   # ademas imprime el resumen de negocio

Reglas:
- Solo lee ficheros que ya estan en el repo (no llama a APIs, no gasta creditos).
- Claves naturales + upsert: relanzar no duplica; solo agrega lo nuevo o cambia lo
  que cambio en la fuente.
- Lo que cambia en el tiempo lleva fecha en la clave (snapshots) o es serie diaria.
- Sin PII: no importa compradores, correos ni nombres de clientes.
- Cada ejecucion anota una fila en ingested_runs (tabla de auditoria).
"""
from __future__ import annotations

import csv
import hashlib
import json
import re
import sqlite3
import sys
from collections import defaultdict
from datetime import date, datetime
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[2]
DB = ROOT / "data" / "cha0smagick.db"
VERSION = "1"

SCHEMA = """
CREATE TABLE IF NOT EXISTS products (
  product_id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,              -- app | book | course | bundle
  name TEXT NOT NULL,
  price_usd REAL,
  url TEXT,
  checkout_url TEXT,
  language TEXT,
  source TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS app_metrics_snapshots (
  captured_at TEXT NOT NULL,
  package TEXT NOT NULL,
  store_title TEXT,
  store_title_es TEXT,
  price_usd REAL,
  rating REAL,
  rating_count INTEGER,
  installs_tier TEXT,
  written_reviews INTEGER,
  listing_state TEXT,
  play_url TEXT,
  PRIMARY KEY (captured_at, package)
);

CREATE TABLE IF NOT EXISTS app_reviews (
  package TEXT NOT NULL,
  author TEXT NOT NULL,
  review_date TEXT NOT NULL,
  rating INTEGER,
  lang TEXT,
  content_hash TEXT NOT NULL,
  text TEXT,
  captured_at TEXT NOT NULL,
  PRIMARY KEY (package, author, review_date, content_hash)
);

CREATE TABLE IF NOT EXISTS play_sales (
  sale_date TEXT NOT NULL,
  package TEXT NOT NULL,
  country TEXT NOT NULL DEFAULT '',
  status TEXT,
  app TEXT,
  usd REAL,
  month TEXT,
  occurrence INTEGER NOT NULL DEFAULT 1,
  source TEXT,
  PRIMARY KEY (sale_date, package, country, occurrence)
);

CREATE TABLE IF NOT EXISTS play_monthly (
  month TEXT PRIMARY KEY,
  charges INTEGER,
  refunds INTEGER,
  usd_gross REAL,
  usd_refund REAL,
  usd_net REAL,
  orphans REAL,
  source TEXT
);

CREATE TABLE IF NOT EXISTS hotmart_sales (
  sale_date TEXT NOT NULL,
  product TEXT NOT NULL,
  status TEXT,
  currency TEXT,
  gross REAL,
  net REAL,
  usd_gross REAL,
  usd_net REAL,
  fx REAL,
  month TEXT,
  occurrence INTEGER NOT NULL DEFAULT 1,
  source TEXT,
  PRIMARY KEY (sale_date, product, occurrence)
);

CREATE TABLE IF NOT EXISTS hotmart_monthly (
  month TEXT PRIMARY KEY,
  count INTEGER,
  usd_gross REAL,
  usd_net REAL,
  currencies TEXT,
  source TEXT
);

CREATE TABLE IF NOT EXISTS gsc_daily (
  day TEXT PRIMARY KEY,
  clicks INTEGER,
  impressions INTEGER,
  ctr REAL,
  position REAL,
  source TEXT
);

CREATE TABLE IF NOT EXISTS gsc_monthly (
  month TEXT PRIMARY KEY,
  clicks INTEGER,
  impressions INTEGER,
  ctr REAL,
  position REAL,
  days INTEGER,
  source TEXT
);

CREATE TABLE IF NOT EXISTS gsc_query_snapshots (
  snapshot_date TEXT NOT NULL,
  query TEXT NOT NULL,
  clicks INTEGER,
  impressions INTEGER,
  ctr REAL,
  position REAL,
  PRIMARY KEY (snapshot_date, query)
);

CREATE TABLE IF NOT EXISTS gsc_page_snapshots (
  snapshot_date TEXT NOT NULL,
  page TEXT NOT NULL,
  path TEXT,
  clicks INTEGER,
  impressions INTEGER,
  ctr REAL,
  position REAL,
  PRIMARY KEY (snapshot_date, page)
);

CREATE TABLE IF NOT EXISTS ga4_daily (
  day TEXT PRIMARY KEY,
  sessions INTEGER,
  users INTEGER,
  views INTEGER,
  purchase_clicks INTEGER,
  begin_checkout INTEGER,
  app_store_clicks INTEGER,
  source TEXT
);

CREATE TABLE IF NOT EXISTS ga4_channels (
  captured_at TEXT NOT NULL,
  window_start TEXT,
  window_end TEXT,
  channel TEXT NOT NULL,
  sessions INTEGER,
  purchase_clicks INTEGER,
  PRIMARY KEY (captured_at, channel)
);

CREATE TABLE IF NOT EXISTS ga4_countries (
  captured_at TEXT NOT NULL,
  window_start TEXT,
  window_end TEXT,
  country TEXT NOT NULL,
  sessions INTEGER,
  purchase_clicks INTEGER,
  PRIMARY KEY (captured_at, country)
);

CREATE TABLE IF NOT EXISTS ga4_events (
  captured_at TEXT NOT NULL,
  event TEXT NOT NULL,
  count INTEGER,
  PRIMARY KEY (captured_at, event)
);

CREATE TABLE IF NOT EXISTS audience_snapshots (
  captured_at TEXT NOT NULL,
  channel TEXT NOT NULL,
  metric TEXT NOT NULL,
  value REAL,
  PRIMARY KEY (captured_at, channel, metric)
);

CREATE TABLE IF NOT EXISTS content_monthly (
  month TEXT NOT NULL,
  pages INTEGER,
  source TEXT,
  PRIMARY KEY (month, source)
);

CREATE TABLE IF NOT EXISTS outreach_posts (
  source_date TEXT NOT NULL,
  channel TEXT NOT NULL,
  room TEXT,
  message_id INTEGER,
  utm TEXT,
  account TEXT,
  destination TEXT,
  status TEXT,
  PRIMARY KEY (source_date, channel, room, message_id, utm)
);

CREATE TABLE IF NOT EXISTS outreach_blocked (
  source_date TEXT NOT NULL,
  channel TEXT NOT NULL,
  room TEXT,
  reason TEXT,
  PRIMARY KEY (source_date, channel, room)
);

CREATE TABLE IF NOT EXISTS reach_leads (
  source_date TEXT NOT NULL,
  thread_url TEXT NOT NULL,
  subreddit TEXT,
  title TEXT,
  app TEXT,
  fit TEXT,
  status TEXT NOT NULL,          -- published | candidate | discarded
  comment_url TEXT,
  note TEXT,
  PRIMARY KEY (source_date, thread_url)
);

CREATE TABLE IF NOT EXISTS x_posts (
  source_date TEXT NOT NULL,
  url TEXT PRIMARY KEY,
  section TEXT,
  detail TEXT
);

CREATE TABLE IF NOT EXISTS keywords (
  source_date TEXT NOT NULL,
  keyword TEXT NOT NULL,
  occurrence INTEGER NOT NULL DEFAULT 1,
  volume_month INTEGER,
  competition TEXT,
  cpc_low_usd REAL,
  cpc_high_usd REAL,
  cluster TEXT,
  coverage TEXT,
  page TEXT,
  has_cta INTEGER,
  pub_value_usd_month REAL,
  verdict TEXT,
  PRIMARY KEY (source_date, keyword, occurrence)
);

CREATE TABLE IF NOT EXISTS play_console_windows (
  captured_at TEXT NOT NULL,
  app TEXT NOT NULL,
  revenue_usd REAL,
  PRIMARY KEY (captured_at, app)
);

CREATE TABLE IF NOT EXISTS ingested_runs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  run_at TEXT NOT NULL,
  version TEXT,
  sources INTEGER,
  rows_inserted INTEGER,
  rows_updated INTEGER
);

CREATE VIEW IF NOT EXISTS v_monthly_revenue AS
  SELECT month, 'play' AS source, usd_net AS usd_net, charges AS units FROM play_monthly
  UNION ALL
  SELECT month, 'hotmart' AS source, usd_net AS usd_net, count AS units FROM hotmart_monthly;
"""


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def file_date(path: Path) -> str:
    m = re.search(r"(\d{4}-\d{2}-\d{2})", path.name)
    if m:
        return m.group(1)
    return datetime.fromtimestamp(path.stat().st_mtime).date().isoformat()


def num(v, cast=float):
    if v is None or v == "":
        return None
    try:
        return cast(float(str(v).replace(",", ".")))
    except (TypeError, ValueError):
        return None


class Ingestor:
    def __init__(self, conn: sqlite3.Connection):
        self.conn = conn
        self.stats: dict[str, list[int]] = defaultdict(lambda: [0, 0])
        self.sources = 0

    def source(self):
        self.sources += 1

    def put(self, table: str, row: dict, pk: tuple[str, ...], insert_only: bool = False) -> None:
        cols = list(row)
        pk_vals = [row[k] for k in pk]
        where = " AND ".join(f'"{k}" = ?' for k in pk)
        cur = self.conn.execute(
            f'SELECT {", ".join(chr(34) + c + chr(34) for c in cols)} FROM "{table}" WHERE {where}',
            pk_vals,
        )
        old = cur.fetchone()
        if old is None:
            sql = (
                f'INSERT INTO "{table}" ({", ".join(chr(34) + c + chr(34) for c in cols)}) '
                f'VALUES ({", ".join("?" for _ in cols)})'
            )
            self.conn.execute(sql, [row[c] for c in cols])
            self.stats[table][0] += 1
            return
        if insert_only:
            return
        oldd = dict(zip(cols, old))
        update_cols = [c for c in cols if c not in pk]
        if update_cols and any(oldd.get(c) != row[c] for c in update_cols):
            sets = ", ".join(f'"{c}" = ?' for c in update_cols)
            vals = [row[c] for c in update_cols] + pk_vals
            self.conn.execute(f'UPDATE "{table}" SET {sets} WHERE {where}', vals)
            self.stats[table][1] += 1


# --------------------------------------------------------------------------- #
# Fuentes
# --------------------------------------------------------------------------- #

def ingest_catalog(ing: Ingestor) -> None:
    ing.source()
    cat_path = ROOT / "data" / "play-catalog.json"
    cat = load_json(cat_path)
    verified = cat.get("verified_at") or file_date(cat_path)
    for app in cat.get("apps", []):
        play = app.get("play", {})
        pkg = app["package"]
        price = num(play.get("price_usd"))
        ing.put("products", {
            "product_id": f"app:{pkg}", "kind": "app", "name": app["name"],
            "price_usd": price, "url": f"https://cha0smagicklabs.com/{app.get('page','')}",
            "checkout_url": play.get("play_url"), "language": None,
            "source": "data/play-catalog.json", "updated_at": cat.get("verified_at", verified),
        }, ("product_id",))
        ing.put("app_metrics_snapshots", {
            "captured_at": verified, "package": pkg,
            "store_title": play.get("store_title"), "store_title_es": play.get("store_title_es"),
            "price_usd": price, "rating": num(play.get("rating")),
            "rating_count": num(play.get("rating_count"), int),
            "installs_tier": play.get("installs_tier"),
            "written_reviews": num(play.get("written_reviews"), int),
            "listing_state": play.get("listing_state"), "play_url": play.get("play_url"),
        }, ("captured_at", "package"))

    # Libros: JSON-LD ItemList de books/index.html
    ing.source()
    books_html = (ROOT / "books" / "index.html").read_text(encoding="utf-8")
    for block in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', books_html, re.S):
        try:
            data = json.loads(block)
        except json.JSONDecodeError:
            continue
        if data.get("@type") != "ItemList":
            continue
        for item in data.get("itemListElement", []):
            x = item.get("item", {})
            offer = x.get("offers", {}) or {}
            slug = re.sub(r"[^a-z0-9]+", "-", x.get("name", "").lower()).strip("-")
            lang = x.get("inLanguage")
            ing.put("products", {
                "product_id": f"book:{slug}", "kind": "book", "name": x.get("name", ""),
                "price_usd": num(offer.get("price")), "url": x.get("url"),
                "checkout_url": None,
                "language": ",".join(lang) if isinstance(lang, list) else lang,
                "source": "books/index.html#ld+json", "updated_at": file_date(ROOT / "books" / "index.html"),
            }, ("product_id",))

    # Cursos y bundles que no estan en Play ni en el JSON-LD de libros
    extra_path = ROOT / "data" / "catalog-extra.json"
    if extra_path.exists():
        ing.source()
        extra = load_json(extra_path)
        for p in extra.get("products", []):
            ing.put("products", {
                "product_id": p["id"], "kind": p.get("kind", "other"), "name": p["name"],
                "price_usd": num(p.get("price_usd")), "url": p.get("url"),
                "checkout_url": p.get("checkout_url"), "language": p.get("language"),
                "source": "data/catalog-extra.json", "updated_at": extra.get("captured_at", file_date(extra_path)),
            }, ("product_id",))

    # Resenas de Play
    for path in sorted((ROOT / "data").glob("play-reviews-*.json")):
        ing.source()
        data = load_json(path)
        captured = data.get("captured_at") or file_date(path)
        for app in data.get("apps", []):
            for rv in app.get("reviews", []) or []:
                text = rv.get("text") or ""
                h = hashlib.sha1(text.encode("utf-8")).hexdigest()[:12]
                ing.put("app_reviews", {
                    "package": app.get("package"), "author": rv.get("author") or "",
                    "review_date": rv.get("date") or "", "rating": num(rv.get("rating"), int),
                    "lang": rv.get("lang"), "content_hash": h, "text": text,
                    "captured_at": captured,
                }, ("package", "author", "review_date", "content_hash"))


def ingest_quarterly(ing: Ingestor) -> None:
    """Solo la instantanea mas reciente: incluye el historico corregido (FX, paquetes).

    Las instantaneas anteriores tenian tipos de cambio distintos y paquetes viejos; si se
    sumaran, cada venta apareceria dos veces. Las series diarias ya vienen con `previous`.
    """
    files = sorted((ROOT / "data" / "reporting").glob("quarterly-*.json"))
    if not files:
        return
    path = files[-1]
    ing.source()
    src = path.name
    d = load_json(path)
    win_start = d.get("window", {}).get("start")
    win_end = d.get("window", {}).get("end") or file_date(path)

    # Play: ventas una a una (ocurrencia desempata cargos identicos reales)
    occ: dict[tuple, int] = defaultdict(int)
    for r in d.get("play", {}).get("sales", []):
        k = (r.get("date"), r.get("package"), r.get("country") or "")
        occ[k] += 1
        ing.put("play_sales", {
            "sale_date": r.get("date"), "package": r.get("package"), "country": r.get("country") or "",
            "status": r.get("status"), "app": r.get("app"), "usd": r.get("usd"),
            "month": r.get("month"), "occurrence": occ[k], "source": src,
        }, ("sale_date", "package", "country", "occurrence"))

    for m in d.get("play", {}).get("monthly", []):
        ing.put("play_monthly", {
            "month": m.get("month"), "charges": m.get("charges"), "refunds": m.get("refunds"),
            "usd_gross": m.get("usd_gross"), "usd_refund": m.get("usd_refund"),
            "usd_net": m.get("usd_net"), "orphans": m.get("orphans"), "source": src,
        }, ("month",))

    # Hotmart
    hocc: dict[tuple, int] = defaultdict(int)
    for r in d.get("hotmart", {}).get("sales", []):
        k = (r.get("date"), r.get("product"))
        hocc[k] += 1
        ing.put("hotmart_sales", {
            "sale_date": r.get("date"), "product": r.get("product"), "status": r.get("status"),
            "currency": r.get("currency"), "gross": r.get("gross"), "net": r.get("net"),
            "usd_gross": r.get("usd_gross"), "usd_net": r.get("usd_net"), "fx": r.get("fx"),
            "month": r.get("month"), "occurrence": hocc[k], "source": src,
        }, ("sale_date", "product", "occurrence"))

    for m in d.get("hotmart", {}).get("monthly", []):
        ing.put("hotmart_monthly", {
            "month": m.get("month"), "count": m.get("count"),
            "usd_gross": m.get("usd_gross"), "usd_net": m.get("usd_net"),
            "currencies": json.dumps(m.get("currencies", []), ensure_ascii=False), "source": src,
        }, ("month",))

    # Serie anterior primero (solo rellena huecos; no pisa el dato completo)
    for r in d.get("previous", {}).get("gsc", []):
        ing.put("gsc_daily", {
            "day": r.get("date"), "clicks": r.get("clicks"), "impressions": r.get("impressions"),
            "ctr": None, "position": None, "source": f"{src}#previous",
        }, ("day",), insert_only=True)
    for r in d.get("previous", {}).get("ga4", []):
        ing.put("ga4_daily", {
            "day": r.get("date"), "sessions": r.get("sessions"), "users": None, "views": None,
            "purchase_clicks": r.get("purchase_clicks"), "begin_checkout": None,
            "app_store_clicks": None, "source": f"{src}#previous",
        }, ("day",), insert_only=True)

    # GSC
    for r in d.get("gsc", {}).get("daily", []):
        ing.put("gsc_daily", {
            "day": r.get("date"), "clicks": r.get("clicks"), "impressions": r.get("impressions"),
            "ctr": r.get("ctr"), "position": r.get("position"), "source": src,
        }, ("day",))
    for r in d.get("gsc", {}).get("monthly", []):
        ing.put("gsc_monthly", {
            "month": r.get("month"), "clicks": r.get("clicks"), "impressions": r.get("impressions"),
            "ctr": r.get("ctr"), "position": r.get("position"), "days": r.get("days"), "source": src,
        }, ("month",))

    # GA4
    for r in d.get("ga4", {}).get("daily", []):
        ing.put("ga4_daily", {
            "day": r.get("date"), "sessions": r.get("sessions"), "users": r.get("users"),
            "views": r.get("views"), "purchase_clicks": r.get("purchase_clicks"),
            "begin_checkout": r.get("begin_checkout"), "app_store_clicks": r.get("app_store_clicks"),
            "source": src,
        }, ("day",))
    for r in d.get("ga4", {}).get("channels", []):
        ing.put("ga4_channels", {
            "captured_at": win_end, "window_start": win_start, "window_end": win_end,
            "channel": r.get("channel"), "sessions": r.get("sessions"),
            "purchase_clicks": r.get("purchase_clicks"),
        }, ("captured_at", "channel"))
    for r in d.get("ga4", {}).get("countries", []):
        ing.put("ga4_countries", {
            "captured_at": win_end, "window_start": win_start, "window_end": win_end,
            "country": r.get("country"), "sessions": r.get("sessions"),
            "purchase_clicks": r.get("purchase_clicks"),
        }, ("captured_at", "country"))
    for r in d.get("ga4", {}).get("events", []):
        ing.put("ga4_events", {
            "captured_at": win_end, "event": r.get("event"), "count": r.get("count"),
        }, ("captured_at", "event"))

    # Audiencia
    tg = d.get("telegram", {}) or {}
    for key in ("canal", "coven", "canal_labs"):
        if key in tg and isinstance(tg[key], dict):
            ing.put("audience_snapshots", {
                "captured_at": win_end, "channel": f"telegram:{key}", "metric": "members",
                "value": tg[key].get("members"),
            }, ("captured_at", "channel", "metric"))
    email = d.get("email", {}) or {}
    for metric in ("total", "active"):
        if metric in email:
            ing.put("audience_snapshots", {
                "captured_at": win_end, "channel": "email", "metric": metric, "value": email.get(metric),
            }, ("captured_at", "channel", "metric"))
    for g in email.get("groups", []) or []:
        ing.put("audience_snapshots", {
            "captured_at": win_end, "channel": f"email:group:{g.get('name')}", "metric": "active",
            "value": g.get("active"),
        }, ("captured_at", "channel", "metric"))

    # Contenido publicado por mes
    for r in d.get("content", {}).get("html_per_month", []):
        ing.put("content_monthly", {
            "month": r.get("month"), "pages": r.get("pages"), "source": src,
        }, ("month", "source"))


def ingest_gsc_snapshots(ing: Ingestor) -> None:
    for path in sorted((ROOT / "data").glob("seo-snapshot-*.json")):
        ing.source()
        snap = file_date(path)
        d = load_json(path)
        block = d.get("28d", {}) or {}
        for r in block.get("queries", []):
            keys = r.get("keys") or []
            if not keys:
                continue
            ing.put("gsc_query_snapshots", {
                "snapshot_date": snap, "query": keys[0], "clicks": r.get("clicks"),
                "impressions": r.get("impressions"), "ctr": r.get("ctr"), "position": r.get("position"),
            }, ("snapshot_date", "query"))
        for r in block.get("pages", []):
            keys = r.get("keys") or []
            if not keys:
                continue
            url = keys[0]
            ing.put("gsc_page_snapshots", {
                "snapshot_date": snap, "page": url,
                "path": re.sub(r"^https?://[^/]+", "", url) or "/",
                "clicks": r.get("clicks"), "impressions": r.get("impressions"),
                "ctr": r.get("ctr"), "position": r.get("position"),
            }, ("snapshot_date", "page"))


def ingest_outreach(ing: Ingestor) -> None:
    for path in sorted((ROOT / "data").glob("outreach-*.json")):
        ing.source()
        d = load_json(path)
        src_date = d.get("date") or file_date(path)
        for p in d.get("posts", []) or []:
            ing.put("outreach_posts", {
                "source_date": src_date, "channel": p.get("channel") or "", "room": p.get("room") or "",
                "message_id": num(p.get("message_id"), int) or 0, "utm": p.get("utm") or "",
                "account": p.get("account"), "destination": p.get("destination"), "status": p.get("status"),
            }, ("source_date", "channel", "room", "message_id", "utm"))
        for b in d.get("blocked", []) or []:
            ing.put("outreach_blocked", {
                "source_date": src_date, "channel": b.get("channel") or "", "room": b.get("room") or "",
                "reason": b.get("reason"),
            }, ("source_date", "channel", "room"))


def ingest_keywords(ing: Ingestor) -> None:
    for path in sorted((ROOT / "docs").glob("keywords-annotated-*.csv")):
        ing.source()
        src_date = file_date(path)
        text = path.read_text(encoding="utf-8-sig")
        occ: dict[str, int] = defaultdict(int)
        for r in csv.DictReader(text.splitlines(), delimiter=";"):
            kw = (r.get("keyword") or "").strip()
            if not kw:
                continue
            occ[kw] += 1
            ing.put("keywords", {
                "source_date": src_date, "keyword": kw, "occurrence": occ[kw],
                "volume_month": num(r.get("vol_mes"), int), "competition": r.get("competition"),
                "cpc_low_usd": num(r.get("cpc_low_usd")), "cpc_high_usd": num(r.get("cpc_high_usd")),
                "cluster": r.get("cluster"), "coverage": r.get("cobertura"),
                "page": r.get("pagina_que_la_cubre"), "has_cta": num(r.get("tiene_cta"), int),
                "pub_value_usd_month": num(r.get("valor_pub_usd_mes")), "verdict": r.get("veredicto"),
            }, ("source_date", "keyword", "occurrence"))


def _md_link(cell: str) -> tuple[str | None, str | None]:
    m = re.search(r"\[([^\]]+)\]\((https?://[^)]+)\)", cell)
    if m:
        return m.group(1).strip(), m.group(2).strip()
    m = re.search(r"(https?://[^\s)]+)", cell)
    return None, (m.group(1) if m else None)


def ingest_reach(ing: Ingestor) -> None:
    for path in sorted((ROOT / "docs" / "archive").glob("reach-leads-*.md")):
        ing.source()
        src_date = file_date(path)
        section = ""
        merged: dict[str, dict] = {}
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if line.startswith("## "):
                section = line.lower()
                continue
            if not line.startswith("|"):
                continue
            cells = [c.strip() for c in line.strip("|").split("|")]
            if len(cells) < 2 or set(cells[0]) <= set("-: "):
                continue
            joined = " | ".join(cells)
            if "ejecuci" in section and "reddit.com" in joined:
                title_cell, app, note, url_cell = cells[1], cells[2], cells[3], cells[4] if len(cells) > 4 else ""
                label, thread_url = _md_link(title_cell)
                if not thread_url:
                    continue
                sub, _, title = (label or "").partition(" - ")
                _, comment_url = _md_link(url_cell)
                merged[thread_url] = {
                    "source_date": src_date, "thread_url": thread_url, "subreddit": sub or None,
                    "title": title.strip() or label, "app": app, "fit": None,
                    "status": "published", "comment_url": comment_url, "note": note,
                }
            elif "pasan el filtro" in section and len(cells) >= 7:
                title, thread_url = _md_link(cells[2])
                if not thread_url:
                    continue
                row = merged.setdefault(thread_url, {"source_date": src_date, "thread_url": thread_url})
                row.update({
                    "subreddit": row.get("subreddit") or cells[3], "title": row.get("title") or title,
                    "app": row.get("app") or cells[1],
                    "fit": row.get("fit") or cells[5].strip("*"),
                    "status": row.get("status") or "candidate",
                    "comment_url": row.get("comment_url"), "note": row.get("note"),
                })
            elif "descartados" in section and "reddit.com" in joined:
                label, thread_url = _md_link(cells[0])
                if not thread_url:
                    continue
                m = re.match(r"(/?r/[A-Za-z0-9_]+)", cells[0])
                merged.setdefault(thread_url, {
                    "source_date": src_date, "thread_url": thread_url,
                    "subreddit": m.group(1) if m else None, "title": label,
                    "app": None, "fit": None, "status": "discarded",
                    "comment_url": None, "note": cells[1] if len(cells) > 1 else None,
                })
        for row in merged.values():
            ing.put("reach_leads", row, ("source_date", "thread_url"))


def ingest_x_posts(ing: Ingestor) -> None:
    # Un solo diccionario para todos los ficheros: si la misma URL aparece en el doc del
    # dia y en el plan de crecimiento, gana la primera vista (orden alfabetico).
    rows: dict[str, dict] = {}
    for path in sorted((ROOT / "docs" / "archive").glob("reach-x-*.md")):
        ing.source()
        src_date = file_date(path)
        section = ""
        for raw in path.read_text(encoding="utf-8").splitlines():
            line = raw.strip()
            if line.startswith("**") and line.endswith("**"):
                section = line.strip("*")
                continue
            if line.startswith("## "):
                section = line[3:].strip()
                continue
            if "x.com/Cha0smagickLABS/status/" not in line:
                continue
            url = re.search(r"https://x\.com/Cha0smagickLABS/status/\d+", line).group(0)
            if url in rows:
                continue
            if line.startswith("|"):
                cells = [c.strip() for c in line.strip("|").split("|")]
                detail = " | ".join(c for c in cells if c and not c.startswith("http"))
            else:
                detail = line
            rows[url] = {
                "source_date": src_date, "url": url, "section": section, "detail": detail,
            }
    for row in rows.values():
        ing.put("x_posts", row, ("url",))


def ingest_play_console(ing: Ingestor) -> None:
    for path in sorted((ROOT / "data" / "reporting").glob("play-console-snapshot-*.json")):
        ing.source()
        d = load_json(path)
        captured = d.get("captured_at") or file_date(path)
        for r in d.get("rows", []) or []:
            ing.put("play_console_windows", {
                "captured_at": captured, "app": r.get("app"), "revenue_usd": r.get("revenue_usd"),
            }, ("captured_at", "app"))


# --------------------------------------------------------------------------- #
# Verificacion y resumen
# --------------------------------------------------------------------------- #

def verify(conn: sqlite3.Connection) -> list[str]:
    errors: list[str] = []
    one = conn.execute("SELECT COUNT(*) FROM play_sales").fetchone()[0]
    charges = conn.execute("SELECT COALESCE(SUM(charges),0) FROM play_monthly").fetchone()[0]
    if one != charges:
        errors.append(f"play_sales={one} != SUM(play_monthly.charges)={charges}")
    hs = conn.execute("SELECT COUNT(*) FROM hotmart_sales").fetchone()[0]
    hc = conn.execute("SELECT COALESCE(SUM(count),0) FROM hotmart_monthly").fetchone()[0]
    if hs != hc:
        errors.append(f"hotmart_sales={hs} != SUM(hotmart_monthly.count)={hc}")
    for table in ("products", "app_metrics_snapshots", "play_sales", "gsc_daily",
                  "ga4_daily", "reach_leads", "keywords", "x_posts"):
        n = conn.execute(f'SELECT COUNT(*) FROM "{table}"').fetchone()[0]
        if n == 0:
            errors.append(f"{table} esta vacia")
    return errors


def summary(conn: sqlite3.Connection) -> str:
    out = []
    out.append("== Filas por tabla ==")
    tables = [r[0] for r in conn.execute(
        "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name")]
    for t in tables:
        n = conn.execute(f'SELECT COUNT(*) FROM "{t}"').fetchone()[0]
        out.append(f"  {t:24s} {n:6d}")
    out.append("\n== Ingresos netos por mes (USD) ==")
    for src, month, net, units in conn.execute(
            "SELECT source, month, ROUND(usd_net,2), units FROM v_monthly_revenue ORDER BY month, source"):
        out.append(f"  {month}  {src:8s} {net:8.2f}  ({units} uds)")
    out.append("\n== Ultimos 28 dias con datos ==")
    last = conn.execute("SELECT MAX(day) FROM ga4_daily").fetchone()[0]
    if last:
        row = conn.execute(
            "SELECT COUNT(*), SUM(sessions), SUM(purchase_clicks), SUM(app_store_clicks) FROM ga4_daily "
            "WHERE day > date(?, '-28 day')", (last,)).fetchone()
        out.append(f"  GA4 hasta {last}: {row[0]} dias, {row[1]} sesiones, {row[2]} clics compra, {row[3]} clics Play")
    return "\n".join(out)


def main() -> int:
    DB.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB)
    conn.executescript(SCHEMA)
    ing = Ingestor(conn)
    ingest_catalog(ing)
    ingest_quarterly(ing)
    ingest_gsc_snapshots(ing)
    ingest_outreach(ing)
    ingest_keywords(ing)
    ingest_reach(ing)
    ingest_x_posts(ing)
    ingest_play_console(ing)

    inserted = sum(v[0] for v in ing.stats.values())
    updated = sum(v[1] for v in ing.stats.values())
    conn.execute(
        "INSERT INTO ingested_runs (run_at, version, sources, rows_inserted, rows_updated) VALUES (?,?,?,?,?)",
        (datetime.now().isoformat(timespec="seconds"), VERSION, ing.sources, inserted, updated))
    conn.commit()

    errors = verify(conn)
    print(f"DB: {DB}")
    print(f"fuentes: {ing.sources} | filas nuevas: {inserted} | filas actualizadas: {updated}")
    for table in sorted(ing.stats):
        if any(ing.stats[table]):
            print(f"  {table:24s} +{ing.stats[table][0]:<5d} ~{ing.stats[table][1]}")
    if errors:
        print("VERIFICACION FALLIDA:")
        for e in errors:
            print("  -", e)
        conn.close()
        return 1
    print("verificacion OK")
    if "--summary" in sys.argv:
        print()
        print(summary(conn))
    conn.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
