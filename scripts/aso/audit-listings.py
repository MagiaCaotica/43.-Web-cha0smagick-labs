#!/usr/bin/env python3
"""Audita _play-listings.json contra los limites de Google Play.

Uso: python scripts/aso/audit-listings.py
Comprueba: 12 apps, titulo <= 30, descripcion corta <= 80, descripcion larga <= 4000,
y que cada app tenga al menos en-US y es-ES.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[2]


def main() -> int:
    apps = json.loads((ROOT / "_play-listings.json").read_text(encoding="utf-8"))
    problems = []
    for app in apps:
        listings = app.get("listings", [])
        langs = {l.get("lang") for l in listings}
        for need in ("en-US", "es-ES"):
            if need not in langs:
                problems.append(f"{app['pkg']}: falta {need}")
        for l in listings:
            t, s, f = l.get("title", ""), l.get("short", ""), l.get("full", "")
            if len(t) > 30:
                problems.append(f"{app['pkg']} {l.get('lang')}: titulo {len(t)}/30")
            if len(s) > 80:
                problems.append(f"{app['pkg']} {l.get('lang')}: short {len(s)}/80")
            if len(f) > 4000:
                problems.append(f"{app['pkg']} {l.get('lang')}: full {len(f)}/4000")
    print(f"apps: {len(apps)} | problemas: {len(problems)}")
    for p in problems:
        print(" -", p)
    if len(apps) != 12:
        print("AVISO: se esperaban 12 apps")
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
