#!/usr/bin/env python3
"""Construye el workbook PDF del curso de Magia del Caos (EN y ES) con los modulos
que ya existen en chaos-course/content/<lang>/mNN.html.

Uso: python scripts/build-chaos-course-pdf.py
Salida: chaos-course/output/CHAOS-MAGICK-WORKBOOK-{EN,ES}.pdf
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from bs4 import BeautifulSoup, NavigableString, Tag
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, Frame, KeepTogether, PageBreak, PageBreakIfNotEmpty,
                                PageTemplate, Paragraph, Spacer, Table, TableStyle)
from reportlab.platypus.tableofcontents import TableOfContents

ROOT = Path(__file__).resolve().parents[1]
COURSE = ROOT / "chaos-course"
OUT = COURSE / "output"

GOLD = colors.HexColor("#8a6d2f")
INK = colors.HexColor("#1c1c1c")
MUTED = colors.HexColor("#5a5a5a")
BOX_BG = colors.HexColor("#f6f1e4")
CHECK_BG = colors.HexColor("#eef1f4")
LINE = colors.HexColor("#c9b27a")

FONT = "Helvetica"
FONT_B = "Helvetica-Bold"
FONT_I = "Helvetica-Oblique"
FONT_BI = "Helvetica-BoldOblique"
for name, file in (("Arial", "arial.ttf"), ("Arial-Bold", "arialbd.ttf"),
                   ("Arial-Italic", "ariali.ttf"), ("Arial-BoldItalic", "arialbi.ttf")):
    fp = Path("C:/Windows/Fonts") / file
    if fp.exists():
        try:
            pdfmetrics.registerFont(TTFont(name, str(fp)))
            if name == "Arial":
                FONT = "Arial"
            elif name == "Arial-Bold":
                FONT_B = "Arial-Bold"
            elif name == "Arial-Italic":
                FONT_I = "Arial-Italic"
            else:
                FONT_BI = "Arial-BoldItalic"
        except Exception:
            pass

S = {
    "title": ParagraphStyle("title", fontName=FONT_B, fontSize=30, leading=36, textColor=INK, spaceAfter=10),
    "subtitle": ParagraphStyle("subtitle", fontName=FONT, fontSize=14, leading=20, textColor=MUTED, spaceAfter=6),
    "h1": ParagraphStyle("h1", fontName=FONT_B, fontSize=20, leading=25, textColor=GOLD, spaceBefore=6, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName=FONT_B, fontSize=15, leading=20, textColor=INK, spaceBefore=4, spaceAfter=8),
    "h3": ParagraphStyle("h3", fontName=FONT_B, fontSize=11, leading=15, textColor=INK, spaceBefore=10, spaceAfter=4),
    "h4": ParagraphStyle("h4", fontName=FONT_B, fontSize=9.5, leading=13, textColor=GOLD, spaceAfter=3),
    "body": ParagraphStyle("body", fontName=FONT, fontSize=10, leading=14.5, textColor=INK, spaceAfter=6),
    "bullet": ParagraphStyle("bullet", fontName=FONT, fontSize=10, leading=14.5, textColor=INK,
                             leftIndent=14, bulletIndent=3, spaceAfter=3),
    "small": ParagraphStyle("small", fontName=FONT, fontSize=8.5, leading=11.5, textColor=MUTED, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName=FONT, fontSize=8.6, leading=11.2, textColor=INK),
    "cellh": ParagraphStyle("cellh", fontName=FONT_B, fontSize=8.6, leading=11.2, textColor=colors.white),
    "code": ParagraphStyle("code", fontName="Courier", fontSize=9, leading=12, textColor=INK),
    "quote": ParagraphStyle("quote", fontName=FONT_I, fontSize=9.5, leading=13.5, textColor=INK,
                            leftIndent=14, rightIndent=8, spaceBefore=4, spaceAfter=8),
    "toc0": ParagraphStyle("toc0", fontName=FONT_B, fontSize=11, leading=16, textColor=INK, spaceBefore=8),
    "toc1": ParagraphStyle("toc1", fontName=FONT, fontSize=9.5, leading=13, leftIndent=14, textColor=INK),
}


def inline(node) -> str:
    """Convierte un nodo BeautifulSoup en marcado de Paragraph de reportlab."""
    if isinstance(node, NavigableString):
        return (str(node).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))
    if not isinstance(node, Tag):
        return ""
    name = node.name
    inner = "".join(inline(c) for c in node.children)
    if name in ("strong", "b"):
        return f"<b>{inner}</b>"
    if name in ("em", "i"):
        return f"<i>{inner}</i>"
    if name == "code":
        return f'<font face="Courier">{inner}</font>'
    if name == "br":
        return "<br/>"
    if name == "a":
        return inner
    return inner


def box(text_flowables, bg) -> Table:
    t = Table([[text_flowables]], colWidths=[165 * mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), bg),
        ("BOX", (0, 0), (-1, -1), 0.8, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    t.spaceBefore = 6
    t.spaceAfter = 8
    return t


def table_from_tag(tbl: Tag):
    rows = []
    for tr in tbl.find_all("tr"):
        cells = tr.find_all(["th", "td"])
        if not cells:
            continue
        is_head = all(c.name == "th" for c in cells)
        rows.append([Paragraph(inline(c), S["cellh"] if is_head else S["cell"]) for c in cells])
    if not rows:
        return Spacer(1, 1)
    ncols = max(len(r) for r in rows)
    for r in rows:
        while len(r) < ncols:
            r.append(Paragraph("", S["cell"]))
    avail = 165 * mm
    widths = [avail / ncols] * ncols
    t = Table(rows, colWidths=widths, repeatRows=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), GOLD if len(rows) > 1 else colors.white),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#b9b9b9")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#fbfaf6")]),
    ]))
    return t


def children_flowables(nodes, body_style=None, bind=True):
    out = []
    body_style = body_style or S["body"]
    for ch in nodes:
        if not isinstance(ch, Tag):
            continue
        n = ch.name
        if n == "h2":
            out.append(Paragraph(inline(ch), S["h2"]))
        elif n == "h3":
            out.append(Paragraph(inline(ch), S["h3"]))
        elif n == "h4":
            out.append(Paragraph(inline(ch), S["h4"]))
        elif n == "p":
            out.append(Paragraph(inline(ch), body_style))
        elif n in ("ul", "ol"):
            for i, li in enumerate(ch.find_all("li", recursive=False), 1):
                bullet = "•" if n == "ul" else f"{i}."
                out.append(Paragraph(inline(li), S["bullet"], bulletText=bullet))
            out.append(Spacer(1, 3))
        elif n == "table":
            out.append(table_from_tag(ch))
            out.append(Spacer(1, 7))
        elif n == "pre":
            out.append(Paragraph(ch.get_text().replace(" ", "&nbsp;"), S["code"]))
            out.append(Spacer(1, 6))
        elif n == "blockquote":
            out.append(Paragraph(inline(ch), S["quote"]))
        elif n == "div" and "mission" in (ch.get("class") or []):
            out.append(box(children_flowables(ch.children, S["body"], bind=False), BOX_BG))
            out.append(Spacer(1, 4))
        elif n == "div" and "check" in (ch.get("class") or []):
            out.append(box(children_flowables(ch.children, S["body"], bind=False), CHECK_BG))
            out.append(Spacer(1, 4))
        else:
            out.extend(children_flowables(ch.children, body_style, bind=bind))
    while out and isinstance(out[-1], Spacer):
        out.pop()
    if not bind:
        return out
    # keep a heading with the block that follows so no heading is left alone at a page bottom
    bound = []
    i = 0
    while i < len(out):
        f = out[i]
        if (isinstance(f, Paragraph) and f.style.name in ("h2", "h3", "h4")
                and i + 1 < len(out)):
            bound.append(KeepTogether([f, out[i + 1]]))
            i += 2
        else:
            bound.append(f)
            i += 1
    return bound


class Doc(BaseDocTemplate):
    def __init__(self, filename, title, **kw):
        super().__init__(filename, pagesize=A4, leftMargin=22 * mm, rightMargin=22 * mm,
                         topMargin=20 * mm, bottomMargin=20 * mm, title=title, author="Cha0smagick Labs", **kw)
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="normal")
        self.addPageTemplates([PageTemplate(id="main", frames=[frame], onPage=self._footer)])

    def _footer(self, canv, doc):
        canv.saveState()
        canv.setFont(FONT, 7.5)
        canv.setFillColor(MUTED)
        canv.drawString(22 * mm, 11 * mm, doc.title)
        canv.drawRightString(A4[0] - 22 * mm, 11 * mm, str(canv.getPageNumber()))
        canv.setStrokeColor(LINE)
        canv.setLineWidth(0.4)
        canv.line(22 * mm, 14 * mm, A4[0] - 22 * mm, 14 * mm)
        canv.restoreState()

    def afterFlowable(self, flowable):
        level = getattr(flowable, "_toc_level", None)
        if level is None:
            return
        text = flowable.getPlainText()
        key = f"toc-{self.seq.nextf('toc')}"
        self.canv.bookmarkPage(key)
        self.canv.addOutlineEntry(text, key, level=level, closed=False)
        self.notify("TOCEntry", (level, text, self.page, key))


def build(lang: str, outline: dict) -> Path:
    folder = COURSE / "content" / lang
    mods = []
    for m in outline["modules"]:
        p = folder / f"{m['id']}.html"
        if p.exists():
            mods.append((m, p.read_text(encoding="utf-8")))
    en = lang == "en"
    title = outline["title_en"] if en else outline["title_es"]
    label = "English edition" if en else "Edición en español"
    OUT.mkdir(exist_ok=True)
    out_path = OUT / f"CHAOS-MAGICK-WORKBOOK-{lang.upper()}.pdf"
    doc = Doc(str(out_path), f"{title} — Workbook ({lang.upper()})")
    story = []

    # Portada
    story.append(Spacer(1, 70 * mm))
    story.append(Paragraph(title, S["title"]))
    story.append(Paragraph(("Workbook and practice manual" if en else "Cuaderno de trabajo y manual de práctica"), S["subtitle"]))
    story.append(Paragraph(label, S["subtitle"]))
    story.append(Spacer(1, 12 * mm))
    story.append(Paragraph(
        ("Complete edition — 11 modules, 52 lessons, 11 quizzes and a final exam."
         if en else "Edición completa — 11 módulos, 52 lecciones, 11 cuestionarios y un examen final."),
        S["small"]))
    story.append(Paragraph("Cha0smagick Labs · cha0smagicklabs.com", S["small"]))
    story.append(PageBreak())

    # Indice
    toc = TableOfContents()
    toc.levelStyles = [S["toc0"], S["toc1"]]
    story.append(Paragraph("Contents" if en else "Índice", S["h1"]))
    story.append(toc)
    story.append(PageBreak())

    # Como usar
    story.append(Paragraph("How to use this workbook" if en else "Cómo usar este cuaderno", S["h1"]))
    intro = (
        "This workbook follows the online course lesson by lesson. Every lesson has a short reading, a practice box and a self-check. Print it, write in it, and keep the ten-field log from Lesson 0-2 on a separate page or notebook. The labels used throughout are: documented, operational model, evidence and declared conjecture. Nothing in this course promises that a ritual changes the physical world; the effects taught are on attention, commitment and behaviour."
        if en else
        "Este cuaderno sigue el curso online lección por lección. Cada lección tiene una lectura breve, un recuadro de práctica y un autochequeo. Imprímelo, escribe en él y lleva el diario de diez campos de la lección 0-2 en una página o cuaderno aparte. Las etiquetas que se usan son: documentado, modelo operativo, evidencia y conjetura declarada. Nada de este curso promete que un ritual cambie el mundo físico; los efectos que enseña son sobre atención, compromiso y conducta."
    )
    story.append(Paragraph(intro, S["body"]))
    story.append(Spacer(1, 4))
    story.append(Paragraph(
        ("Safety first: if you have a psychiatric condition, are in crisis or take medication, read Lesson 0-3 and talk to a clinician before intense attention practices. Never use breath-holding, sleep deprivation, fasting, drugs or fire where it is unsafe."
         if en else
         "Seguridad primero: si tienes una condición psiquiátrica, estás en crisis o tomas medicación, lee la lección 0-3 y habla con un clínico antes de prácticas intensas de atención. No uses nunca retención de aire, privación de sueño, ayuno, drogas ni fuego donde no sea seguro."),
        S["small"]))

    # Modulos
    for m, html in mods:
        num = m["number"]
        mtitle = m["title_en"] if en else m["title_es"]
        story.append(PageBreakIfNotEmpty())
        h = Paragraph(f"{'Module' if en else 'Módulo'} {num} — {mtitle}", S["h1"])
        h._toc_level = 0
        story.append(h)
        story.append(Spacer(1, 3))
        story.append(Paragraph(
            f"{len(m['lessons'])} {'lessons' if en else 'lecciones'} · {'quiz' if en else 'cuestionario'}: "
            f"{m['quiz']} {'questions' if en else 'preguntas'}", S["small"]))
        story.append(Spacer(1, 8))

        # separar lecciones por marcador
        parts = re.split(r"<!--LESSON:\s*[\d\-]+\s*\|[^>]*?-->", html)
        bodies = [p for p in parts if p.strip()]
        for i, (les, body) in enumerate(zip(m["lessons"], bodies)):
            soup = BeautifulSoup(body, "html.parser")
            # titulo de leccion propio
            ltitle = les["en"] if en else les["es"]
            if i > 0:
                story.append(PageBreakIfNotEmpty())
            lh = Paragraph(f"{num}-{i + 1}. {ltitle}", S["h2"])
            lh._toc_level = 1
            story.append(lh)
            # el titulo de leccion ya va en el encabezado; quitar el primer h2 del cuerpo
            first_h2 = soup.find("h2")
            if first_h2 is not None:
                first_h2.decompose()
            story.extend(children_flowables(soup.children))

    doc.multiBuild(story)
    print(f"{out_path} ({doc.page} paginas)")
    return out_path


def main() -> int:
    outline = json.loads((COURSE / "outline.json").read_text(encoding="utf-8"))
    for lang in ("en", "es"):
        build(lang, outline)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
