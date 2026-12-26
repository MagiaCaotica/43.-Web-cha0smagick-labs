#!/usr/bin/env python3
"""Ingesta datos estructurados de docs (precios, competencia, canales) en la DB.

Uso: python scripts/db/ingest_docs_data.py
Idempotente: crea tablas si faltan y hace upsert por clave natural.
No toca PII. No modifica las tablas de ventas existentes.
"""
from __future__ import annotations
import json
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DB = ROOT / "data" / "cha0smagick.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS app_pricing (
  package TEXT NOT NULL,
  study_date TEXT NOT NULL,
  name TEXT,
  current_price_usd REAL,
  recommended_price_usd REAL,
  action TEXT,
  refund_rate_observed REAL,
  note TEXT,
  status TEXT,
  PRIMARY KEY (package, study_date)
);
CREATE TABLE IF NOT EXISTS competitor_prices (
  category TEXT NOT NULL,
  competitor TEXT NOT NULL,
  model TEXT NOT NULL,
  period TEXT NOT NULL,
  price_usd REAL NOT NULL,
  observed_at TEXT NOT NULL,
  source TEXT,
  PRIMARY KEY (category, competitor, model, period, observed_at)
);
"""

def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    conn = sqlite3.connect(DB)
    conn.executescript(SCHEMA)
    pricing = json.loads((ROOT / "data" / "pricing-study-2026-12-26.json").read_text(encoding="utf-8"))
    date = pricing["study_date"]
    for a in pricing["apps"]:
        conn.execute(
            "INSERT OR REPLACE INTO app_pricing (package, study_date, name, current_price_usd, "
            "recommended_price_usd, action, refund_rate_observed, note, status) VALUES (?,?,?,?,?,?,?,?,?)",
            (a["package"], date, a["name"], a["current_price_usd"], a["recommended_price_usd"],
             a["action"], a["refund_rate_observed"], a.get("note"), pricing["status"]))
    for c in pricing["competitors"]:
        conn.execute(
            "INSERT OR REPLACE INTO competitor_prices (category, competitor, model, period, price_usd, observed_at, source) "
            "VALUES (?,?,?,?,?,?,?)",
            (c["category"], c["competitor"], c["model"], c["period"], c["price_usd"], date, pricing["source"]))
    snaps = json.loads((ROOT / "data" / "channel-snapshots-2026-12-26.json").read_text(encoding="utf-8"))
    for row in snaps["rows"]:
        conn.execute(
            "INSERT OR REPLACE INTO audience_snapshots (captured_at, channel, metric, value) VALUES (?,?,?,?)",
            (snaps["captured_at"], row["channel"], row["metric"], row["value"]))
    conn.commit()
    counts = {t: conn.execute(f"SELECT COUNT(*) FROM {t}").fetchone()[0]
              for t in ("app_pricing", "competitor_prices", "audience_snapshots")}
    print("docs data OK:", counts)
    conn.close()
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
