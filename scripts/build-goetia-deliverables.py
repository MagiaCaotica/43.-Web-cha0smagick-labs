# -*- coding: utf-8 -*-
"""Build the two printable Goetia deliverables: pre-flight checklist and one-page script."""
import html, os
from weasyprint import HTML

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "downloads")

CONTRA = [
    "Untreated or unstable psychosis, or a current psychotic episode.",
    "Active mania, hypomania, or a mixed state.",
    "Current dissociative episode or an unstabilised dissociative disorder.",
    "Severe panic or acute anxiety in the previous 24 hours.",
    "Untreated PTSD with active flashbacks or nightmares.",
    "Intoxication with alcohol, cannabis, stimulants, psychedelics or any perception-altering substance.",
    "Severe sleep deprivation (less than four hours in 24, or more than 24 hours awake).",
    "High fever, acute illness, or recovery from anaesthesia.",
    "A room that cannot be locked from the inside, or has no clear exit.",
    "A space shared with people who have not consented.",
    "Children, dependent adults or animals without a second responsible adult.",
    "Open fire, loose incense, or a flame near fabric, paper or oxygen.",
    "Electrical equipment near water, or exposed wiring.",
    "A history of seizures triggered by flashing lights, if the session uses flicker.",
    "Acute grief, recent bereavement, or a personal crisis in the previous 72 hours.",
    "Legal prohibition in the jurisdiction, workplace or institution.",
    "No check-in: alone, and nobody knows the session is happening or when it ends.",
]

LEVELS = [
    ("0", "Baseline", "Normal attention, normal breathing, can name the room, the hour and the exit. Continue only while this is true."),
    ("1", "Unease", "Pause the script. Name three objects. Breathe for one minute. Water. If it clears, you may continue; if it returns, go to Level 2."),
    ("2", "Sensory overload", "Stop. Light on. Flame out. Feet on the floor. Five seen, four heard, three touched, two smelled, one tasted. Do not continue that day."),
    ("3", "Loss of control or panic", "Stop speaking. Open the door. Leave the boundary. Call your trusted person and stay on the line until you can name the date, the place and the next action. Record within two hours."),
    ("4", "Danger to self or others", "Do not argue with the content. Remove sharps and flames. Stay within sight. Call emergency services if there is any risk of injury."),
    ("5", "Medical or psychiatric emergency", "Call emergency services. Give the address. Say what was happening. Follow their instructions. Do not leave the person alone."),
]

CSS = """
@page { size: A4; margin: 13mm 15mm 10mm; }
* { box-sizing: border-box; }
body { font-family: 'DejaVu Serif', Georgia, serif; color: #1b1a17; font-size: 8.7pt; line-height: 1.34; }
header { border-bottom: 2.2pt solid #111; padding-bottom: 3mm; margin-bottom: 3.5mm; }
.kicker { font-family: 'DejaVu Sans Mono', monospace; font-size: 7pt; letter-spacing: 2.2pt; text-transform: uppercase; color: #8a6d3b; margin: 0 0 2mm; }
h1 { font-size: 17pt; margin: 0 0 1.2mm; letter-spacing: -0.2pt; }
.sub { color: #555; margin: 0; font-size: 8.6pt; }
h2 { font-size: 9.8pt; text-transform: uppercase; letter-spacing: 1.1pt; margin: 4mm 0 2mm; padding-bottom: 1mm; border-bottom: .8pt solid #111; }
ol.contra { margin: 0; padding-left: 6mm; }
ol.contra li { margin: 0 0 .8mm; }
ol.contra li::marker { font-weight: bold; color: #8a6d3b; }
table { width: 100%; border-collapse: collapse; font-size: 7.8pt; margin-top: 1.5mm; }
th { background: #111; color: #e8d5a8; font-family: 'DejaVu Sans Mono', monospace; font-size: 6.6pt; letter-spacing: .7px; text-align: left; padding: 1.6mm; }
td { border-bottom: .5pt solid #ccc; padding: 1.2mm 1.6mm; vertical-align: top; }
td.n { width: 9mm; font-weight: bold; color: #8a6d3b; }
td.lv { width: 32mm; font-weight: bold; }
.note { margin-top: 3.2mm; border-left: 2.5pt solid #8a6d3b; padding: 2mm 2.6mm; background: #faf8f2; font-size: 8pt; page-break-inside: avoid; }
.foot { margin-top: 3mm; font-family: 'DejaVu Sans Mono', monospace; font-size: 6.4pt; color: #777; display: flex; justify-content: space-between; }
.script { border: 1.4pt solid #111; padding: 5mm 5mm 3mm; background: #fcfbf7; }
.script p { margin: 0 0 3.4mm; }
.script b { font-family: 'DejaVu Sans Mono', monospace; font-size: 7.6pt; letter-spacing: 1pt; color: #8a6d3b; display: block; margin-bottom: .8mm; }
.script q { quotes: none; font-style: italic; display: block; }
.small { font-size: 8pt; color: #555; }
.pagebreak { page-break-before: always; }
"""

FOOT = '<div class="foot"><span>CHA0SMAGICK LABS · GOETIA COURSE 9079189</span><span>CONTRAINDICATIONS DISQUALIFY THE DAY, NOT THE PERSON</span></div>'


def checklist():
    items = "".join(f"<li>{html.escape(c)}</li>" for c in CONTRA)
    rows = "".join(
        f'<tr><td class="n">{n}</td><td class="lv">{html.escape(name)}</td><td>{html.escape(act)}</td></tr>'
        for n, name, act in LEVELS
    )
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>GOETIA - Pre-flight checklist</title></head>
<body>
<header><p class="kicker">Goetia · field deliverable 01</p><h1>Pre-flight checklist</h1>
<p class="sub">Do not open a session if any of the 17 conditions below is true. They disqualify that day, not the person.</p></header>
<h2>17 contraindications</h2><ol class="contra">{items}</ol>
<h2>Five-level stop protocol</h2>
<table><thead><tr><th>Level</th><th>Name</th><th>Action</th></tr></thead><tbody>{rows}</tbody></table>
<div class="note"><b>Closing a session that went wrong.</b> If the session reached Level 2 or above, the ritual is already closed by the stop. Say: “This working is closed. Nothing here continues. I return to this room and this hour.” Then restore the room, restore the body, restore orientation, contact a trusted person, do not repeat for 72 hours, and write the incident record the same day.</div>
{FOOT}
</body></html>"""


def script():
    blocks = [
        ("Opening", "I stand within the boundary of [name]. I work under [authority]. This room is closed and this hour is set."),
        ("The call", "I call [spirit], [rank], who [office in one sentence]. I call you by the name in [edition], and I ask you to attend this working."),
        ("The constraint", "I ask one thing: [specific, checkable request]. I will record what happens before I interpret it."),
        ("The licence", "I license you to depart. Go in peace, return to your place, and do not remain in this room, this hour, or my attention. This working is closed."),
        ("The closing seal", "Close the seal or cover it. Extinguish or cover the flame. Open the window. Leave the boundary. Do something ordinary for twenty minutes."),
    ]
    body = "".join(f'<p><b>{html.escape(t)}</b><q>{html.escape(x)}</q></p>' for t, x in blocks)
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>GOETIA - One-page script</title></head>
<body>
<header><p class="kicker">Goetia · field deliverable 02</p><h1>The one-page ritual script</h1>
<p class="sub">Five parts, under four minutes. Say it aloud until it fits on one breath per part.</p></header>
<div class="script">{body}</div>
<p class="small">If the script does not fit on one page, cut it until it does. If it takes more than four minutes, cut it again. Fill the brackets before the session, in writing.</p>
<div class="note"><b>Safety takes precedence.</b> If any of the 17 contraindications is present, or the session reaches Level 2, stop. The stop protocol is in the pre-flight checklist, not in this script.</div>
{FOOT}
</body></html>"""


def build():
    os.makedirs(OUT, exist_ok=True)
    for name, doc in (("GOETIA-Preflight-Checklist.pdf", checklist()), ("GOETIA-One-Page-Script.pdf", script())):
        target = os.path.join(OUT, name)
        HTML(string=doc).write_pdf(target, stylesheets=[__import__("weasyprint").CSS(string=CSS)])
        print("wrote", target, os.path.getsize(target), "bytes")


if __name__ == "__main__":
    build()
