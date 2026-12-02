# -*- coding: utf-8 -*-
import json, html, os, glob
from weasyprint import HTML, CSS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = json.load(open(os.path.join(ROOT, "data/goetia-72.json"), encoding="utf-8"))

def esc(s):
    return html.escape(str(s))

CORR = {
    "Sun": ("Fire", "Gold", "Gold / yellow", "Frankincense"),
    "Moon": ("Water", "Silver", "Silver / white", "Jasmine"),
    "Mercury": ("Air", "Quicksilver", "Orange", "Mastic"),
    "Venus": ("Earth", "Copper", "Green", "Rose"),
    "Mars": ("Fire", "Iron", "Red", "Dragon's blood"),
    "Jupiter": ("Air", "Tin", "Blue / royal blue", "Cedar"),
    "Saturn": ("Earth", "Lead", "Black", "Myrrh"),
}

def seal_for(n):
    hits = glob.glob(os.path.join(ROOT, f"assets/goetia/seals/png/{n:02d}-*.png"))
    return os.path.relpath(hits[0], ROOT).replace("\\", "/") if hits else ""

NOTES = {
    "King": "Approach as a sovereign. One clear request, no bargaining, and a close that is spoken before you leave the room.",
    "Duke": "Expect instruction and negotiation. Write down the conditions you are offered and the ones you refuse.",
    "Prince": "Use for protection and command. Keep the boundary explicit and do not extend the session to test it.",
    "Marquis": "Use for discovery and travel. Verify the answer against a public record before you interpret it.",
    "President": "Use for teaching and the arts. The useful output is the lesson, not the atmosphere; write it down.",
    "Earl": "Use for conflict and strategy. Define the outcome in one sentence and record what actually changed.",
    "Knight": "Use for speed and messages. Keep the session short and close it first, not last.",
}

def entry(r):
    n = int(r["n"])
    planet = r["planet"]
    el, metal, colour, incense = CORR.get(planet, ("—", "—", "—", "—"))
    seal = seal_for(n)
    primary = str(r["rank"]).split("/")[0].strip()
    note = NOTES.get(primary, "Keep the request checkable, the boundary explicit, and the record written the same day.")
    return f'''<section class="entry">
  <div class="ehead"><span class="enum">{n:02d}</span><h2>{esc(r["name"])}</h2><span class="erank">{esc(r["rank"])} · {esc(r["legions"])} legions</span></div>
  <div class="eseal"><img src="{seal}" alt="Seal of {esc(r["name"])}"><p class="sealcap">Seal of {esc(r["name"])} · public-domain line drawing</p></div>
  <table class="estats"><tr><th>Rank</th><th>Legions</th><th>Planet</th><th>Element</th><th>Metal</th><th>Colour</th><th>Incense</th></tr>
  <tr><td>{esc(r["rank"])}</td><td>{esc(r["legions"])}</td><td>{esc(planet)}</td><td>{esc(el)}</td><td>{esc(metal)}</td><td>{esc(colour)}</td><td>{esc(incense)}</td></tr></table>
  <p class="office"><strong>Office.</strong> {esc(r["office"])}</p>
  <p class="desc">{esc(r["description"])}</p>
  <div class="note"><p class="notetitle">WORKING NOTE</p><p>{esc(note)}</p></div>
  <p class="esource">Catalogue: public-domain Goetia. Planet by rank; element, metal, colour and incense derived via 777, not asserted by the Goetia.</p>
</section>'''

entries = "\n".join(entry(r) for r in rows)

CSS_TEXT = """
@page {
  size: A4;
  margin: 18mm 16mm 18mm 16mm;
  @top-left { content: "GOETIA — THE 72 SPIRITS"; font-family: 'JetBrains Mono', monospace; font-size: 6.5pt; letter-spacing: 2px; color: #8a6d3b; }
  @top-right { content: "Cha0smagick Labs"; font-family: 'JetBrains Mono', monospace; font-size: 6.5pt; color: #8a6d3b; }
  @bottom-right { content: counter(page); font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #555; }
  @bottom-left { content: "Field edition · 2026"; font-family: 'JetBrains Mono', monospace; font-size: 6.5pt; color: #999; }
}
@page cover { margin: 0; @top-left { content: none; } @top-right { content: none; } @bottom-right { content: none; } @bottom-left { content: none; } }
@page front { @bottom-right { content: none; } @bottom-left { content: none; } }
html { font-family: Georgia, 'DejaVu Serif', serif; color: #1a1a1a; }
body { margin: 0; font-size: 10.2pt; line-height: 1.5; }
.cover { page: cover; width: 210mm; height: 297mm; position: relative; overflow: hidden; background: #0a0a0a; }
.cover .bg { position: absolute; top: 0; left: 0; width: 210mm; height: 297mm; }
.cover .veil { position: absolute; top: 0; left: 0; width: 210mm; height: 297mm; background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.08) 42%, rgba(0,0,0,.78) 100%); }
.cover .t { position: absolute; left: 20mm; right: 20mm; top: 26mm; color: #e8d5a8; }
.cover .k { font-family: 'JetBrains Mono', monospace; font-size: 8pt; letter-spacing: 4px; text-transform: uppercase; color: #c9a84c; margin-bottom: 7mm; }
.cover h1 { font-size: 40pt; line-height: 1; margin: 0 0 4mm; font-weight: normal; letter-spacing: 2px; color: #e8d5a8; }
.cover h2 { font-size: 13pt; font-weight: normal; font-style: italic; color: #d8c9a0; margin: 0; }
.cover .foot { position: absolute; left: 20mm; right: 20mm; bottom: 16mm; color: #d8c9a0; font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; letter-spacing: 2px; }
.titlepage { page: front; page-break-before: always; padding-top: 32mm; text-align: center; }
.titlepage .k { font-family: 'JetBrains Mono', monospace; font-size: 8pt; letter-spacing: 3px; color: #8a6d3b; }
.titlepage h1 { font-size: 30pt; font-weight: normal; margin: 8mm 0 3mm; }
.titlepage h2 { font-size: 12pt; font-weight: normal; font-style: italic; color: #555; margin: 0 0 16mm; }
.titlepage .meta { font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; color: #555; line-height: 2; }
.titlepage .rule { width: 40mm; height: 1px; background: #b08d57; margin: 12mm auto; }
.section { page-break-before: always; }
.section h2 { font-size: 20pt; font-weight: normal; margin: 0 0 6mm; padding-bottom: 3mm; border-bottom: 1.5px solid #b08d57; }
p { margin: 0 0 3mm; text-align: justify; hyphens: auto; }
.lead { font-size: 11pt; color: #333; }
.small { font-size: 8.6pt; color: #555; }
.entry { page-break-before: always; }
.ehead { border-bottom: 1.5px solid #b08d57; padding-bottom: 3mm; margin-bottom: 4mm; display: flex; align-items: baseline; gap: 4mm; }
.enum { font-family: 'JetBrains Mono', monospace; font-size: 10pt; color: #8a6d3b; }
.ehead h2 { font-size: 24pt; font-weight: normal; margin: 0; flex: 1; }
.erank { font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; color: #666; text-transform: uppercase; letter-spacing: .5px; }
.eseal { text-align: center; margin: 4mm 0 3mm; }
.eseal img { width: 76mm; height: 76mm; }
.sealcap { text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 6.4pt; color: #777; margin: 1mm 0 0; }
.note { border-left: 2px solid #b08d57; padding: 2mm 4mm; margin: 3mm 0; background: #faf7ef; page-break-inside: avoid; }
.notetitle { font-family: 'JetBrains Mono', monospace; font-size: 6.6pt; letter-spacing: 1.5px; color: #8a6d3b; margin: 0 0 1mm; }
.note p:last-child { margin: 0; font-size: 9.4pt; }
.estats { border-collapse: collapse; width: 100%; font-family: 'JetBrains Mono', monospace; font-size: 6.8pt; margin-bottom: 4mm; }
.estats th { background: #111; color: #e8d5a8; padding: 1.6mm 1mm; text-align: left; font-weight: normal; letter-spacing: .4px; }
.estats td { border-bottom: .5px solid #ddd; padding: 1.6mm 1mm; }
.office { font-size: 10.5pt; }
.desc { font-size: 10pt; color: #333; }
.esource { font-family: 'JetBrains Mono', monospace; font-size: 6.6pt; color: #777; border-top: .5px solid #ddd; padding-top: 2mm; margin-top: 4mm; }
.script { border: 1px solid #111; padding: 5mm; background: #fcfbf7; }
.script p { margin-bottom: 2mm; }
.contra { padding-left: 5mm; }
.contra li { margin-bottom: 1.2mm; }
.levels { border-collapse: collapse; width: 100%; font-size: 8.4pt; margin: 3mm 0; page-break-inside: avoid; }
.levels th { background: #111; color: #e8d5a8; font-family: 'JetBrains Mono', monospace; font-size: 6.6pt; text-align: left; padding: 1.8mm; }
.levels td { border-bottom: .5px solid #ddd; padding: 1.6mm; vertical-align: top; }
.levels .n { width: 9mm; font-weight: bold; color: #8a6d3b; }
.levels .lv { width: 36mm; font-weight: bold; }
.app { text-align: center; }
.app img { width: 40mm; height: 40mm; margin: 4mm auto; display: block; }
.app .url { font-family: 'JetBrains Mono', monospace; font-size: 7.2pt; word-break: break-all; color: #555; }
.log { border: 1px solid #111; padding: 4mm; }
.log .line { border-bottom: .5px solid #bbb; height: 7mm; }
.toc { page-break-before: always; }
.toc h2 { font-size: 20pt; border-bottom: 1.5px solid #b08d57; padding-bottom: 3mm; }
.toc ol { list-style: none; padding: 0; }
.toc li { margin: 0 0 2.2mm; font-size: 10.2pt; }
.toc a { color: #1a1a1a; text-decoration: none; }
.coursebox { border: 1px solid #111; background: #fcfbf7; padding: 4mm 4.5mm; margin: 5mm 0 0; page-break-inside: avoid; }
.coursebox .cbk { font-family: 'JetBrains Mono', monospace; font-size: 6.6pt; letter-spacing: 1.6px; color: #8a6d3b; margin: 0 0 2mm; }
.coursebox p:last-child { margin: 0; }
a { color: #7a5c2e; text-decoration: none; border-bottom: .4px solid #d8c9a0; }
.toc a::after { content: leader('.') target-counter(attr(href), page); color: #8a6d3b; }
"""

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
    ("1", "Unease", "Pause. Name three objects. Breathe for one minute. Water. If it clears, you may continue; if it returns, go to Level 2."),
    ("2", "Sensory overload", "Stop. Light on. Flame out. Feet on the floor. Five seen, four heard, three touched, two smelled, one tasted. Do not continue that day."),
    ("3", "Loss of control or panic", "Stop speaking. Open the door. Leave the boundary. Call your trusted person and stay on the line until you can name the date, the place and the next action."),
    ("4", "Danger to self or others", "Do not argue with the content. Remove sharps and flames. Stay within sight. Call emergency services if there is any risk of injury."),
    ("5", "Medical or psychiatric emergency", "Call emergency services. Give the address. Say what was happening. Follow their instructions. Do not leave the person alone."),
]

DOC = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>GOETIA - The 72 Spirits</title><meta name="author" content="Cha0smagick Labs"><meta name="description" content="A field Goetia: the 72 spirits with their seals, ranks, legions, offices, descriptions and correspondences."></head>
<body>
<div class="cover">
  <img class="bg" src="assets/images/goetia-manual-cover.png" alt="">
  <div class="veil"></div>
  <div class="t">
    <div class="k">Cha0smagick Labs · Field Goetia</div>
    <h1>GOETIA</h1>
    <h2>The 72 Spirits, Their Seals and Their Offices</h2>
  </div>
  <div class="foot">FIELD EDITION · 72 ENTRIES · 2026</div>
</div>

<div class="titlepage">
  <div class="k">FIELD GOETIA</div>
  <h1>THE 72 SPIRITS</h1>
  <h2>Seals · Ranks · Legions · Offices · Descriptions</h2>
  <div class="rule"></div>
  <div class="meta">Cha0smagick Labs<br>Frater Alek0s<br>Field Edition 1.0 · December 2026<br>72 entries · public-domain seals</div>
</div>

<section class="section">
<h2>How to use this Goetia</h2>
<p>This is a working catalogue, not a promise of results. Each entry gives the spirit's seal, rank, legions, planet by rank, office and a short description drawn from the public Goetia tradition. The correspondences are labelled: the planet comes from the rank; the element, metal, colour and incense are derived through the standard Western schema and are not asserted by the Goetia itself.</p>
<p><strong>Source hierarchy.</strong> The catalogue is a manuscript tradition. Weyer's <em>Pseudomonarchia Daemonum</em> (1563) is the closest textual ancestor; the Lemegeton is the seventeenth-century compilation; Mathers and Crowley printed the Goetia in 1904; Peterson's 2001 edition is the standard critical text. The seals reproduced here are public-domain line drawings from the Goetia tradition.</p>
<p><strong>Safety.</strong> Read the protocol at the end before any session. If a session escalates, stop. The five-level protocol takes precedence over the ritual.</p>
<p class="small">The descriptions are summaries, not a critical edition. Where an edition matters, cite the edition you are using.</p>
<div class="coursebox">
<p class="cbk">CONTINUE IN THE COURSE</p>
<p>This catalogue is the companion to <strong>GOETIA: The 72 Spirits</strong>, the course. The lessons, the demonstrations and the field missions live there: <a href="https://hotmart.com/en/club/cha0smagick-labs-vip/products/9079189">open the Goetia course</a>.</p>
<p>For the other half of the practice, building and testing your own sigils, the companion course is <strong>Sigil Magic: The Complete Method</strong>: <a href="https://hotmart.com/en/club/cha0smagick-labs-vip/products/9134929">open the Sigil Magic course</a>.</p>
</div>
</section>

<nav class="toc">
<h2>Contents</h2>
<ol>
<li><a href="#spirits">The 72 spirits</a></li>
<li><a href="#script">The one-page script</a></li>
<li><a href="#safety">Safety protocol</a></li>
<li><a href="#app">Companion app</a></li>
<li><a href="#sources">Sources</a></li>
<li><a href="#log">Log template</a></li>
</ol>
</nav>

<section class="section" id="spirits">
<h2>The 72 spirits</h2>
<p>One entry per spirit. The seal is the working symbol; the rank sets the register; the legions are quoted from the catalogue; the office is what the spirit does. The planet is derived from the rank; the other correspondences are a working set, not a historical claim.</p>
</section>
{entries}

<section class="section" id="script">
<h2>The one-page script</h2>
<div class="script">
<p><strong>OPENING.</strong> “I stand within the boundary of [name]. I work under [authority]. This room is closed and this hour is set.”</p>
<p><strong>THE CALL.</strong> “I call [spirit], [rank], who [office in one sentence]. I call you by the name in [edition], and I ask you to attend this working.”</p>
<p><strong>THE CONSTRAINT.</strong> “I ask one thing: [specific, checkable request]. I will record what happens before I interpret it.”</p>
<p><strong>THE LICENCE.</strong> “I license you to depart. Go in peace, return to your place, and do not remain in this room, this hour, or my attention. This working is closed.”</p>
<p><strong>THE CLOSING SEAL.</strong> Close the seal or cover it. Extinguish or cover the flame. Open the window. Leave the boundary. Do something ordinary for twenty minutes.</p>
</div>
</section>

<section class="section" id="safety">
<h2>Safety protocol</h2>
<p>Do not open a session if any of these is true. They disqualify that day, not the person.</p>
<ol class="contra">{"".join(f"<li>{esc(c)}</li>" for c in CONTRA)}</ol>
<h3>The five levels</h3>
<table class="levels"><thead><tr><th>Level</th><th>Name</th><th>Action</th></tr></thead><tbody>
{"".join(f'<tr><td class="n">{n}</td><td class="lv">{esc(name)}</td><td>{esc(act)}</td></tr>' for n, name, act in LEVELS)}
</tbody></table>
<p>If the session reached Level 2 or above, the ritual is closed by the stop. Restore the room, the body and orientation; contact a trusted person; do not repeat for 72 hours; write the incident record the same day.</p>
</section>

<section class="section app" id="app">
<h2>Companion app</h2>
<p><strong>Goetia: 72 Spirits Guide</strong> — Android. The 72 spirits, their seals and a structured ritual log in one app. One-time payment, offline, no subscription.</p>
<img src="assets/images/goetia-app-qr.png" alt="QR code for the Goetia app on Google Play">
<p class="url"><a href="https://play.google.com/store/apps/details?id=com.cha0smagick.sigilgeneratorfinal">https://play.google.com/store/apps/details?id=com.cha0smagick.sigilgeneratorfinal</a></p>
<p class="small">Course: <a href="https://hotmart.com/en/club/cha0smagick-labs-vip/products/9079189">GOETIA, The 72 Spirits</a> · Public page: <a href="https://cha0smagicklabs.com/books/goetia-72-spirits-course.html">cha0smagicklabs.com/books/goetia-72-spirits-course.html</a></p>
</section>

<section class="section" id="sources">
<h2>Sources</h2>
<p><strong>Johann Weyer, Pseudomonarchia Daemonum (1563).</strong> The closest textual ancestor: 69 spirits with ranks, legions and offices.</p>
<p><strong>The Lemegeton Clavicula Salomonis.</strong> Seventeenth-century manuscript compilation in five books; the Goetia is Book I.</p>
<p><strong>S. L. MacGregor Mathers and Aleister Crowley, The Book of the Goetia of Solomon the King (1904).</strong> The first printed edition of the Goetia, with Crowley's additions.</p>
<p><strong>Joseph H. Peterson, The Lesser Key of Solomon (Weiser, 2001).</strong> The standard critical edition; collates the Sloane manuscripts and prints all five books.</p>
<p><strong>Skinner and Rankine, The Goetia of Dr Rudd.</strong> A manuscript-based edition with a different ritual layer.</p>
<p><strong>Seals:</strong> public-domain line drawings from the Goetia tradition, via Wikimedia Commons.</p>
<p class="small">Course and updates: <a href="https://hotmart.com/en/club/cha0smagick-labs-vip/products/9079189">GOETIA, The 72 Spirits</a> · <a href="https://cha0smagicklabs.com/books/goetia-72-spirits-course.html">public page</a></p>
</section>

<section class="section" id="log">
<h2>Log template</h2>
<div class="log">
<p><strong>Date / hour / edition:</strong></p><div class="line"></div>
<p><strong>Spirit / rank / legions:</strong></p><div class="line"></div>
<p><strong>Request (one sentence, checkable):</strong></p><div class="line"></div>
<p><strong>What happened (description before interpretation):</strong></p><div class="line"></div><div class="line"></div><div class="line"></div>
<p><strong>What I expected:</strong></p><div class="line"></div>
<p><strong>What I concluded, and why:</strong></p><div class="line"></div><div class="line"></div>
<p><strong>Level reached / close time:</strong></p><div class="line"></div>
</div>
<p class="small">Ten lines. Written the same day. The log is the instrument.</p>
</section>
</body></html>"""

os.makedirs(os.path.join(ROOT, "output"), exist_ok=True)
open(os.path.join(ROOT, "output/GOETIA-The-72-Spirits.html"), "w", encoding="utf-8").write(DOC)
HTML(string=DOC, base_url=ROOT).write_pdf(
    os.path.join(ROOT, "output/GOETIA-The-72-Spirits.pdf"),
    stylesheets=[CSS(string=CSS_TEXT)],
)
print("PDF written")
