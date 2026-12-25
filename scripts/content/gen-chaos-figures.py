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
    for name, content in files.items():
        (OUT / name).write_text(content + "\n", encoding="utf-8")
        print("ok", name)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
