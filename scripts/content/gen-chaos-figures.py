#!/usr/bin/env python3
"""Genera las figuras SVG base del curso (rueda de sigilos, cuadrado de Saturno,
los siete cuadrados planetarios y la arquitectura del ritual).

Salida: chaos-course/figures/*.svg
Uso: python scripts/content/gen-chaos-figures.py
"""
from __future__ import annotations

import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "chaos-course" / "figures"

STYLE = 'font-family="Arial, Helvetica, sans-serif" fill="#1c1c1c"'


def wheel() -> str:
    cx, cy, r = 240, 240, 170
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 480 480">',
        '<rect width="480" height="480" fill="#ffffff"/>',
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#1c1c1c" stroke-width="2"/>',
        f'<circle cx="{cx}" cy="{cy}" r="{r - 26}" fill="none" stroke="#c9b27a" stroke-width="1" stroke-dasharray="4 6"/>',
    ]
    letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    for i, ch in enumerate(letters):
        ang = math.radians(-90 + i * 360 / 26)
        x = cx + (r - 13) * math.cos(ang)
        y = cy + (r - 13) * math.sin(ang)
        parts.append(f'<text x="{x:.1f}" y="{y:.1f}" {STYLE} font-size="15" font-weight="bold" text-anchor="middle" dominant-baseline="central">{ch}</text>')
    parts.append(f'<text x="{cx}" y="{cy + 4}" {STYLE} font-size="11" text-anchor="middle" fill="#6b6b6b">SIGIL WHEEL</text>')
    parts.append('</svg>')
    return "\n".join(parts)


def saturn() -> str:
    nums = [[4, 9, 2], [3, 5, 7], [8, 1, 6]]
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="420" viewBox="0 0 360 420">',
        '<rect width="360" height="420" fill="#ffffff"/>',
        f'<text x="180" y="34" {STYLE} font-size="17" font-weight="bold" text-anchor="middle">Saturn · 3 × 3 · constant 15</text>',
    ]
    x0, y0, cell = 60, 60, 80
    for r in range(3):
        for c in range(3):
            x, y = x0 + c * cell, y0 + r * cell
            parts.append(f'<rect x="{x}" y="{y}" width="{cell}" height="{cell}" fill="#fbfaf6" stroke="#1c1c1c" stroke-width="1.5"/>')
            parts.append(f'<text x="{x + cell/2}" y="{y + cell/2 + 1}" {STYLE} font-size="26" font-weight="bold" text-anchor="middle" dominant-baseline="central">{nums[r][c]}</text>')
    parts.append(f'<text x="180" y="{y0 + 3*cell + 30}" {STYLE} font-size="11" text-anchor="middle" fill="#6b6b6b">Rows, columns and diagonals all add to 15</text>')
    parts.append('</svg>')
    return "\n".join(parts)


def seven_squares() -> str:
    rows = [("Saturn", "3 × 3", "1–9", "15"), ("Jupiter", "4 × 4", "1–16", "34"),
            ("Mars", "5 × 5", "1–25", "65"), ("Sun", "6 × 6", "1–36", "111"),
            ("Venus", "7 × 7", "1–49", "175"), ("Mercury", "8 × 8", "1–64", "260"),
            ("Moon", "9 × 9", "1–81", "369")]
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="560" height="300" viewBox="0 0 560 300">',
        '<rect width="560" height="300" fill="#ffffff"/>',
        f'<text x="20" y="30" {STYLE} font-size="17" font-weight="bold">The seven planetary squares (Agrippa, 1531/1533)</text>',
    ]
    y = 58
    parts.append(f'<text x="20" y="{y}" {STYLE} font-size="12" font-weight="bold">Planet</text><text x="160" y="{y}" {STYLE} font-size="12" font-weight="bold">Square</text><text x="280" y="{y}" {STYLE} font-size="12" font-weight="bold">Numbers</text><text x="420" y="{y}" {STYLE} font-size="12" font-weight="bold">Constant</text>')
    y += 24
    for p, sq, rng, const in rows:
        parts.append(f'<text x="20" y="{y}" {STYLE} font-size="13">{p}</text>')
        parts.append(f'<text x="160" y="{y}" {STYLE} font-size="13">{sq}</text>')
        parts.append(f'<text x="280" y="{y}" {STYLE} font-size="13">{rng}</text>')
        parts.append(f'<text x="420" y="{y}" {STYLE} font-size="13" font-weight="bold">{const}</text>')
        parts.append(f'<line x1="20" y1="{y + 8}" x2="540" y2="{y + 8}" stroke="#d8d0bc" stroke-width="1"/>')
        y += 30
    parts.append('</svg>')
    return "\n".join(parts)


def ritual() -> str:
    steps = ["1. Preparation", "2. Opening", "3. Entry", "4. Core operation", "5. Release", "6. Closing & record"]
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="780" height="150" viewBox="0 0 780 150">',
        '<rect width="780" height="150" fill="#ffffff"/>',
        f'<text x="20" y="30" {STYLE} font-size="16" font-weight="bold">The six parts of a ritual</text>',
    ]
    w, gap, x = 112, 12, 20
    for i, s in enumerate(steps):
        rect_x = x + i * (w + gap)
        parts.append(f'<rect x="{rect_x}" y="52" width="{w}" height="52" rx="8" fill="#f6f1e4" stroke="#8a6d2f" stroke-width="1.5"/>')
        words = s.split(" ", 1)
        parts.append(f'<text x="{rect_x + w/2}" y="73" {STYLE} font-size="12" font-weight="bold" text-anchor="middle">{words[0]}</text>')
        parts.append(f'<text x="{rect_x + w/2}" y="90" {STYLE} font-size="10.5" text-anchor="middle">{words[1]}</text>')
        if i < len(steps) - 1:
            ax = rect_x + w + 2
            parts.append(f'<path d="M{ax} 78 l8 0 m-3 -4 l3 4 l-3 4" fill="none" stroke="#1c1c1c" stroke-width="1.4"/>')
    parts.append('</svg>')
    return "\n".join(parts)


def gnosis_spectrum() -> str:
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="220" viewBox="0 0 760 220">',
        '<rect width="760" height="220" fill="#ffffff"/>',
        f'<text x="20" y="30" {STYLE} font-size="16" font-weight="bold">The spectrum of attention (gnosis): two routes, same aim</text>',
        '<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#dbe7f0"/><stop offset="1" stop-color="#f3dfc4"/></linearGradient></defs>',
        '<rect x="40" y="80" width="680" height="46" rx="10" fill="url(#g)" stroke="#8a6d2f" stroke-width="1.5"/>',
        f'<text x="80" y="108" {STYLE} font-size="13" font-weight="bold">Inhibitory</text>',
        f'<text x="690" y="108" {STYLE} font-size="13" font-weight="bold" text-anchor="end">Excitatory</text>',
        f'<text x="40" y="160" {STYLE} font-size="11">Slow breath · counting · darkness · fixed point · stillness</text>',
        f'<text x="720" y="160" {STYLE} font-size="11" text-anchor="end">Drumming · dance · chanting · sexual energy (adults)</text>',
        f'<text x="380" y="198" {STYLE} font-size="11" text-anchor="middle" fill="#6b6b6b">Mild, dosed, stoppable at will · 3–10 minutes for beginners · focus 4–7/10</text>',
        '</svg>',
    ]
    return "\n".join(parts)


def servitor_lifecycle() -> str:
    steps = ["1. Design sheet\n(8 fields)", "2. Start\n(one sigil)", "3. Feed\n(fixed time, 30 s)",
             "4. Review\n(expiry date)", "5. Retire\n(3 steps)"]
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="820" height="160" viewBox="0 0 820 160">',
        '<rect width="820" height="160" fill="#ffffff"/>',
        f'<text x="20" y="28" {STYLE} font-size="16" font-weight="bold">Servitor lifecycle: bounded by design</text>',
    ]
    w, gap, x, y = 142, 14, 20, 56
    for i, s in enumerate(steps):
        rx = x + i * (w + gap)
        parts.append(f'<rect x="{rx}" y="{y}" width="{w}" height="70" rx="8" fill="#f6f1e4" stroke="#8a6d2f" stroke-width="1.5"/>')
        lines = s.split("\n")
        for j, line in enumerate(lines):
            parts.append(f'<text x="{rx + w/2}" y="{y + 28 + j*17}" {STYLE} font-size="11" font-weight="{"bold" if j==0 else "normal"}" text-anchor="middle">{line}</text>')
        if i < len(steps) - 1:
            ax = rx + w + 2
            parts.append(f'<path d="M{ax} {y+35} l9 0 m-3 -4 l3 4 l-3 4" fill="none" stroke="#1c1c1c" stroke-width="1.4"/>')
    parts.append('</svg>')
    return "\n".join(parts)


def action_loop() -> str:
    parts = [
        '<svg xmlns="http://www.w3.org/2000/svg" width="620" height="230" viewBox="0 0 620 230">',
        '<rect width="620" height="230" fill="#ffffff"/>',
        f'<text x="20" y="28" {STYLE} font-size="16" font-weight="bold">The core loop: intention → action → review</text>',
    ]
    boxes = [("1. Intention", "observable · agency · deadline", 50), ("2. Action", "when X, I will Y", 235), ("3. Review", "date · metric · verdict", 420)]
    for title, sub, bx in boxes:
        parts.append(f'<rect x="{bx}" y="70" width="150" height="72" rx="10" fill="#f6f1e4" stroke="#8a6d2f" stroke-width="1.5"/>')
        parts.append(f'<text x="{bx+75}" y="100" {STYLE} font-size="13" font-weight="bold" text-anchor="middle">{title}</text>')
        parts.append(f'<text x="{bx+75}" y="122" {STYLE} font-size="10" text-anchor="middle">{sub}</text>')
    parts.append('<path d="M200 106 l30 0 m-8 -5 l8 5 l-8 5" fill="none" stroke="#1c1c1c" stroke-width="1.6"/>')
    parts.append('<path d="M385 106 l30 0 m-8 -5 l8 5 l-8 5" fill="none" stroke="#1c1c1c" stroke-width="1.6"/>')
    parts.append('<path d="M495 142 C495 190, 125 190, 125 142" fill="none" stroke="#8a6d2f" stroke-width="1.6" stroke-dasharray="5 4"/>')
    parts.append(f'<text x="310" y="208" {STYLE} font-size="11" text-anchor="middle" fill="#6b6b6b">change one variable per loop · log before, verdict on the review date</text>')
    parts.append('</svg>')
    return "\n".join(parts)


def _esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def table_fig(title: str, headers: list[str], rows: list[list[str]], width: int = 720,
              col_w: list[int] | None = None, fname_note: str = "") -> str:
    nrows = len(rows) + 1
    h = 70 + nrows * 30 + (24 if fname_note else 10)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{h}" viewBox="0 0 {width} {h}">',
        f'<rect width="{width}" height="{h}" fill="#ffffff"/>',
        f'<text x="20" y="30" {STYLE} font-size="16" font-weight="bold">{_esc(title)}</text>',
    ]
    left, avail = 20, width - 40
    ncol = len(headers)
    if col_w is None:
        col_w = [avail // ncol] * ncol
    y = 50
    x = left
    for i, hd in enumerate(headers):
        parts.append(f'<text x="{x + 6}" y="{y + 18}" {STYLE} font-size="12" font-weight="bold">{_esc(hd)}</text>')
        x += col_w[i]
    parts.append(f'<line x1="{left}" y1="{y + 26}" x2="{left + sum(col_w)}" y2="{y + 26}" stroke="#8a6d2f" stroke-width="1.5"/>')
    y += 30
    for r in rows:
        x = left
        for i, cell in enumerate(r):
            parts.append(f'<text x="{x + 6}" y="{y + 17}" {STYLE} font-size="11">{_esc(cell)}</text>')
            x += col_w[i]
        parts.append(f'<line x1="{left}" y1="{y + 25}" x2="{left + sum(col_w)}" y2="{y + 25}" stroke="#e2dccb" stroke-width="1"/>')
        y += 30
    if fname_note:
        parts.append(f'<text x="20" y="{y + 8}" {STYLE} font-size="10" fill="#6b6b6b">{_esc(fname_note)}</text>')
    parts.append('</svg>')
    return "\n".join(parts)


def flow_fig(title: str, steps: list[str], width: int = 820, height: int = 160) -> str:
    n = len(steps)
    gap = 12
    w = (width - 40 - gap * (n - 1)) / n
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        f'<rect width="{width}" height="{height}" fill="#ffffff"/>',
        f'<text x="20" y="28" {STYLE} font-size="16" font-weight="bold">{_esc(title)}</text>',
    ]
    for i, s in enumerate(steps):
        rx = 20 + i * (w + gap)
        parts.append(f'<rect x="{rx:.1f}" y="56" width="{w:.1f}" height="62" rx="8" fill="#f6f1e4" stroke="#8a6d2f" stroke-width="1.5"/>')
        words = s.split("\n")
        for j, line in enumerate(words):
            parts.append(f'<text x="{rx + w / 2:.1f}" y="{78 + j * 16}" {STYLE} font-size="11" font-weight="{"bold" if j == 0 else "normal"}" text-anchor="middle">{_esc(line)}</text>')
        if i < n - 1:
            ax = rx + w + 2
            parts.append(f'<path d="M{ax:.1f} 87 l8 0 m-3 -4 l3 4 l-3 4" fill="none" stroke="#1c1c1c" stroke-width="1.4"/>')
    parts.append('</svg>')
    return "\n".join(parts)


def list_fig(title: str, items: list[str], width: int = 760, cols: int = 2) -> str:
    per = (len(items) + cols - 1) // cols
    h = 70 + per * 30 + 20
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{h}" viewBox="0 0 {width} {h}">',
        f'<rect width="{width}" height="{h}" fill="#ffffff"/>',
        f'<text x="20" y="30" {STYLE} font-size="16" font-weight="bold">{_esc(title)}</text>',
    ]
    colw = (width - 40) / cols
    for i, it in enumerate(items):
        c = i // per
        r = i % per
        x = 24 + c * colw
        y = 62 + r * 30
        parts.append(f'<text x="{x:.1f}" y="{y}" {STYLE} font-size="11.5">{i + 1}. {_esc(it)}</text>')
    parts.append('</svg>')
    return "\n".join(parts)


def more_figures() -> dict[str, str]:
    figs = {}
    figs["statement-tests.svg"] = flow_fig(
        "The statement of intent: three tests",
        ["1. Observable\nCan a stranger say if it happened by a date?",
         "2. Agency\nIs it about your own action or influence?",
         "3. Ethics & safety\nNo third-party will, no harm, no professional replacement?"])
    figs["letter-reduction.svg"] = table_fig(
        "Classical letter reduction (worked example)",
        ["Step", "Result"],
        [["1. Statement", "I PUBLISH MY FIRST BOOK BEFORE JUNE"],
         ["2. Keep first occurrence of each letter", "I P U B L S H M Y F R T O K E J N (17 letters)"],
         ["3. Combine into one abstract mark", "Overlap, share strokes, simplify until it no longer reads as letters"],
         ["4. Log", "Date, review date, observable criterion (no full sentence on the sigil)"]],
        col_w=[270, 410])
    figs["sigil-construction-methods.svg"] = table_fig(
        "Four construction methods — choose one for ten workings",
        ["Method", "How", "Best for"],
        [["Letter combination", "Reduce and merge letters (Spare, 1913)", "Short statements, free hand"],
         ["Wheel", "Connect letters placed around a circle", "Quick, reproducible"],
         ["Rose", "Letters on petals/spokes; trace a path", "Curved shapes, fixed diagram"],
         ["Kamea", "Letters to numbers on a planetary square", "Number patterns, structure"]],
        col_w=[150, 330, 200])
    figs["planetary-days.svg"] = table_fig(
        "Planetary days (traditional Western astrology)",
        ["Day", "Planet", "Traditional flavour"],
        [["Monday", "Moon", "Reflection, dreams, home"],
         ["Tuesday", "Mars", "Action, courage, cutting away"],
         ["Wednesday", "Mercury", "Study, writing, messages"],
         ["Thursday", "Jupiter", "Growth, opportunity, help"],
         ["Friday", "Venus", "Relationships, art, harmony"],
         ["Saturday", "Saturn", "Structure, limits, endings"],
         ["Sunday", "Sun", "Clarity, identity, visibility"]],
        col_w=[130, 130, 420],
        fname_note="Marker and structure, not a demonstrated cause.")
    figs["planetary-hours.svg"] = flow_fig(
        "Chaldean order of planetary hours (day and night)",
        ["Saturn", "Jupiter", "Mars", "Sun", "Venus", "Mercury", "Moon"])
    figs["ten-failure-modes.svg"] = list_fig(
        "Ten failure modes of sigil work",
        ["Vague statement", "Negation", "Too many aims", "No ordinary action", "Lust for result / checking",
         "No review date or log", "No base rate or control", "Coercion / third party", "Fantasy as evidence", "Changing method every day"])
    figs["charge-cycle.svg"] = flow_fig(
        "The charge: six steps (6–8 minutes for a beginner)",
        ["1. Prepare\nsigil · timer · log", "2. Open\n3 breaths · name · date", "3. Enter\nbreath 3 min or mild rhythm",
         "4. Hold mark\n20–40 seconds", "5. Release\nlook away · 'Done'", "6. Close\nfeet · water · task"])
    figs["servitor-design-sheet.svg"] = table_fig(
        "Servitor design sheet — eight fields",
        ["#", "Field", "Rule"],
        [["1", "Name", "Short, invented, not a real person or spirit"],
         ["2", "Purpose", "One sentence passing the three tests"],
         ["3", "Task list", "1–2 concrete actions of your own"],
         ["4", "Form and mark", "Simple image + one sigil"],
         ["5", "Feeding", "Fixed time, 20–30 s, state the task once"],
         ["6", "Duration / expiry", "7–30 days, written on the sheet"],
         ["7", "Boundaries", "No third parties, health, legal, finance, harm, spying"],
         ["8", "Retirement", "Three steps on the expiry date"]],
        col_w=[40, 170, 470])
    figs["tarot-structure.svg"] = table_fig(
        "Tarot deck structure (standard 78 cards)",
        ["Group", "Cards", "What it can represent"],
        [["Major Arcana", "22", "Big themes, transitions, values"],
         ["Minor: numbered", "40 (4 suits × 10)", "Everyday situations, actions, frictions"],
         ["Minor: court", "16 (4 suits × 4)", "Roles, qualities, people or parts of you"],
         ["Rider-Waite-Smith", "1909", "A. E. Waite and Pamela Colman Smith"]],
        col_w=[200, 180, 300])
    figs["iching-coin-method.svg"] = table_fig(
        "I Ching: three-coin method (heads = 3, tails = 2)",
        ["Sum", "Line", "Name"],
        [["6 (three tails)", "Broken, changing", "Old yin"],
         ["7 (two tails, one head)", "Solid, stable", "Young yang"],
         ["8 (two heads, one tail)", "Broken, stable", "Young yin"],
         ["9 (three heads)", "Solid, changing", "Old yang"]],
        col_w=[250, 220, 210],
        fname_note="Six tosses build the hexagram from the bottom up; 8 trigrams, 64 hexagrams.")
    figs["bias-checklist.svg"] = table_fig(
        "Four biases that inflate a hit rate",
        ["Bias", "What it does", "Countermeasure"],
        [["Confirmation bias", "Notices hits, ignores misses", "Write every prediction; check every one"],
         ["Hindsight bias", "Afterwards it looks predictable", "Write prediction, date and criterion first"],
         ["Base-rate neglect", "Credits ritual for what happens anyway", "Record how often it happens without it"],
         ["Moving goalposts", "Quietly redefines the prediction", "Fix a pass/fail criterion and keep it"]],
        col_w=[180, 240, 260])
    figs["calibration-chart.svg"] = table_fig(
        "Calibration: confidence should match accuracy",
        ["Confidence you state", "Expected hits (of 10)", "If you hit far fewer..."],
        [["50 %", "about 5", "Lower confidence for vague impressions"],
         ["70 %", "about 7", "Check base rates and confounders"],
         ["80 %", "about 8", "Track 20+ predictions before trusting"],
         ["90 %", "about 9", "If it is 5/10, your confidence is off"]],
        col_w=[200, 200, 280],
        fname_note="Evidence-based calibration applies to your own predictions, not to a claim of magic.")
    figs["ethics-five-rules.svg"] = list_fig(
        "Five ethical rules of the course",
        ["Consent — other people have their own will", "No harm — no binding, hurting or controlling",
         "Honesty — label claims (documented / model / evidence / conjecture)", "Competence boundaries — no medical, legal or financial replacement",
         "Exit — anyone may stop at any time; leaving is always allowed"])
    figs["kamea-example.svg"] = table_fig(
        "Kamea example: Saturn 3×3, modern A=1 mapping",
        ["Step", "Value"],
        [["Saturn square", "4 9 2 / 3 5 7 / 8 1 6 (every line = 15)"],
         ["A = 1, C = 3", "Trace from bottom-middle cell (1) to middle-left cell (3)"],
         ["Note", "Latin A=1 on the Hebrew kamea is a modern adaptation, not traditional Hebrew practice"]],
        col_w=[180, 500])
    figs["log-ten-fields.svg"] = list_fig(
        "Practice log — ten fields",
        ["Date and time", "Statement (exact, in quotes)", "Observable result + deadline", "Method", "State (route, minutes, focus 1–10)",
         "Ordinary action taken", "Observed outcome (with dates)", "Confounders", "Review date", "Verdict + one lesson"])
    figs["course-roadmap.svg"] = flow_fig(
        "Course roadmap: 11 modules (0–10), 52 lessons",
        ["0. Start Here\n3", "1. Foundations\n5", "2. Sigils\n6", "3. Gnosis\n6", "4. Charging\n5", "5. Servitors\n5",
         "6. Ritual\n5", "7. Divination\n5", "8. Applied\n4", "9. Evidence\n4", "10. Mastery\n4"], width=1000)
    figs["safety-stop-rules.svg"] = table_fig(
        "Safety: stop rules and crisis protocol",
        ["Sign", "Action"],
        [["Urgency, fear, specialness, sleep loss", "Stop all practice for at least a week"],
         ["Unusual perceptions > 1 day", "Ground: food, water, sleep, daylight, trusted person"],
         ["Distress that persists", "Speak to a doctor or mental-health professional"],
         ["Immediate risk of harm", "Contact local emergency services now"],
         ["Always", "No breath-holding, sleep deprivation, fasting, drugs; no fire without safety"]],
        col_w=[270, 410])
    return {k: v for k, v in figs.items() if v is not None}


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    files = {
        "sigil-wheel.svg": wheel(),
        "saturn-square.svg": saturn(),
        "seven-planetary-squares.svg": seven_squares(),
        "ritual-architecture.svg": ritual(),
        "gnosis-spectrum.svg": gnosis_spectrum(),
        "servitor-lifecycle.svg": servitor_lifecycle(),
        "action-loop.svg": action_loop(),
    }
    files.update(more_figures())
    for name, content in files.items():
        (OUT / name).write_text(content + "\n", encoding="utf-8")
        print("ok", name)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
