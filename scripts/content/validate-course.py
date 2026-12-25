#!/usr/bin/env python3
"""Valida el curso de Magia del Caos: outline, lecciones ES/EN y quizzes.

Uso: python scripts/content/validate-course.py
Salida: recuento por modulo, palabras por leccion y errores. Codigo 1 si algo falla.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = Path(__file__).resolve().parents[2]
COURSE = ROOT / "chaos-course"
LANGS = ("en", "es")
TAG_RE = re.compile(r"<[^>]+>")
LESSON_RE = re.compile(r"<!--LESSON:\s*(\d+)-(\d+)\s*\|[^>]*?-->", re.S)


def strip_words(html: str) -> int:
    text = TAG_RE.sub(" ", html)
    return len(re.findall(r"[A-Za-zÀ-ÿ0-9]+", text))


def split_lessons(html: str) -> list[tuple[str, str]]:
    parts = []
    matches = list(LESSON_RE.finditer(html))
    for i, m in enumerate(matches):
        end = matches[i + 1].start() if i + 1 < len(matches) else len(html)
        parts.append((f"{m.group(1)}-{m.group(2)}", html[m.end():end]))
    return parts


def main() -> int:
    errors: list[str] = []
    outline = json.loads((COURSE / "outline.json").read_text(encoding="utf-8"))
    modules = outline["modules"]
    if len(modules) != 11:
        errors.append(f"outline: {len(modules)} modulos, se esperaban 11")
    total_lessons = sum(len(m["lessons"]) for m in modules)
    if total_lessons != 52:
        errors.append(f"outline: {total_lessons} lecciones, se esperaban 52")

    for lang in LANGS:
        folder = COURSE / "content" / lang
        print(f"== {lang.upper()} ==")
        files = sorted(folder.glob("m*.html"))
        for path in files:
            html = path.read_text(encoding="utf-8")
            if "\ufffd" in html:
                errors.append(f"{path.name}: U+FFFD presente")
            mod_num = int(path.stem[1:])
            mod = next((m for m in modules if m["number"] == mod_num), None)
            if mod is None:
                errors.append(f"{path.name}: modulo {mod_num} no esta en outline")
                continue
            lessons = split_lessons(html)
            if len(lessons) != len(mod["lessons"]):
                errors.append(f"{path.name}: {len(lessons)} lecciones, outline dice {len(mod['lessons'])}")
            expected = [f"{mod_num}-{i + 1}" for i in range(len(mod["lessons"]))]
            got = [x[0] for x in lessons]
            if got != expected:
                errors.append(f"{path.name}: numeracion {got} != {expected}")
            counts = [strip_words(body) for _, body in lessons]
            print(f"  {path.name}: {len(lessons)} lecciones, palabras {counts}")
            for (num, _), wc in zip(lessons, counts):
                if wc < 250:
                    errors.append(f"{path.name} leccion {num}: solo {wc} palabras")

        qpath = folder / "quiz-mc.json"
        if qpath.exists():
            data = json.loads(qpath.read_text(encoding="utf-8"))
            for quiz in data.get("quizzes", []):
                qs = quiz.get("questions", [])
                if len(qs) != 10:
                    errors.append(f"{lang} quiz m{quiz.get('m')}: {len(qs)} preguntas != 10")
                dist = [0, 0, 0, 0]
                for i, q in enumerate(qs):
                    if len(q.get("options", [])) != 4:
                        errors.append(f"{lang} quiz m{quiz.get('m')} q{i + 1}: no tiene 4 opciones")
                    a = q.get("answer")
                    if not isinstance(a, int) or not 0 <= a <= 3:
                        errors.append(f"{lang} quiz m{quiz.get('m')} q{i + 1}: answer invalido {a}")
                    else:
                        dist[a] += 1
                    if len(set(q.get("options", []))) != len(q.get("options", [])):
                        errors.append(f"{lang} quiz m{quiz.get('m')} q{i + 1}: opciones duplicadas")
                if min(dist) == 0:
                    errors.append(f"{lang} quiz m{quiz.get('m')}: respuesta correcta no rotada {dist}")
                print(f"  quiz m{quiz.get('m')}: {len(qs)} preguntas, distribucion A/B/C/D {dist}")

            fe = data.get("final_exam")
            if fe:
                fqs = fe.get("questions", [])
                if len(fqs) != 20:
                    errors.append(f"{lang} examen final: {len(fqs)} preguntas != 20")
                dist = [0, 0, 0, 0]
                for i, q in enumerate(fqs):
                    if len(q.get("options", [])) != 4:
                        errors.append(f"{lang} examen final q{i + 1}: no tiene 4 opciones")
                    a = q.get("answer")
                    if not isinstance(a, int) or not 0 <= a <= 3:
                        errors.append(f"{lang} examen final q{i + 1}: answer invalido {a}")
                    else:
                        dist[a] += 1
                    if len(set(q.get("options", []))) != len(q.get("options", [])):
                        errors.append(f"{lang} examen final q{i + 1}: opciones duplicadas")
                if min(dist) == 0:
                    errors.append(f"{lang} examen final: respuesta correcta no rotada {dist}")
                print(f"  examen final: {len(fqs)} preguntas, distribucion A/B/C/D {dist}")

    # Paridad de respuestas EN/ES
    q_en = json.loads((COURSE / "content" / "en" / "quiz-mc.json").read_text(encoding="utf-8"))
    q_es = json.loads((COURSE / "content" / "es" / "quiz-mc.json").read_text(encoding="utf-8"))
    if [x["m"] for x in q_en["quizzes"]] != [x["m"] for x in q_es["quizzes"]]:
        errors.append("quizzes EN/ES no tienen los mismos modulos")
    else:
        for a, b in zip(q_en["quizzes"], q_es["quizzes"]):
            if [q["answer"] for q in a["questions"]] != [q["answer"] for q in b["questions"]]:
                errors.append(f"quiz m{a['m']}: respuestas EN/ES no coinciden")
    fe_en, fe_es = q_en.get("final_exam"), q_es.get("final_exam")
    if (fe_en is None) != (fe_es is None):
        errors.append("final_exam existe en un idioma y no en el otro")
    elif fe_en and [q["answer"] for q in fe_en["questions"]] != [q["answer"] for q in fe_es["questions"]]:
        errors.append("final_exam: respuestas EN/ES no coinciden")

    # Paridad de lecciones EN/ES
    for m in modules:
        en = COURSE / "content" / "en" / f"{m['id']}.html"
        es = COURSE / "content" / "es" / f"{m['id']}.html"
        if en.exists() != es.exists():
            errors.append(f"modulo {m['id']}: existe en un idioma y no en el otro")

    if errors:
        print("\nERRORES:")
        for e in errors:
            print("  -", e)
        return 1
    print("\nOK: curso valido")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
