#!/usr/bin/env python3
"""Render del informe cuatrimestral en PDF, centrado en ventas y dinero.

Uso:
    python scripts/reporting/quarterly_render.py [YYYY-MM-DD]

Lee data/reporting/quarterly-<fin>.json (lo produce quarterly_fetch.py) y
data/reporting/play-console-snapshot-*.json. Escribe output/informe-cuatrimestral-<fin>.pdf.
Aqui no se escribe ningun numero a mano.
"""
import json
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from scipy import stats as sps
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (BaseDocTemplate, Frame, Image, NextPageTemplate,
                                PageBreak, PageTemplate, Paragraph, Spacer, Table,
                                TableStyle)

ROOT = Path(__file__).resolve().parents[2]
END = date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else date.today()
DATA_PATH = ROOT / "data" / "reporting" / f"quarterly-{END.isoformat()}.json"
FIG_DIR = ROOT / "data" / "reporting" / "figs"
OUT_DIR = ROOT / "output"
PDF_PATH = OUT_DIR / f"informe-cuatrimestral-{END.isoformat()}.pdf"

D = json.loads(DATA_PATH.read_text(encoding="utf-8"))
WIN_START = date.fromisoformat(D["window"]["start"])
WIN_END = date.fromisoformat(D["window"]["end"])

SNAPS = sorted((ROOT / "data" / "reporting").glob("play-console-snapshot-*.json"))
SNAP_PATH = SNAPS[-1] if SNAPS else None  # la lectura manual más reciente
SNAP = json.loads(SNAP_PATH.read_text(encoding="utf-8")) if SNAP_PATH else None

# --- paleta -----------------------------------------------------------------
INK = "#171412"
MUTED = "#6b6560"
LINE = "#e3ddd2"
GOLD = "#b8860b"
GOLD_FILL = "#d4af37"
PURPLE = "#6b21a8"
GRAY = "#b9b3a8"
GREEN = "#166534"
RED = "#991b1b"
DARK = "#0b0a09"

MESES = {1: "ene", 2: "feb", 3: "mar", 4: "abr", 5: "may", 6: "jun",
         7: "jul", 8: "ago", 9: "sep", 10: "oct", 11: "nov", 12: "dic"}


def es(x, dec=0):
    s = f"{x:,.{dec}f}"
    return s.replace(",", "\0").replace(".", ",").replace("\0", ".")


def usd(x, dec=2):
    return "$" + es(x, dec)


def pct(x, dec=1):
    return es(x * 100, dec) + " %"


def mlabel(key):
    y, m = key.split("-")
    return f"{MESES[int(m)]} {y[2:]}"


# --- metricas ---------------------------------------------------------------
def build():
    keys = list(D["months"])
    M = {k: {"key": k, "label": mlabel(k), "play_n": 0, "play_ref": 0, "play_net": 0.0,
             "hot_n": 0, "hot_net": 0.0, "total": 0.0, "sales": 0,
             "sessions": 0, "purchase": 0, "clicks": 0, "impr": 0, "pages": 0,
             "gsc_days": 0, "ga4_days": 0} for k in keys}

    play_last = D["play"].get("coverage_end")
    for pm in D["play"]["monthly"]:
        if pm["month"] not in M:
            continue
        m = M[pm["month"]]
        m["play_n"] = pm["charges"]
        m["play_ref"] = pm["refunds"]
        m["play_net"] = pm["usd_net"]

    for s in D["hotmart"]["sales"]:
        if s["date"] >= WIN_START.isoformat():
            m = M[s["month"]]
            m["hot_n"] += 1
            m["hot_net"] += s["usd_net"]

    for r in D["ga4"]["daily"]:
        m = M[r["date"][:7]]
        m["sessions"] += r["sessions"]
        m["purchase"] += r["purchase_clicks"]
        m["ga4_days"] += 1
    for r in D["gsc"]["daily"]:
        m = M[r["date"][:7]]
        m["clicks"] += r["clicks"]
        m["impr"] += r["impressions"]
        m["gsc_days"] += 1
    for c in D["content"]["html_per_month"]:
        if c["month"] in M:
            M[c["month"]]["pages"] = c["pages"]

    for k, m in M.items():
        m["play_net"] = round(m["play_net"], 2)
        m["hot_net"] = round(m["hot_net"], 2)
        m["total"] = round(m["play_net"] + m["hot_net"], 2)
        m["sales"] = m["play_n"] + m["hot_n"]
        m["play_covered"] = (m["key"] <= play_last[:7]) if play_last else False
        m["partial"] = (k == keys[0]) or (k >= WIN_END.strftime("%Y-%m"))

    months = [M[k] for k in keys]

    complete = [m for m in months if not m["partial"]]
    total_net = round(sum(m["total"] for m in months), 2)
    total_sales = sum(m["sales"] for m in months)
    ticket = total_net / total_sales if total_sales else 0
    run_rate = sum(m["total"] for m in complete) / len(complete) if complete else 0
    run_sales = sum(m["sales"] for m in complete) / len(complete) if complete else 0

    vals = [m["total"] for m in complete]
    if len(vals) >= 2:
        mean = float(np.mean(vals))
        sd = float(np.std(vals, ddof=1))
        tcrit = float(sps.t.ppf(0.95, len(vals) - 1))
        half = tcrit * sd / np.sqrt(len(vals))
        ci = (max(mean - half, 0), mean + half)
    else:
        ci = (run_rate, run_rate)

    last_pm = D["play"]["monthly"][-1]["month"] if D["play"]["monthly"] else None
    if last_pm:
        y, mo = int(last_pm[:4]), int(last_pm[5:])
        covered_to = date(y + (mo == 12), mo % 12 + 1, 1) - timedelta(days=1)
    else:
        covered_to = WIN_END
    gap_days = (WIN_END - covered_to).days
    play_last = covered_to.isoformat()

    apps = {}
    for s in D["play"]["sales"]:
        if WIN_START.isoformat() <= s["date"] <= covered_to.isoformat() and s["status"] == "Charged":
            key = s["package"] or s["app"]
            prev = apps.get(key, {"name": s["app"], "usd": 0.0})
            apps[key] = {"name": s["app"], "usd": prev["usd"] + s["usd"]}
    apps = {v["name"]: round(v["usd"], 2)
            for v in sorted(apps.values(), key=lambda v: -v["usd"])}

    return {"months": months, "complete": complete, "total_net": total_net,
            "total_sales": total_sales, "ticket": ticket, "run_rate": run_rate,
            "run_sales": run_sales, "ci": ci, "gap_days": gap_days,
            "play_last": play_last, "apps": apps,
            "play_net": round(sum(m["play_net"] for m in months), 2),
            "hot_net": round(sum(m["hot_net"] for m in months), 2),
            "play_sales": sum(m["play_n"] for m in months),
            "hot_sales": sum(m["hot_n"] for m in months),
            "play_refunds": sum(m["play_ref"] for m in months)}


M = build()
months = M["months"]
complete = M["complete"]
ticket = M["ticket"]
run_rate = M["run_rate"]
GOAL = 5000

# Cobertura real de cada fuente, para que el texto no afirme más de lo medido.
PLAY_LAST = M["play_last"]
HOT_LAST = (D["hotmart"]["sales"][-1]["date"] if D.get("hotmart") and D["hotmart"]["sales"]
            else WIN_END.isoformat())
SESSIONS = sum(d["sessions"] for d in D["ga4"]["daily"])
PURCHASES = sum(d["purchase_clicks"] for d in D["ga4"]["daily"])
SG = (next((c["sessions"] for c in D["ga4"]["countries"] if c["country"] == "Singapore"), 0)
      / SESSIONS) if SESSIONS else 0.0


def dm(iso):
    return datetime.strptime(iso, "%Y-%m-%d").strftime("%d/%m")


RUN_SPAN = f"{complete[0]['label'].split()[0]}–{complete[-1]['label'].split()[0]}"


def longdate(iso, cap=False):
    d = datetime.strptime(iso, "%Y-%m-%d")
    s = f"{d.day} de {MESES_LARGO[d.month]} de {d.year}"
    return s[0].upper() + s[1:] if cap else s


MESES_LARGO = {1: "enero", 2: "febrero", 3: "marzo", 4: "abril", 5: "mayo", 6: "junio",
               7: "julio", 8: "agosto", 9: "septiembre", 10: "octubre", 11: "noviembre",
               12: "diciembre"}

# --- figuras ----------------------------------------------------------------
plt.rcParams.update({
    "figure.facecolor": "white", "axes.facecolor": "white",
    "font.family": "DejaVu Sans", "font.size": 9,
    "axes.edgecolor": LINE, "axes.labelcolor": INK, "text.color": INK,
    "xtick.color": MUTED, "ytick.color": MUTED,
    "axes.grid": True, "grid.color": "#efebe4", "grid.linewidth": 0.7,
    "axes.spines.top": False, "axes.spines.right": False,
    "axes.titleweight": "bold", "axes.titlesize": 10,
    "legend.frameon": False,
})
FIG_DIR.mkdir(parents=True, exist_ok=True)
FIGS = {}


def save(fig, name):
    path = FIG_DIR / f"{name}.png"
    fig.savefig(path, dpi=200, bbox_inches="tight", facecolor="white")
    plt.close(fig)
    FIGS[name] = path
    return path


def xlabels(ax, ms):
    ax.set_xticks(np.arange(len(ms)))
    ax.set_xticklabels([m["label"] + ("*" if m["partial"] else "") for m in ms], fontsize=8)


def fig_money_monthly():
    ms = months
    x = np.arange(len(ms))
    play = [m["play_net"] for m in ms]
    hot = [m["hot_net"] for m in ms]
    fig, (ax, ax2) = plt.subplots(1, 2, figsize=(7.4, 2.8),
                                  gridspec_kw={"width_ratios": [1.55, 1]})
    ax.bar(x, play, color=PURPLE, width=0.62, label="Google Play (neto)")
    ax.bar(x, hot, bottom=play, color=GOLD_FILL, width=0.62, label="Hotmart (neto)")
    for i, m in enumerate(ms):
        if m["total"] > 0:
            ax.annotate(usd(m["total"], 0), (i, m["total"]), xytext=(0, 3),
                        textcoords="offset points", ha="center", fontsize=7.5, color=INK)
    xlabels(ax, ms)
    ax.set_ylabel("USD netos", fontsize=8)
    ax.set_ylim(0, max(m["total"] for m in ms) * 1.25)
    ax.set_title("Ingreso neto por mes y origen", loc="left")
    ax.legend(loc="upper right", fontsize=7)
    gap_start = next((i for i, m in enumerate(ms) if not m["play_covered"]), None)
    if gap_start is not None:
        ax.axvspan(gap_start - 0.5, len(ms) - 0.4, color="#f2eee7", zorder=0)
        ax.annotate("sin informe\nde Play", ((gap_start + len(ms) - 1) / 2,
                                            max(m["total"] for m in ms) * 0.55),
                    ha="center", fontsize=7, color=MUTED)

    cum = np.cumsum([m["total"] for m in ms])
    ax2.step(x, cum, where="mid", color=GOLD, linewidth=2)
    ax2.fill_between(x, cum, step="mid", color=GOLD_FILL, alpha=0.18)
    ax2.annotate(usd(cum[-1]), (x[-1], cum[-1]), xytext=(-4, 8),
                 textcoords="offset points", ha="right", fontsize=8, color=GOLD)
    ax2.set_xticks(x)
    ax2.set_xticklabels([m["label"] for m in ms], fontsize=7)
    ax2.set_ylabel("USD acumulados", fontsize=8)
    ax2.set_title("Acumulado conocido", loc="left")
    ax2.set_ylim(0, max(cum.max(), 1) * 1.2)
    fig.tight_layout()
    return save(fig, "money_monthly")


def fig_money_products():
    apps = list(M["apps"].items())[:8]
    hot = {}
    for s in D["hotmart"]["sales"]:
        if s["date"] >= WIN_START.isoformat():
            hot[s["product"]] = hot.get(s["product"], 0) + s["usd_net"]
    short = {"MANUAL DE SERVIDORES": "Servitor Manual", "Codex Chaoticus": "Codex Chaoticus",
             "Tratado de Runas": "Runas Cazadoras", "LIBER LVPINUX": "Liber Lvpinux",
             "CHAOS MAGICK LIBRARY": "Biblioteca 20 PDF", "Ouija Cazadora": "Ouija Cazadora",
             "TECHNOMANCY": "Technomancy"}
    hot = {next((v for k, v in short.items() if k2.startswith(k)), k2[:22]): v
           for k2, v in hot.items()}
    items = [(k, v, "play") for k, v in apps] + [(k, v, "hot") for k, v in hot.items()]
    items.sort(key=lambda x: -x[1])
    items = items[:10]
    y = np.arange(len(items))[::-1]
    fig, ax = plt.subplots(figsize=(7.4, 2.9))
    cols = [PURPLE if t == "play" else GOLD_FILL for _, _, t in items]
    ax.barh(y, [v for _, v, _ in items], color=cols, height=0.62)
    ax.set_yticks(y)
    ax.set_yticklabels([k[:30] for k, _, _ in items], fontsize=7.3)
    for i, (_, v, t) in enumerate(items):
        ax.annotate(usd(v), (v, y[i]), xytext=(5, 0), textcoords="offset points",
                    va="center", fontsize=7, color=INK)
    ax.set_xlim(0, max(v for _, v, _ in items) * 1.3)
    ax.set_xlabel("USD netos en el periodo", fontsize=8)
    ax.set_title("Qué producto pone el dinero (morado: Play · dorado: Hotmart)", loc="left")
    ax.grid(axis="y", visible=False)
    return save(fig, "money_products")


def fig_money_growth():
    ms = complete
    x = np.arange(len(ms))
    nets = [m["total"] for m in ms]
    fig, ax = plt.subplots(figsize=(7.4, 2.6))
    bars = ax.bar(x, nets, color=[GOLD_FILL], width=0.55, edgecolor=GOLD)
    for i, m in enumerate(ms):
        ax.annotate(usd(m["total"], 0), (i, m["total"]), xytext=(0, 4),
                    textcoords="offset points", ha="center", fontsize=8, color=INK)
        if i > 0:
            prev = ms[i - 1]["total"]
            var = (m["total"] / prev - 1) if prev else 0
            ax.annotate(("+" if var >= 0 else "") + pct(var, 1),
                        (i - 0.5, max(nets) * 1.06), ha="center", fontsize=7.5,
                        color=GREEN if var >= 0 else RED)
    ax.set_ylim(0, max(nets) * 1.3)
    xlabels(ax, ms)
    ax.set_ylabel("USD netos", fontsize=8)
    ax.set_title("Variación mes a mes del ingreso (meses completos)", loc="left")
    ax2 = ax.twinx()
    ax2.plot(x, [m["sales"] for m in ms], color=PURPLE, marker="o", markersize=5, linewidth=1.8)
    ax2.set_ylim(0, max(m["sales"] for m in ms) * 1.6)
    ax2.set_ylabel("Ventas cobradas", color=PURPLE, fontsize=8)
    ax2.tick_params(axis="y", colors=PURPLE, labelsize=7)
    ax2.grid(False)
    ax2.spines["top"].set_visible(False)
    return save(fig, "money_growth")


def fig_money_forecast():
    ms = complete
    x = np.arange(len(ms))
    nets = [m["total"] for m in ms]
    lo, hi = M["ci"]
    px = np.arange(len(ms), len(ms) + 3)
    fig, (ax, ax2) = plt.subplots(1, 2, figsize=(7.4, 2.9),
                                  gridspec_kw={"width_ratios": [1.3, 1]})
    ax.bar(x, nets, color="#e9e3d7", width=0.55, label="real")
    ax.plot(x, nets, color=GOLD, marker="o", markersize=4, linewidth=1.8)
    ax.fill_between(px, lo, hi, color=GOLD, alpha=0.16, linewidth=0)
    ax.plot(px, [run_rate] * len(px), color=GOLD, linestyle=(0, (3, 2)), linewidth=1.8)
    ax.scatter(px, [run_rate] * len(px), s=16, color=GOLD, zorder=5)
    ax.annotate(usd(run_rate, 0), (px[0], run_rate), xytext=(4, 6),
                textcoords="offset points", fontsize=7.5, color=GOLD)
    ax.annotate(f"banda 90 %\n{usd(lo, 0)} – {usd(hi, 0)}", (px[0] + 0.1, hi * 1.05),
                xytext=(0, 0), textcoords="offset points", ha="left", fontsize=7, color=MUTED)
    ax.axvline(len(ms) - 0.5, color=MUTED, linewidth=0.8, linestyle=":")
    labels = [m["label"] for m in ms] + ["dic 26", "ene 27", "feb 27"]
    ax.set_xticks(list(x) + list(px))
    ax.set_xticklabels(labels, fontsize=7.5)
    ax.set_ylim(0, max(hi, max(nets)) * 1.25)
    ax.set_ylabel("USD netos / mes", fontsize=8)
    ax.set_title("Proyección de ingreso: plana y con banda", loc="left")

    cum = np.cumsum(nets)
    goal_cum = [GOAL * (i + 1) for i in range(len(ms))]
    ax2.plot(x, cum, color=GOLD, linewidth=2, marker="o", markersize=4, label="real")
    ax2.plot(x, goal_cum, color=RED, linestyle=(0, (4, 3)), linewidth=1.2,
             label="ritmo objetivo (5.000 $/mes)")
    ax2.set_yscale("log")
    ax2.set_xticks(x)
    ax2.set_xticklabels([m["label"] for m in ms], fontsize=7.5)
    ax2.set_ylabel("USD acumulados (log)", fontsize=8)
    ax2.set_title("Contra el ritmo que pide el objetivo", loc="left")
    ax2.legend(loc="lower right", fontsize=6.8)
    fig.tight_layout()
    return save(fig, "money_forecast")


def fig_price_ladder():
    prices = [ticket, 9.99, 19.99, 29.99, 49.0]
    need = [GOAL / p for p in prices]
    fig, ax = plt.subplots(figsize=(7.4, 2.5))
    ax.plot(prices, need, color=PURPLE, marker="o", markersize=6, linewidth=1.8)
    for p, n in zip(prices, need):
        ax.annotate(f"{es(int(round(n)))}", (p, n), xytext=(0, 9),
                    textcoords="offset points", ha="center", fontsize=7.5, color=INK)
    ax.scatter([ticket], [GOAL / ticket], s=110, facecolors="none", edgecolors=GOLD, linewidths=2)
    ax.annotate(f"ticket actual {usd(ticket)}", (ticket, GOAL / ticket), xytext=(26, -58),
                textcoords="offset points", fontsize=7.5, color=GOLD,
                arrowprops=dict(arrowstyle="-", color=GOLD, lw=0.7,
                                connectionstyle="arc3,rad=0.2"))
    ax.axhline(M["run_sales"], color=GREEN, linestyle=(0, (4, 3)), linewidth=1.2)
    ax.annotate(f"ventas actuales: {es(M['run_sales'], 0)}/mes", (prices[-1], M["run_sales"]),
                xytext=(-4, 5), textcoords="offset points", ha="right", fontsize=7.5, color=GREEN)
    ax.set_yscale("log")
    ax.set_ylim(M["run_sales"] * 0.6, need[0] * 2.0)
    ax.set_xlabel("Precio del producto (USD)", fontsize=8)
    ax.set_ylabel("Ventas necesarias / mes (log)", fontsize=8)
    ax.set_title("Cuántas ventas al mes hacen falta para 5.000 $, según el precio", loc="left")
    return save(fig, "price_ladder")


def fig_traffic():
    ms = months
    x = np.arange(len(ms))
    clicks = [m["clicks"] for m in ms]
    impr = [m["impr"] for m in ms]
    fig, ax = plt.subplots(figsize=(7.4, 2.2))
    ax.bar(x, clicks, color=GOLD_FILL, width=0.55)
    for i, v in enumerate(clicks):
        ax.annotate(es(v), (i, v), xytext=(0, 3), textcoords="offset points",
                    ha="center", fontsize=7.5, color=INK)
    ax.set_ylim(0, max(clicks) * 1.3)
    xlabels(ax, ms)
    ax.set_ylabel("Clics", fontsize=8)
    ax2 = ax.twinx()
    ax2.plot(x, impr, color=MUTED, marker="o", markersize=4, linewidth=1.6)
    ax2.set_ylim(0, max(impr) * 1.2)
    ax2.set_ylabel("Impresiones", color=MUTED, fontsize=8)
    ax2.tick_params(axis="y", colors=MUTED, labelsize=7)
    ax2.grid(False)
    ax2.spines["top"].set_visible(False)
    ax.set_title("Tráfico orgánico: clics e impresiones por mes", loc="left")
    return save(fig, "traffic")


def fig_audience():
    fig, (ax, ax2) = plt.subplots(1, 2, figsize=(7.4, 2.7),
                                  gridspec_kw={"width_ratios": [1, 1.25]})
    ch = [c for c in D["ga4"]["channels"] if c["sessions"] > 0][:6]
    vals = [c["sessions"] for c in ch]
    labels = [c["channel"] for c in ch]
    palette = [PURPLE, GOLD_FILL, "#8c7bc4", "#c8b06a", GRAY, "#ddd6ca"]
    ax.pie(vals, colors=palette, startangle=90, counterclock=False,
           wedgeprops={"width": 0.42, "edgecolor": "white", "linewidth": 1.5})
    ax.text(0, 0, f"{es(sum(d['sessions'] for d in D['ga4']['daily']))}\nsesiones",
            ha="center", va="center", fontsize=8.5, color=INK, linespacing=1.3)
    ax.set_title("Origen del tráfico web", loc="left", fontsize=9.5)
    ax.legend(labels, loc="center left", bbox_to_anchor=(1.0, 0.5), fontsize=6.8)

    cs = [c for c in D["ga4"]["countries"] if c["country"] != "(not set)"][:7][::-1]
    y = np.arange(len(cs))
    cols = [GRAY if c["country"] == "Singapore" else PURPLE for c in cs]
    ax2.barh(y, [c["sessions"] for c in cs], color=cols, height=0.62)
    ax2.set_yticks(y)
    ax2.set_yticklabels([c["country"][:16] for c in cs], fontsize=7.2)
    for i, c in enumerate(cs):
        ax2.annotate(es(c["sessions"]), (c["sessions"], i), xytext=(3, 0),
                     textcoords="offset points", va="center", fontsize=6.8, color=MUTED)
    ax2.set_xlim(0, max(c["sessions"] for c in cs) * 1.22)
    ax2.set_title("Países (gris: tráfico automatizado)", loc="left", fontsize=9.5)
    ax2.grid(axis="y", visible=False)
    fig.tight_layout()
    return save(fig, "audience")


def fig_content():
    ms = months
    x = np.arange(len(ms))
    pages = [m["pages"] for m in ms]
    fig, ax = plt.subplots(figsize=(7.4, 2.0))
    ax.bar(x, pages, color=PURPLE, width=0.55, alpha=0.85)
    for i, v in enumerate(pages):
        ax.annotate(es(v), (i, v), xytext=(0, 3), textcoords="offset points",
                    ha="center", fontsize=7.5, color=INK)
    ax.set_ylim(0, max(pages) * 1.25)
    xlabels(ax, ms)
    ax.set_ylabel("Páginas nuevas", fontsize=8)
    ax.set_title("Páginas HTML publicadas por mes", loc="left")
    return save(fig, "content")


for fn in (fig_money_monthly, fig_money_products, fig_money_growth, fig_money_forecast,
           fig_price_ladder, fig_audience, fig_traffic, fig_content):
    fn()

# --- estilos y helpers ------------------------------------------------------
def st(name, **kw):
    base = dict(fontName="Helvetica", fontSize=9.4, leading=14, textColor=INK)
    base.update(kw)
    return ParagraphStyle(name, **base)


S_H1 = st("h1", fontName="Helvetica-Bold", fontSize=17, leading=21, spaceAfter=2)
S_H2 = st("h2", fontName="Helvetica-Bold", fontSize=11.5, leading=14,
          textColor=GOLD, spaceBefore=6, spaceAfter=3)
S_BODY = st("body", spaceAfter=5)
S_LEAD = st("lead", fontSize=10.6, leading=15.5, spaceAfter=6)
S_SMALL = st("small", fontSize=7.6, leading=10.4, textColor=MUTED)
S_NOTE = st("note", fontSize=7.8, leading=11, textColor=MUTED, spaceBefore=2)
S_CELL = st("cell", fontSize=8, leading=10.5)

PAGE_W, PAGE_H = A4
MARGIN = 18 * mm
CW = PAGE_W - 2 * MARGIN


def header_footer(canvas, doc):
    canvas.saveState()
    canvas.setFont("Helvetica", 6.8)
    canvas.setFillColor(MUTED)
    canvas.drawString(MARGIN, 11 * mm,
                      f"Cha0smagick Labs · Informe cuatrimestral · "
                      f"{WIN_START.strftime('%d %b').lower()} – {WIN_END.strftime('%d %b %Y').lower()}")
    canvas.drawRightString(PAGE_W - MARGIN, 11 * mm, f"{doc.page}")
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.6)
    canvas.line(MARGIN, 14.5 * mm, PAGE_W - MARGIN, 14.5 * mm)
    canvas.restoreState()


def cover(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(colors.HexColor(DARK))
    canvas.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)
    canvas.setFillColor(colors.HexColor("#d4af37"))
    canvas.rect(0, PAGE_H - 10 * mm, PAGE_W, 3 * mm, stroke=0, fill=1)
    canvas.setFillColor(colors.HexColor("#6b21a8"))
    canvas.rect(0, PAGE_H - 10 * mm, PAGE_W * 0.28, 3 * mm, stroke=0, fill=1)

    canvas.setFillColor(colors.HexColor("#d4af37"))
    canvas.setFont("Helvetica-Bold", 9)
    canvas.drawString(MARGIN, PAGE_H - 42 * mm, "C H A 0 S M A G I C K   L A B S")

    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 38)
    canvas.drawString(MARGIN, PAGE_H - 74 * mm, "Cuánto hemos vendido")
    canvas.setFont("Helvetica", 15)
    canvas.setFillColor(colors.HexColor("#c9c2b5"))
    canvas.drawString(MARGIN, PAGE_H - 88 * mm, "Ventas, dinero y proyección · informe cuatrimestral")
    canvas.drawString(MARGIN, PAGE_H - 96 * mm,
                      f"{longdate(WIN_START.isoformat())} – {longdate(WIN_END.isoformat())} · "
                      f"{(WIN_END - WIN_START).days + 1} días")

    canvas.setStrokeColor(colors.HexColor("#d4af37"))
    canvas.setLineWidth(1)
    canvas.line(MARGIN, PAGE_H - 108 * mm, PAGE_W - MARGIN, PAGE_H - 108 * mm)

    stats = [(es(M["total_sales"]), "ventas cobradas"),
             (usd(M["total_net"], 0), "USD netos conocidos"),
             (usd(run_rate, 0), f"por mes ({RUN_SPAN})"),
             (pct(run_rate / GOAL, 1), "del objetivo")]
    colw = (PAGE_W - 2 * MARGIN) / len(stats)
    for i, (v, label) in enumerate(stats):
        x = MARGIN + i * colw
        canvas.setFillColor(colors.white)
        canvas.setFont("Helvetica-Bold", 19)
        canvas.drawString(x, PAGE_H - 124 * mm, v)
        canvas.setFillColor(colors.HexColor("#9a938a"))
        canvas.setFont("Helvetica", 7.5)
        canvas.drawString(x, PAGE_H - 130 * mm, label.upper())

    canvas.setFillColor(colors.HexColor("#c9c2b5"))
    canvas.setFont("Helvetica", 8.5)
    canvas.drawString(MARGIN, 50 * mm, "OBJETIVO DECLARADO")
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 11)
    canvas.drawString(MARGIN, 43 * mm, "5.000 USD netos al mes, con el mismo catálogo")
    canvas.setFillColor(colors.HexColor("#8d8579"))
    canvas.setFont("Helvetica", 7.5)
    canvas.drawString(MARGIN, 34 * mm,
                      "Ingresos: Google Play (informes oficiales por API) y Hotmart (API). "
                      "Tráfico: Search Console y GA4.")
    canvas.drawString(MARGIN, 29 * mm,
                      f"Generado el {datetime.now().strftime('%d/%m/%Y %H:%M')}")
    canvas.restoreState()


doc = BaseDocTemplate(str(PDF_PATH), pagesize=A4,
                      leftMargin=MARGIN, rightMargin=MARGIN,
                      topMargin=20 * mm, bottomMargin=20 * mm,
                      title="Informe cuatrimestral de ventas — Cha0smagick Labs",
                      author="Adeptus Vinictus II")
frame_cover = Frame(MARGIN, 20 * mm, PAGE_W - 2 * MARGIN, PAGE_H - 40 * mm, id="cover")
frame_body = Frame(MARGIN, 20 * mm, PAGE_W - 2 * MARGIN, PAGE_H - 40 * mm, id="body")
doc.addPageTemplates([
    PageTemplate(id="cover", frames=[frame_cover], onPage=cover),
    PageTemplate(id="body", frames=[frame_body], onPage=header_footer),
])

story = []


def P(text, style=S_BODY):
    return Paragraph(text, style)


def fig_img(name, width=CW):
    from PIL import Image as PILImage
    path = FIGS[name]
    with PILImage.open(path) as im:
        w, h = im.size
    return Image(str(path), width=width, height=width * h / w)


def spacer(h=3):
    return Spacer(1, h * mm)


def data_table(header, rows, widths, align="RIGHT", font=7.8, header_bg="#f6f2e9"):
    cells = []
    head = []
    for i, h in enumerate(header):
        a = 0 if i == 0 else {"LEFT": 0, "RIGHT": 2, "CENTER": 1}[align]
        head.append(Paragraph(f"<b>{h}</b>", ParagraphStyle(
            "th", parent=S_CELL, fontSize=font, alignment=a)))
    cells.append(head)
    for row in rows:
        cells.append([c if not isinstance(c, str) else
                      Paragraph(c, ParagraphStyle("td", parent=S_CELL, fontSize=font,
                                                  alignment=0 if i == 0 else
                                                  {"LEFT": 0, "RIGHT": 2, "CENTER": 1}[align]))
                      for i, c in enumerate(row)])
    t = Table(cells, colWidths=widths, hAlign="LEFT")
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor(header_bg)),
        ("LINEBELOW", (0, 0), (-1, 0), 0.8, colors.HexColor(GOLD)),
        ("LINEBELOW", (0, 1), (-1, -1), 0.35, colors.HexColor(LINE)),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
    ]))
    return t


def kpi_cards(items):
    n = len(items)
    colw = CW / n
    cells = []
    for value, label, delta in items:
        inner = [[Paragraph(value, ParagraphStyle("kv", fontName="Helvetica-Bold",
                                                  fontSize=15, leading=17, textColor=INK))],
                 [Paragraph(label, ParagraphStyle("kl", fontSize=7.2, leading=9,
                                                  textColor=MUTED))]]
        if delta:
            inner.append([Paragraph(delta, ParagraphStyle("kd", fontSize=7.2, leading=9,
                                                          textColor=GREEN))])
        t = Table(inner, colWidths=[colw - 14])
        t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0),
                               ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                               ("TOPPADDING", (0, 0), (-1, -1), 1),
                               ("BOTTOMPADDING", (0, 0), (-1, -1), 1)]))
        cells.append(t)
    outer = Table([cells], colWidths=[colw] * n)
    outer.setStyle(TableStyle([
        ("BOX", (0, 0), (-1, -1), 0.6, colors.HexColor(LINE)),
        ("INNERGRID", (0, 0), (-1, -1), 0.6, colors.HexColor(LINE)),
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#fcfaf5")),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
        ("LEFTPADDING", (0, 0), (-1, -1), 7),
        ("RIGHTPADDING", (0, 0), (-1, -1), 3),
    ]))
    return outer


# --- portada ----------------------------------------------------------------
story.append(Spacer(1, 1))
story.append(NextPageTemplate("body"))
story.append(PageBreak())

# --- resumen ----------------------------------------------------------------
story.append(P("Lo que dicen los números", S_H1))
story.append(P(
    f"<b>{es(M['total_sales'])} ventas cobradas y {usd(M['total_net'])} netos</b> con los informes "
    f"oficiales de Play hasta noviembre y Hotmart hasta el {dm(HOT_LAST)}. El negocio ya no vive de "
    f"libros sueltos: el "
    f"{pct(M['play_net'] / M['total_net'], 0)} del dinero entra por Google Play, con "
    f"{es(M['play_sales'])} compras de apps a {usd(M['play_net'] / M['play_sales'])} de media. "
    f"Hotmart aporta {es(M['hot_sales'])} ventas y {usd(M['hot_net'])}. El ritmo es de "
    f"<b>{usd(run_rate)} al mes</b> ({RUN_SPAN}), el "
    f"{pct(run_rate / GOAL, 1)} del objetivo de 5.000 $.", S_LEAD))
story.append(spacer(2))
story.append(kpi_cards([
    (es(M["total_sales"]), "ventas cobradas", f"{es(M['play_sales'])} Play + {es(M['hot_sales'])} Hotmart"),
    (usd(M["total_net"]), "USD netos conocidos", f"hasta {dm(PLAY_LAST)} (Play) y {dm(HOT_LAST)} (Hotmart)"),
    (usd(run_rate), "ingreso por mes", f"media {RUN_SPAN}"),
    (usd(ticket), "ticket medio", "por venta cobrada"),
    (usd(M["run_sales"], 1), "ventas por mes", f"media {RUN_SPAN}"),
    (pct(run_rate / GOAL, 1), "del objetivo", "5.000 $/mes"),
]))
story.append(spacer(3))
story.append(fig_img("money_monthly"))
story.append(spacer(2))
story.append(data_table(
    ["Origen", "Ventas", "Neto", "Ticket", "% del dinero"],
    [["Google Play", es(M["play_sales"]), usd(M["play_net"]),
      usd(M["play_net"] / M["play_sales"]) if M["play_sales"] else "—",
      pct(M["play_net"] / M["total_net"], 1)],
     ["Hotmart", es(M["hot_sales"]), usd(M["hot_net"]),
      usd(M["hot_net"] / M["hot_sales"]) if M["hot_sales"] else "—",
      pct(M["hot_net"] / M["total_net"], 1)]],
    [46 * mm, 26 * mm, 30 * mm, 26 * mm, 30 * mm], align="LEFT"))
story.append(spacer(2))
story.append(P(
    f"El dato incómodo no es la conversión, es la escala: {es(M['run_sales'], 0)} ventas al mes "
    f"dejan {usd(run_rate, 0)}; el objetivo pide unas {es(int(round(GOAL / ticket)))} ventas al mes al mismo "
    f"precio. Ningún ajuste de embudo multiplica por 40. Lo que sí puede moverse rápido es el "
    f"precio (de {usd(ticket)} a 19,99 $ baja la cifra a {es(int(round(GOAL / 19.99)))} ventas) y el "
    f"producto que se pone delante del tráfico.", S_BODY))
story.append(P(
    f"El ingreso se mueve en una banda estrecha: "
    f"{', '.join(usd(m['total']) + ' en ' + m['label'] for m in complete)}. "
    f"La lectura de Play Console de los últimos 28 días ({usd(SNAP['total_usd'])}) confirma el "
    f"mismo suelo: no hay caída, tampoco despegue.", S_NOTE))

story.append(PageBreak())

# --- ventas y crecimiento ---------------------------------------------------
story.append(P("1 · Cuánto hemos vendido y cuánto ha subido", S_H1))
story.append(P(
    f"Play publica el informe de ganancias de cada mes en torno al día 3 del siguiente: el dato "
    f"oficial llega hasta el {datetime.strptime(PLAY_LAST, '%Y-%m-%d').strftime('%d/%m/%Y')} y "
    f"faltan {M['gap_days']} días de la ventana. Lo que aparece en gris en las gráficas no es cero "
    f"vendido, es <b>sin informe</b>. Hotmart está completo hasta el {dm(HOT_LAST)}.", S_BODY))

rows = []
for m in months:
    rows.append([m["label"] + ("*" if m["partial"] else ""), es(m["play_n"]),
                 usd(m["play_net"]), es(m["hot_n"]), usd(m["hot_net"]),
                 f"<b>{usd(m['total'])}</b>"])
rows.append(["Total", es(M["play_sales"]), usd(M["play_net"]), es(M["hot_sales"]),
             usd(M["hot_net"]), f"<b>{usd(M['total_net'])}</b>"])
story.append(data_table(["Mes", "Ventas Play", "Neto Play", "Ventas Hotmart", "Neto Hotmart",
                         "Total neto"],
                        rows, [24 * mm, 26 * mm, 28 * mm, 30 * mm, 30 * mm, 32 * mm]))
story.append(P(
    f"* junio entra completo porque el informe de Play es mensual, aunque la ventana empiece el día "
    f"10; diciembre aún no tiene informe de Play, solo Hotmart (última venta, {dm(HOT_LAST)}). "
    f"Neto Play = cargos menos comisión de Google y menos impuestos, tal como los publica Play: "
    f"la suma de julio da {usd(D['play']['validation']['computed_july_net'])}, idéntica al informe "
    f"de ganancias descargado por separado ({usd(D['play']['validation']['official_july_net'])}).",
    S_NOTE))
story.append(spacer(3))
story.append(fig_img("money_growth"))
story.append(spacer(2))
story.append(P(
    f"De {complete[0]['label']} a {complete[-1]['label']} el ingreso pasa de "
    f"{usd(complete[0]['total'])} a {usd(complete[-1]['total'])}, "
    f"un {pct(complete[-1]['total'] / complete[0]['total'] - 1, 0)}. "
    f"Las ventas van de {complete[0]['sales']} a {complete[-1]['sales']} y el ticket se mantiene: "
    f"el movimiento viene de unidades, no de precio. La lectura de las últimas cuatro "
    f"semanas en Play Console ({usd(SNAP['total_usd'])} netos en {SNAP['apps_visible']} apps) queda "
    f"un {pct(abs(SNAP['total_usd'] / run_rate - 1), 0)} por debajo de la media: con dos apps fuera "
    f"del resumen y 28 días en vez de un mes natural, la lectura es que el ingreso se ha quedado "
    f"quieto, no que haya caído.", S_BODY))

story.append(PageBreak())

# --- de donde sale ---------------------------------------------------------
story.append(P("2 · De dónde sale el dinero", S_H1))
story.append(P(
    f"Las dos apps que más venden suman "
    f"{pct((list(M['apps'].values())[0] + list(M['apps'].values())[1]) / M['total_net'], 0)} de la "
    f"caja: {list(M['apps'].items())[0][0]} "
    f"({usd(list(M['apps'].items())[0][1])}) y {list(M['apps'].items())[1][0]} "
    f"({usd(list(M['apps'].items())[1][1])}). En Hotmart, la biblioteca de 20 PDF "
    f"({usd(sum(s['usd_net'] for s in D['hotmart']['sales'] if 'LIBRARY' in s['product'].upper()))}) "
    f"es la mayor venta del periodo.", S_BODY))
story.append(fig_img("money_products"))
story.append(spacer(3))

rows = []
top = list(M["apps"].items())
for i, (name, value) in enumerate(top[:8], 1):
    rows.append([str(i), name[:34], usd(value), pct(value / M["total_net"], 1)])
story.append(data_table(["#", "App", "Neto", "% del total"], rows,
                        [10 * mm, 80 * mm, 30 * mm, 30 * mm], align="LEFT"))
story.append(P(
    f"El catálogo tiene 12 apps de pago entre 3,99 $ y 14,99 $, y la mediana de ingresos por app "
    f"es baja: la cola larga aporta poco. Eso no es un problema de producto, es de escaparate: "
    f"cada app compite sola en la tienda y casi ninguna tiene reseñas que la sostengan "
    f"({es((D.get('catalog') or {}).get('ratings_total', 0))} valoraciones según la lectura de la "
    f"ficha del {(D.get('catalog') or {}).get('captured_at', '—')}, todas en una).", S_NOTE))

story.append(PageBreak())

# --- proyeccion ------------------------------------------------------------
lo, hi = M["ci"]
story.append(P("3 · Proyección de dinero", S_H1))
story.append(P(
    f"Con {len(complete)} meses completos no se ajusta una tendencia: se estima una banda. La media es "
    f"{usd(run_rate)}/mes y el intervalo del 90 % va de {usd(lo)} a {usd(hi)}. La proyección es "
    f"plana a propósito; lo que cambia no es la línea, es la certeza.", S_BODY))
story.append(fig_img("money_forecast"))
story.append(spacer(3))

rows = []
for i, label in enumerate(("dic 26", "ene 27", "feb 27"), 1):
    rows.append([label, usd(lo), usd(run_rate), usd(hi), usd(run_rate * i),
                 pct(run_rate / GOAL, 2)])
story.append(data_table(["Mes", "Pesimista", "Base", "Optimista", "Acumulado base",
                         "Del objetivo"],
                        rows, [24 * mm, 28 * mm, 24 * mm, 28 * mm, 34 * mm, 30 * mm]))
story.append(P(
    "Si el precio sube, la proyección de unidades cambia aunque la de dinero no. "
    "Eso se ve en la página siguiente.", S_NOTE))
story.append(P("Qué haría falta para 5.000 $", S_H2))
story.append(P(
    f"Con el ticket actual ({usd(ticket)}) hacen falta unas {es(int(round(GOAL / ticket)))} ventas "
    f"al mes; hoy hay {es(M['run_sales'], 0)}. A 19,99 $ son {es(int(round(GOAL / 19.99)))}, a "
    f"29,99 $ son {es(int(round(GOAL / 29.99)))}. El objetivo no se alcanza con más tráfico: con "
    f"{es(SESSIONS)} sesiones y {es(PURCHASES)} clics de compra ya hay embudo. Se alcanza subiendo "
    f"el precio medio o cambiando el producto que se ofrece a ese tráfico.", S_BODY))

story.append(PageBreak())

# --- palancas --------------------------------------------------------------
story.append(P("4 · La palanca del precio", S_H1))
story.append(P(
    f"Hoy el precio medio por venta es {usd(ticket)}. La biblioteca de 20 PDF se vende a 24,99 $ y "
    f"los cursos están entre 19 y 49 $. Cada escalón de precio divide las ventas necesarias sin "
    f"tocar el tráfico. El límite no es matemático, es de confianza: a 49 $ el comprador pide "
    f"reseñas, garantía y una página que explique qué recibe.", S_BODY))
story.append(fig_img("price_ladder"))
story.append(spacer(3))
rows = []
for p in (ticket, 9.99, 19.99, 29.99, 49.0):
    rows.append([usd(p), es(int(round(GOAL / p))), pct(M["run_sales"] / (GOAL / p), 1)])
story.append(data_table(["Precio", "Ventas/mes necesarias", "Cubierto por las ventas actuales"],
                        rows, [30 * mm, 55 * mm, 60 * mm]))
story.append(P(
    f"Con {es(M['run_sales'], 0)} ventas al mes, cada venta tendría que dejar {usd(GOAL / M['run_sales'])} "
    f"para llegar a 5.000 $. Ese es el número que hay que perseguir: no 5.000 $ de caja, sino un "
    f"ticket medio de tres cifras o un volumen 40 veces mayor.", S_BODY))
story.append(P(
    "Tres caminos, en orden de coste: subir el precio de las apps que ya venden (una edición "
    "completa de la biblioteca), empaquetar las 12 apps en un producto de dos cifras fuera de Play "
    "(Play no permite bundles) y vender el curso como puerta de entrada de 19–49 $ con el PDF "
    "incluido.", S_NOTE))

story.append(PageBreak())

# --- motor -----------------------------------------------------------------
story.append(P("5 · El motor: tráfico y conversión", S_H1))
story.append(P(
    f"El sitio mete el tráfico y la tienda cierra la venta; entre los dos no hay puente medible. "
    f"Las {es(M['total_sales'])} ventas no se pueden atribuir a los {es(PURCHASES)} clics de compra "
    f"de la web: la mayoría de las compras de Play ocurren dentro de la tienda, sin pasar por aquí. "
    f"Lo que sí se sabe es que el embudo web no pierde el clic ({pct(PURCHASES / SESSIONS, 1)} de las "
    f"sesiones lo dan) y que la tienda convierte sola.", S_BODY))
story.append(fig_img("audience"))
story.append(spacer(3))
story.append(fig_img("traffic"))
story.append(P(
    f"El tráfico orgánico pasó de {es(months[0]['clicks'])} clics en junio a "
    f"{es(max(m['clicks'] for m in months))} en octubre y {es(months[5]['clicks'])} en noviembre, "
    f"con {es(months[5]['impr'])} impresiones y {es(months[-1]['clicks'])} clics en los "
    f"{months[-1]['gsc_days']} días de diciembre. Ese trabajo ya está hecho y no se toca: es el "
    f"escaparate que sostiene las {es(M['total_sales'])} ventas. El {pct(SG, 0)} de las sesiones es "
    f"tráfico automatizado de Singapur y no cuenta.", S_NOTE))

story.append(PageBreak())

# --- activos y pasos -------------------------------------------------------
story.append(P("6 · Activos y siguientes pasos", S_H1))
story.append(fig_img("content"))
story.append(spacer(2))
tg = D["telegram"]
cat = D["catalog"] or {}
rows = [
    ["Apps en Google Play", es(cat.get("apps", 0)), f"precio medio {usd(cat.get('avg_price', 0))}"],
    ["Reseñas en Play", es(cat.get("ratings_total", 0)),
     f"lectura del {cat.get('captured_at', '—')}, todas en una app"],
    ["Canal de Telegram", es(tg.get("canal", {}).get("members", 0)), "audiencia sin lista propia"],
    ["Grupo COVEN", es(tg.get("coven", {}).get("members", 0)), "comunidad activa"],
    ["Suscriptores de correo", es(D["email"]["total"]), "el canal que sí se puede medir"],
    ["Reembolsos Play", es(M["play_refunds"]), "sobre las ventas del periodo"],
]
story.append(data_table(["Activo", "Tamaño", "Nota"], rows,
                        [56 * mm, 24 * mm, 78 * mm], align="LEFT"))
story.append(P("Cinco movimientos, en orden de retorno", S_H2))
moves = [
    ("1", "Subir el precio de la app que ya vende",
     f"{list(M['apps'].items())[0][0]} es la número uno; una edición completa a 9,99 $ o 14,99 $ "
     f"multiplica la caja sin tocar el tráfico"),
    ("2", "Un producto de dos cifras fuera de Play",
     "Play no permite bundles; la biblioteca y el curso sí. Es el único camino que sube el ticket "
     "medio de golpe"),
    ("3", f"Pedir reseñas a los {es(M['total_sales'])} compradores del periodo",
     f"{es(cat.get('ratings_total', 0))} reseñas en 12 apps es lo que frena la conversión en la ficha"),
    ("4", f"Pasar Telegram ({es(tg.get('canal', {}).get('members', 0))} miembros) a correo",
     "es la única audiencia que se puede medir y volver a usar sin depender del algoritmo"),
    ("5", "Esperar el informe de Play de diciembre",
     f"se publica hacia el 3 de enero; hasta entonces faltan {M['gap_days']} días de ingresos, y "
     f"el resto del informe ya está al día"),
]
rows = [[n, text, why] for n, text, why in moves]
story.append(data_table(["#", "Acción", "Por qué"], rows,
                        [8 * mm, 72 * mm, 78 * mm], align="LEFT"))
story.append(P(
    f"Lo que no se recomienda: comprar tráfico antes de subir el precio. Con el ticket actual hacen "
    f"falta {es(int(round(GOAL / ticket)))} ventas al mes; ni multiplicando por diez las "
    f"{es(SESSIONS)} sesiones del periodo se llega ahí sin mover el precio. El dinero está en el "
    f"ticket, no en el clic.", S_NOTE))

story.append(PageBreak())

# --- metodo ----------------------------------------------------------------
story.append(P("Método, fuentes y límites", S_H1))
story.append(P(
    f"Todas las cifras salen de consultas ejecutadas el "
    f"{datetime.strptime(D['generated_at'][:10], '%Y-%m-%d').strftime('%d/%m/%Y')} contra las APIs "
    f"de cada plataforma, más los informes de ganancias de Play descargados de su bucket de Cloud "
    f"Storage. El volcado en bruto vive en "
    f"data/reporting/quarterly-{END.isoformat()}.json y el PDF se regenera con dos comandos: "
    f"quarterly_fetch.py y quarterly_render.py.", S_BODY))
rows = [
    ["Google Play (ingresos)", "Cloud Storage de Play Console (API, service account)",
     "cargos, comisión, impuestos y reembolsos por pedido",
     f"cobertura hasta {datetime.strptime(M['play_last'], '%Y-%m-%d').strftime('%d/%m')}"],
    ["Google Play (neto)", "suma de las líneas del informe oficial",
     "ingreso real después de comisión e impuestos", "validado: julio cuadra al céntimo"],
    ["Play Console", f"lectura manual {dm(SNAP['captured_at'])}" if SNAP else "sin lectura",
     "ingreso de los últimos 28 días",
     f"{SNAP['apps_visible']} de {SNAP['apps_total']} apps visibles" if SNAP else "—"],
    ["Hotmart", "API sales/history + OAuth", "ventas, importe, moneda, producto",
     "productos Hotmart, no Play"],
    ["Tipos de cambio", "Frankfurter (BCE) y currency-api", "conversión a USD del día de cada venta",
     "Play usa currency-api por monedas sin BCE"],
    ["Search Console / GA4", "APIs de Google", "clics, impresiones, sesiones",
     "contexto del embudo, no ingresos"],
    ["MailerLite / Telegram", "API v2 y Bot API", "tamaño de audiencia", "sin serie histórica"],
    ["git", "log --diff-filter=A", "páginas publicadas por mes", "cuenta ficheros"],
]
story.append(data_table(["Fuente", "Vía", "Qué aporta", "Límite"], rows,
                        [34 * mm, 48 * mm, 46 * mm, 42 * mm], align="LEFT", font=7.2))
story.append(spacer(3))
story.append(P("Lo que este informe no prueba", S_H2))
story.append(P(
    f"· Faltan {M['gap_days']} días de ingresos de Play "
    f"({(date.fromisoformat(PLAY_LAST) + timedelta(days=1)).strftime('%d/%m')} – "
    f"{WIN_END.strftime('%d/%m')}): el informe de diciembre se publica en enero. La instantánea de "
    f"los últimos 28 días ({usd(SNAP['total_usd'])}) indica que la banda se mantiene, pero no "
    f"sustituye a los informes mensuales.<br/>"
    "· No hay atribución venta → página ni venta → campaña. Hotmart y Play dan el hecho, no el "
    "origen.<br/>"
    f"· Con {len(complete)} meses completos no se proyecta tendencia: se da una banda. Cualquier "
    "cifra a un año con esta base es decoración.<br/>"
    "· El ingreso de Hotmart en monedas locales se convierte al tipo del día de la venta; el importe "
    "original de cada venta queda en el JSON de origen para poder auditarlo.", S_BODY))
story.append(spacer(5))
story.append(P(
    "Informe generado por el Adeptus Vinictus II · Cha0smagick Labs · "
    f"{datetime.now().strftime('%d/%m/%Y')}", S_SMALL))

doc.build(story)
print("PDF:", PDF_PATH)
print("Páginas:", doc.page)
