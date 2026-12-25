#!/usr/bin/env python3
"""Genera el manifiesto de carga en Hotmart del curso de Magia del Caos.

Lee chaos-course/outline.json y los quizzes (EN/ES) y escribe
chaos-course/hotmart-manifest.json con modulos, lecciones, quizzes y examen final.
Uso: python scripts/content/gen-hotmart-manifest.py
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[2]
COURSE = ROOT / "chaos-course"


def main() -> int:
    outline = json.loads((COURSE / "outline.json").read_text(encoding="utf-8"))
    q_en = json.loads((COURSE / "content" / "en" / "quiz-mc.json").read_text(encoding="utf-8"))
    q_es = json.loads((COURSE / "content" / "es" / "quiz-mc.json").read_text(encoding="utf-8"))
    q_en_by = {q["m"]: q for q in q_en["quizzes"]}
    q_es_by = {q["m"]: q for q in q_es["quizzes"]}

    modules = []
    for m in outline["modules"]:
        modules.append({
            "number": m["number"],
            "id": m["id"],
            "title_en": m["title_en"],
            "title_es": m["title_es"],
            "lessons": [
                {"position": i + 1, "id": les["id"], "slug": les["slug"],
                 "title_en": les["en"], "title_es": les["es"]}
                for i, les in enumerate(m["lessons"])
            ],
            "quiz": {
                "name_en": q_en_by[m["number"]]["name"],
                "name_es": q_es_by[m["number"]]["name"],
                "questions": len(q_en_by[m["number"]]["questions"]),
                "pass_mark": q_en.get("pass_mark", 0.8),
            },
        })
    manifest = {
        "generated_from": ["chaos-course/outline.json", "chaos-course/content/en/quiz-mc.json",
                           "chaos-course/content/es/quiz-mc.json"],
        "product": {
            "title_en": outline["title_en"],
            "title_es": outline["title_es"],
            "language": "bilingual (en + es, native editions)",
            "price_regular_usd": outline["price_usd"]["regular"],
            "price_founding_usd": outline["price_usd"]["founding"],
            "founding_rule": "first 50 sales or 14 days after opening, whichever comes first",
            "certificate": True,
            "affiliate_commission": "60%",
            "category": "Spirituality",
            "guarantee_days": 7,
        },
        "totals": {
            "modules": len(modules),
            "lessons_per_language": sum(len(m["lessons"]) for m in modules),
            "quizzes": len(modules),
            "quiz_questions_per_language": sum(m["quiz"]["questions"] for m in modules),
            "final_exam_questions": len(q_en["final_exam"]["questions"]),
            "final_exam_pass_mark": q_en["final_exam"].get("pass_mark", 0.8),
            "workbook_pdf_pages": outline["content_status"].get("workbook_pdf_pages"),
        },
        "final_exam": {
            "name_en": q_en["final_exam"]["name"],
            "name_es": q_es["final_exam"]["name"],
            "questions": len(q_en["final_exam"]["questions"]),
        },
        "modules": modules,
    }
    out = COURSE / "hotmart-manifest.json"
    out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"ok {out}")
    print(json.dumps(manifest["totals"], ensure_ascii=False))
    assert manifest["totals"]["modules"] == 11
    assert manifest["totals"]["lessons_per_language"] == 52
    assert manifest["totals"]["final_exam_questions"] == 20
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
