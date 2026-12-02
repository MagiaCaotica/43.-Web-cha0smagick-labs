# -*- coding: utf-8 -*-
"""Builds GOETIA-style editorial PDF for the Sigil course."""
import json, os, re, html
from weasyprint import HTML, CSS
from markupsafe import escape as html_escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT = os.path.join(ROOT, "sigil-course", "content")
FIG = os.path.join(ROOT, "sigil-course", "figures")
IMG = os.path.join(ROOT, "assets", "images")

COURSE = "https://hotmart.com/en/club/cha0smagick-labs-vip/products/9134929"
LANDING = "https://cha0smagicklabs.com/books/sigil-magic-course.html"
APP = "https://play.google.com/store/apps/details?id=com.cha0smagick.sigilgeneratorfinal"

MARK = re.compile(r"<!--LESSON:\s*([\d\-]+)\s*\|\s*(.*?)-->")

INTROS = {
    "1": ["Define a sigil in one sentence, and separate it from a prayer and a seal.",
          "Name the four stages and the failure mode of each.",
          "Tell the difference between what is documented, what is modelled and what is claimed."],
    "2": ["Write a statement that passes the pointing, witness and agency tests.",
          "Diagnose the five failure modes and fix each in one line.",
          "Pre-register the evidence, the disconfirmation and the action before the ritual."],
    "3": ["Build a glyph with letter elimination, a personal alphabet, a kamea, or pictorially.",
          "Run the three quality checks and the five checks for generated sigils.",
          "Verify a magic square before you trust it."],
    "4": ["Choose a route that suits your body and your room.",
          "Run the fifteen-minute session from memory.",
          "Recognise the stop rules and the two absolute prohibitions."],
    "5": ["Release a working with one irreversible gesture.",
          "Keep a log that resists hindsight.",
          "Evaluate with base rates, a control sigil and a clean verdict."],
    "6": ["Layer sigils without losing falsifiability.",
          "Handle requests that involve other people, and refuse the ones that fail consent.",
          "Assemble a grimoire, including the failures section."],
}

MODULES = [
    ("1", "What a Sigil Is", "Definition, history, psychology, evidence, safety.", "sigil-m1.png"),
    ("2", "The Statement", "Turning a desire into a testable outcome.", "sigil-m2.png"),
    ("3", "Construction", "Five methods, from letter elimination to the kamea.", "sigil-m3.png"),
    ("4", "Gnosis and Charging", "The altered state, the routes, the fifteen-minute session.", "sigil-m4.png"),
    ("5", "Release, Record, Evaluate", "Closing the working and testing the result.", "sigil-m5.png"),
    ("6", "Mastery", "Layered sigils, other people, group work, your grimoire.", "sigil-m6.png"),
]


def parse_module(num):
    path = os.path.join(CONTENT, f"m{num}.html")
    text = open(path, encoding="utf-8").read()
    parts = MARK.split(text)
    lessons = []
    # parts: ['', id, title, body, id, title, body, ...]
    for i in range(1, len(parts), 3):
        body = re.sub(r"^\s*<h2>.*?</h2>", "", parts[i + 2], count=1, flags=re.S)
        lessons.append({"id": parts[i], "title": parts[i + 1].strip(), "html": body})
    return lessons


def rel(path):
    return os.path.relpath(path, ROOT).replace("\\", "/")


def figure(name, caption=""):
    p = os.path.join(FIG, name)
    if not os.path.exists(p):
        return ""
    cap = f'<p class="figcap">{html.escape(caption)}</p>' if caption else ""
    return f'<figure class="fig"><img src="{rel(p)}" alt="{html_escape(caption or name)}">{cap}</figure>'


def box_class(body):
    # wrap first <h4> of mission/check boxes is already in markup
    return body


lessons_all = {n: parse_module(n) for n, *_ in MODULES}

quiz = json.load(open(os.path.join(CONTENT, "quiz.json"), encoding="utf-8"))

# ---------- sections ----------
cover_img = os.path.join(IMG, "sigil-course-cover.png")

toc_rows = []
module_html = []

for num, title, subtitle, header in MODULES:
    img = os.path.join(IMG, header)
    hero = ""
    if os.path.exists(img):
        hero = f'<div class="mhero"><img src="{rel(img)}" alt=""></div>'
    toc_rows.append(f'<li class="tocmod"><a href="#m{num}">Module {num} — {html.escape(title)}</a></li>')
    body = []
    for les in lessons_all[num]:
        lid = les["id"].replace("-", "l")
        toc_rows.append(f'<li class="toclesson"><a href="#{lid}">{html.escape(les["title"])}</a></li>')
        figure_block = ""
        if les["id"] == "1-1":
            figure_block = figure("system.svg", "The four stages. Each one has a failure mode; the course is mostly about the failure modes.")
        if les["id"] == "3-1":
            figure_block = figure("letters.svg", "Letter elimination, worked. The last step is the one that matters: the mark must stop reading as text.")
        if les["id"] == "4-1":
            figure_block = figure("gnosis.svg", "The gnosis spectrum. Both ends do the same job: they stop the commentary.")
        head = "" if les["title"].lower() == title.lower() else f'<h3>{html.escape(les["title"])}</h3>'
        body.append(f'<section class="lesson" id="{lid}">{head}{figure_block}{les["html"]}</section>')
    module_html.append(f'''
<section class="module" id="m{num}">
  {hero}
  <div class="mhead">
    <div class="mk">MODULE {num}</div>
    <h2>{html.escape(title)}</h2>
    <p class="msub">{html.escape(subtitle)}</p>
    <div class="mintro">
      <p class="mintrolabel">BY THE END OF THIS MODULE YOU CAN</p>
      <ul>{"".join(f"<li>{html.escape(x)}</li>" for x in INTROS[num])}</ul>
      <p class="mlink"><a href="{COURSE}">Open Module {num} in the course →</a></p>
    </div>
  </div>
  {"".join(body)}
</section>''')

# quiz pages
quiz_html = []
for block in quiz:
    n = block["m"]
    rows = "".join(
        f'<div class="q"><span class="qn">{i+1}.</span><span>{html.escape(q)}</span><div class="qline"></div></div>'
        for i, (q, a) in enumerate(block["q"])
    )
    quiz_html.append(f'<section class="quizpage"><h3>Module {n} — Review</h3><p class="small">Ten questions. Write the answer, then check the key at the end. A score below seven means reread the module; it does not mean you failed.</p>{rows}</section>')

answers = []
for block in quiz:
    n = block["m"]
    rows = "".join(f'<li><strong>{i+1}.</strong> {html.escape(a)}</li>' for i, (q, a) in enumerate(block["q"]))
    answers.append(f'<div class="akey"><h4>Module {n}</h4><ol>{rows}</ol></div>')

TOC = "".join(toc_rows)

DOC = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>Sigil Magic — The Complete Method</title>
<meta name="author" content="Cha0smagick Labs">
<meta name="description" content="A complete, evidence-labelled method for creating, charging, releasing and testing sigils.">
</head>
<body>

<div class="cover">
  <img class="bg" src="{rel(cover_img)}" alt="">
  <div class="veil"></div>
  <div class="ct">
    <div class="k">Cha0smagick Labs · Field Course</div>
    <h1>SIGIL<br>MAGIC</h1>
    <h2>The Complete Method</h2>
  </div>
  <div class="cf">27 LESSONS · 60 QUESTIONS · 30-DAY CAMPAIGN · 2026</div>
</div>

<div class="titlepage">
  <div class="k">FIELD COURSE</div>
  <h1>SIGIL MAGIC</h1>
  <h2>The Complete Method</h2>
  <div class="rule"></div>
  <div class="meta">Cha0smagick Labs<br>Frater Alek0s<br>First edition · December 2026<br>27 lessons · 60 questions · 30-day campaign</div>
</div>

<section class="section">
<h2>How to use this book</h2>
<p class="lead">This is the printed companion to the course. The course has the lessons and the missions; this book has the method, the numbers and the record.</p>
<p>Work in order. Each lesson ends with a field mission of fifteen to twenty-five minutes and a self-check. Do the mission before the next lesson; the practice is the course, the reading is only the map.</p>
<p>Every claim is labelled. That is not decoration: it is the difference between a practice you can keep for thirty years and a story you have to defend.</p>
<table class="labels">
<tr><th>Label</th><th>What it means</th></tr>
<tr><td>DOCUMENTED</td><td>A historical fact, checkable in a cited source.</td></tr>
<tr><td>OPERATIONAL MODEL</td><td>A model that makes the procedure work; not a claim about the universe.</td></tr>
<tr><td>EVIDENCE</td><td>A finding from peer-reviewed research, cited in the sources.</td></tr>
<tr><td>DECLARED CONJECTURE</td><td>Untestable, stated as belief, sold as nothing.</td></tr>
</table>
{figure("system.svg", "The machine, in one line. Everything else is quality control.")}
<p class="small">The course lives at <a href="{COURSE}">{COURSE}</a>. The companion app is on Google Play: <a href="{APP}">Sigil Generator</a>. The public page, with the free sample lesson, is at <a href="{LANDING}">{LANDING}</a>.</p>
</section>

<nav class="toc">
<h2>Contents</h2>
<ol>{TOC}
<li class="tocmod"><a href="#quiz">Review: 60 questions</a></li>
<li class="tocmod"><a href="#campaign">The 30-day campaign</a></li>
<li class="tocmod"><a href="#log">Log template</a></li>
<li class="tocmod"><a href="#trouble">Troubleshooting</a></li>
<li class="tocmod"><a href="#sources">Sources and further reading</a></li>
</ol>
</nav>

{"".join(module_html)}

<section class="section" id="quiz">
<h2>Review: 60 questions</h2>
<p>Ten per module. Answer in writing before you check the key. The point is not the score; the point is finding the lesson you skimmed.</p>
<p class="small">The key begins on the page after the last question block.</p>
</section>
{"".join(quiz_html)}

<section class="section" id="answers">
<h2>Answer key</h2>
<p class="small">Mark your own answers strictly. A generous marker is a student who learns nothing.</p>
{"".join(answers)}
</section>

<section class="section" id="campaign">
<h2>The 30-day campaign</h2>
<p>Four workings, four weeks, one review. Print this page and fill the dates.</p>
<table class="camp">
<tr><th>Week</th><th>Working</th><th>Statement</th><th>Pre-registered evidence</th><th>Action (72 h)</th><th>Verdict</th></tr>
<tr><td>1</td><td>Behavioural</td><td></td><td></td><td></td><td></td></tr>
<tr><td>2</td><td>Internal</td><td></td><td></td><td></td><td></td></tr>
<tr><td>3</td><td>Outcome</td><td></td><td></td><td></td><td></td></tr>
<tr><td>4</td><td>Control: same intention, no ritual</td><td></td><td></td><td></td><td></td></tr>
</table>
<h3>The Sunday review</h3>
<ol>
<li>Read the week's entries. Count hits, misses, partials, intrusions.</li>
<li>Write one sentence on what changes next week.</li>
<li>Do not add a method until the current one has run four times.</li>
</ol>
<h3>The day-30 audit</h3>
<ol>
<li>How many sigils did I make, and how many did I complete?</li>
<li>How many met the pre-registered evidence?</li>
<li>Did the ritual-free block move at the same rate as the others?</li>
<li>Which method produced the clearest logs?</li>
<li>What will I stop doing?</li>
</ol>
</section>

<section class="section" id="log">
<h2>Log template</h2>
<p class="small">One page per sigil. The verdict goes first; the story goes last, clearly labelled.</p>
<div class="log">
<p><strong>Date / hour</strong></p><div class="line"></div>
<p><strong>Statement (verbatim)</strong></p><div class="line"></div>
<p><strong>Method</strong> (letters · alphabet · kamea · pictorial · generated)</p><div class="line"></div>
<p><strong>Route and duration</strong> (breath · movement · narrowing · minutes)</p><div class="line"></div>
<p><strong>Pre-registered evidence</strong> — what counts as a hit</p><div class="line"></div>
<p><strong>Pre-registered disconfirmation</strong> — what counts as a miss</p><div class="line"></div>
<p><strong>Action within 72 hours</strong></p><div class="line"></div>
<p><strong>Release method</strong></p><div class="line"></div>
<p><strong>Intrusions</strong> (date · one line · no interpretation)</p><div class="line"></div><div class="line"></div>
<p><strong>Verdict at close</strong> (yes · no · partial)</p><div class="line"></div>
<p><strong>Interpretation</strong> (separate from the verdict)</p><div class="line"></div><div class="line"></div>
</div>
</section>

<section class="section" id="trouble">
<h2>Troubleshooting</h2>
<table class="trouble">
<tr><th>Symptom</th><th>Likely cause</th><th>Fix</th></tr>
<tr><td>Nothing happens, ever</td><td>Vague or unverifiable statement</td><td>Add a date and a witness</td></tr>
<tr><td>Nothing happens, sometimes</td><td>No action after release</td><td>Define the 72-hour step before charging</td></tr>
<tr><td>It "works" too often</td><td>Vague criterion, high base rate</td><td>Add a control sigil and base rates</td></tr>
<tr><td>You keep recharging</td><td>No physical release</td><td>Burn, bury or seal; one gesture</td></tr>
<tr><td>You feel worse after</td><td>State too intense, or unresolved situation</td><td>Shorter session, gentler route, solve the situation</td></tr>
<tr><td>You cannot remember the glyph</td><td>Too complex</td><td>Simplify; keep the file and the statement</td></tr>
<tr><td>You dread the ritual</td><td>Obligation, not intention</td><td>Stop for two weeks; the practice is optional</td></tr>
</table>
<h3>The twelve-month path</h3>
<table class="path">
<tr><th>Months</th><th>Practice</th><th>Measure</th></tr>
<tr><td>1–3</td><td>One sigil a week, one method, one route</td><td>Completion rate</td></tr>
<tr><td>4–6</td><td>Add kamea and pictorial, one campaign each</td><td>Which method gives the clearest logs</td></tr>
<tr><td>7–9</td><td>Control sigil in every campaign</td><td>Hits vs control</td></tr>
<tr><td>10–12</td><td>Review the index, write the failures section</td><td>What to keep, what to drop</td></tr>
</table>
</section>

<section class="section" id="glossary">
<h2>Glossary</h2>
<p class="small">One line each. The first place to look when a term appears before its lesson.</p>
<table class="gloss">
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Sigil</td><td>A statement of intent compressed into a glyph, charged and released.</td></tr>
<tr><td>Seal</td><td>A fixed symbol copied from a grimoire, not made by the operator.</td></tr>
<tr><td>Talisman</td><td>A charged object kept rather than released.</td></tr>
<tr><td>Statement</td><td>One sentence, one outcome, eight words or fewer.</td></tr>
<tr><td>Glyph</td><td>The drawing: the statement turned into a shape that no longer reads as words.</td></tr>
<tr><td>Charge</td><td>Holding the glyph once, at the peak of an altered state.</td></tr>
<tr><td>Gnosis</td><td>An altered state used as the power supply of the working; an operational term.</td></tr>
<tr><td>Inhibitory</td><td>Gnosis reached by reducing input: stillness, darkness, slow breath.</td></tr>
<tr><td>Excitatory</td><td>Gnosis reached by increasing input: movement, drumming, fast rhythm.</td></tr>
<tr><td>Release</td><td>One irreversible physical gesture that ends the working.</td></tr>
<tr><td>Kamea</td><td>A magic square in which every row, column and diagonal has the same sum.</td></tr>
<tr><td>Alphabet of desire</td><td>A personal set of shapes, one per letter, used to write a statement in private script.</td></tr>
<tr><td>Rose</td><td>A disc of letters joined across the rim to generate a line figure.</td></tr>
<tr><td>Pre-registration</td><td>Statement, evidence, disconfirmation and action, written before the ritual.</td></tr>
<tr><td>Base rate</td><td>The probability the outcome would have had without the working.</td></tr>
<tr><td>Disconfirmation</td><td>What you would have to see to conclude the working did nothing.</td></tr>
<tr><td>Control working</td><td>The same intention and action plan, with the ritual removed.</td></tr>
<tr><td>Intrusion</td><td>The thought returning after release; recorded, not interpreted.</td></tr>
<tr><td>Surrogate</td><td>Doing a working on behalf of someone else; changes the operator, not the other person.</td></tr>
<tr><td>Calibration</td><td>Whether your stated probabilities match how often things happen.</td></tr>
</table>
<p class="small">Standing terms in the tradition, used here with the meaning above: charge, banishing, licence to depart, book of results.</p>
</section>

<section class="section" id="models">
<h2>Six model answers</h2>
<p>One per module, short on purpose. Compare your own work against these; they are not the only right answer, but they show the standard.</p>
<div class="model"><p class="notetitle">1 · THE BOUNDARY (MODULE 1)</p>
<p>"I will not sigil for anyone's decision but my own. If a session goes past unease, I stop, open the door, and call Ana on +00 000 000 000. This working is closed."</p></div>
<div class="model"><p class="notetitle">2 · THE STATEMENT (MODULE 2)</p>
<p>"I send the proposal by the 15th." One verb, one object, eight words, dated, and the cause is mine. Evidence: the sent email. Disconfirmation: the 16th with nothing sent. Action: open the draft today.</p></div>
<div class="model"><p class="notetitle">3 · THE GLYPH (MODULE 3)</p>
<p>Statement in capitals, vowels out, repeats out, letters overlapped until the word disappears. The check is not beauty: squint, ask a stranger, hold it in one glance. If it still reads, it is not finished.</p></div>
<div class="model"><p class="notetitle">4 · THE SESSION (MODULE 4)</p>
<p>Text sent: "starting, back in twenty". Four in, six out, five minutes. Glyph picked up at minute five. Held once at minute seven. Looked away, exhaled, window open. Twenty minutes of washing up. Five lines in the log, same day.</p></div>
<div class="model"><p class="notetitle">5 · THE LOG LINE (MODULE 5)</p>
<p>12 Mar, 22:10. Base rate 40%. Evidence: proposal sent. Disconfirmation: nothing sent by the 16th. Verdict: yes, sent on the 14th. Interpretation: I wrote it on the 13th, the day after the session, which is what I said I would do.</p></div>
<div class="model"><p class="notetitle">6 · THE REFUSAL (MODULE 6)</p>
<p>"I can make a sigil with you, for an outcome you name, and I will tell you what it does and does not claim. I will not make one to change someone else's mind, and I will not do it instead of the medical or legal thing you need."</p></div>
</section>

<section class="section" id="sources">
<h2>Sources and further reading</h2>
<p><strong>Primary.</strong> Austin Osman Spare, <em>The Book of Pleasure (Self-Love): The Psychology of Ecstasy</em> (1913); <em>The Focus of Life</em> (1921). Ray Sherwin, <em>The Book of Results</em> (1978). Peter J. Carroll, <em>Liber Null</em> (1978); <em>Psychonaut</em> (1987). Jan Fries, <em>Visual Magick</em> (1992). Grant Morrison, <em>Pop Magic!</em> (in <em>Book of Lies</em>, 2002). Gordon White, <em>The Chaos Protocols</em> (2016).</p>
<p><strong>Grimoire background.</strong> Heinrich Cornelius Agrippa, <em>De Occulta Philosophia</em>, Book II (1533) for the planetary squares. <em>The Key of Solomon</em> and the <em>Ars Goetia</em> for the seal tradition.</p>
<p><strong>Psychology.</strong> Gollwitzer, P. M. (1999). Implementation intentions. <em>American Psychologist</em>, 54(7). Brooks, A. W. et al. (2016). Don't stop believing: rituals improve performance by decreasing anxiety. <em>OBHDP</em>, 137. Hobson, N. M. et al. (2018). The psychology of rituals: an integrative review. <em>PSPR</em>, 22(2). Wegner, D. M. et al. (1987). Paradoxical effects of thought suppression. <em>JPSP</em>, 53(1). Chapman, L. J. &amp; Chapman, J. P. (1967). Genesis of popular but erroneous psychodiagnostic observations. <em>JAP</em>, 72(3). Nickerson, R. S. (1998). Confirmation bias: a ubiquitous phenomenon. <em>Review of General Psychology</em>, 2(2). Kay, A. C. et al. (2009). Compensatory control. <em>Current Directions in Psychological Science</em>, 18(5). Kaptchuk, T. J. et al. (2010). Placebos without deception. <em>PLoS ONE</em>, 5(12).</p>
<p><strong>The closest test of intention at a distance.</strong> Benson, H. et al. (2006). Study of the Therapeutic Effects of Intercessory Prayer (STEP). <em>American Heart Journal</em>, 151(4).</p>
<p><strong>Safety.</strong> Hyperventilation and breathwork risk: standard resuscitation guidance on hypocapnia and syncope; drowning risk in water-based breathwork. Nothing in this book replaces clinical advice.</p>
<div class="appbox">
<h3>Continue in the course</h3>
<p>27 lessons, the 30-day campaign and the printable manual. One-time payment, lifetime access.</p>
<p><a href="{COURSE}">{COURSE}</a></p>
<h3>Companion app</h3>
<p><strong>Sigil Generator</strong> — Android. Generate, store and record sigils offline.</p>
<p><a href="{APP}">{APP}</a></p>
<p class="small">Cha0smagick Labs · <a href="{LANDING}">sigil-magic-course</a> · 2026</p>
</div>
</section>

</body></html>"""

CSS_TEXT = """
@page {
  size: A4;
  margin: 20mm 17mm 18mm 17mm;
  @top-left { content: "SIGIL MAGIC · THE COMPLETE METHOD"; font-family: 'JetBrains Mono', monospace; font-size: 6.3pt; letter-spacing: 1.6px; color: #8a6d3b; }
  @top-right { content: "Cha0smagick Labs"; font-family: 'JetBrains Mono', monospace; font-size: 6.3pt; color: #8a6d3b; }
  @bottom-right { content: counter(page); font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #555; }
  @bottom-left { content: "Field edition · 2026"; font-family: 'JetBrains Mono', monospace; font-size: 6.3pt; color: #999; }
}
@page cover { margin: 0; @top-left { content: none; } @top-right { content: none; } @bottom-right { content: none; } @bottom-left { content: none; } }
@page front { @bottom-right { content: none; } @bottom-left { content: none; } }
html { font-family: Georgia, 'DejaVu Serif', serif; color: #1a1a1a; }
body { margin: 0; font-size: 10.1pt; line-height: 1.52; }
.cover { page: cover; width: 210mm; height: 297mm; position: relative; overflow: hidden; background: #0a0a0a; }
.cover .bg { position: absolute; top: 0; left: 0; width: 210mm; height: 297mm; }
.cover .veil { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.62) 0%, rgba(0,0,0,.10) 45%, rgba(0,0,0,.82) 100%); }
.cover .ct { position: absolute; left: 20mm; right: 20mm; bottom: 46mm; color: #e8d5a8; }
.cover .k { font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; letter-spacing: 4px; text-transform: uppercase; color: #c9a84c; margin-bottom: 6mm; }
.cover h1 { font-size: 46pt; line-height: .96; margin: 0 0 5mm; font-weight: normal; letter-spacing: 3px; color: #e8d5a8; }
.cover h2 { font-size: 14pt; font-weight: normal; font-style: italic; color: #d8c9a0; margin: 0; border: none; }
.cover .cf { position: absolute; left: 20mm; right: 20mm; bottom: 18mm; color: #c9a84c; font-family: 'JetBrains Mono', monospace; font-size: 6.8pt; letter-spacing: 2px; }
.titlepage { page: front; page-break-before: always; padding-top: 34mm; text-align: center; }
.titlepage .k { font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; letter-spacing: 3px; color: #8a6d3b; }
.titlepage h1 { font-size: 32pt; font-weight: normal; margin: 8mm 0 3mm; letter-spacing: 2px; }
.titlepage h2 { font-size: 12pt; font-weight: normal; font-style: italic; color: #555; margin: 0 0 14mm; border: none; }
.titlepage .meta { font-family: 'JetBrains Mono', monospace; font-size: 8.2pt; color: #555; line-height: 2; }
.titlepage .rule { width: 40mm; height: 1px; background: #b08d57; margin: 12mm auto; }
.section, .module { page-break-before: always; }
.quizpage { break-inside: avoid; margin-bottom: 6mm; }
h2 { font-size: 21pt; font-weight: normal; margin: 0 0 5mm; padding-bottom: 3mm; border-bottom: 1.4px solid #b08d57; }
h3 { font-size: 14.5pt; font-weight: normal; margin: 7mm 0 2.5mm; color: #111; }
h4 { font-family: 'JetBrains Mono', monospace; font-size: 7pt; letter-spacing: 1.8px; color: #8a6d3b; margin: 0 0 1.5mm; text-transform: uppercase; }
p { margin: 0 0 2.8mm; text-align: justify; hyphens: auto; }
.lead { font-size: 11.6pt; color: #333; font-style: italic; }
.small { font-size: 8.4pt; color: #666; }
ul, ol { margin: 0 0 3mm; padding-left: 5.5mm; }
li { margin-bottom: 1.2mm; }
a { color: #7a5c2e; text-decoration: none; border-bottom: .4px solid #d8c9a0; }
table { border-collapse: collapse; width: 100%; font-size: 8.6pt; margin: 3mm 0 4mm; page-break-inside: avoid; }
th { background: #111; color: #e8d5a8; font-family: 'JetBrains Mono', monospace; font-size: 6.4pt; letter-spacing: .4px; text-align: left; padding: 1.8mm 1.4mm; font-weight: normal; vertical-align: top; }
td { border-bottom: .4px solid #ddd; padding: 1.8mm 1.4mm; vertical-align: top; }
table.kamea { width: auto; margin: 3mm auto 4mm; font-family: 'JetBrains Mono', monospace; font-size: 9pt; }
table.kamea td { border: .5px solid #b08d57; width: 11mm; height: 9mm; text-align: center; padding: 0; }
.mhero { margin: -2mm -17mm 5mm; height: 62mm; overflow: hidden; }
.mhero img { width: 210mm; height: 62mm; object-fit: cover; }
.mintro { border-top: .8px solid #b08d57; margin-top: 5mm; padding-top: 3mm; }
.mintrolabel { font-family: "JetBrains Mono", monospace; font-size: 6.6pt; letter-spacing: 1.6px; color: #8a6d3b; margin: 0 0 2mm; }
.mintro ul { font-size: 9.4pt; margin-bottom: 3mm; }
.mintro li { margin-bottom: 1.4mm; }
.mk { font-family: 'JetBrains Mono', monospace; font-size: 7pt; letter-spacing: 3px; color: #8a6d3b; }
.mhead h2 { margin: 2mm 0 2mm; }
.msub { font-style: italic; color: #555; margin-bottom: 2mm; }
.mlink { font-family: 'JetBrains Mono', monospace; font-size: 7.2pt; margin-bottom: 6mm; }
.lesson { page-break-before: auto; }
.lesson h3 { font-size: 17pt; margin-top: 9mm; border-top: .5px solid #ddd; border-bottom: none; padding-top: 5mm; padding-bottom: 0; break-after: avoid; }
.module .lesson:first-of-type { page-break-before: avoid; }
.module .lesson:first-of-type h3 { border-top: none; margin-top: 2mm; padding-top: 0; }
.mission { background: #111; color: #e8d5a8; padding: 3.5mm 4.5mm; margin: 4mm 0 3mm; page-break-inside: avoid; }
.mission h4 { color: #c9a84c; }
.mission p { margin: 0; color: #e8d5a8; }
.check { border: .8px solid #b08d57; padding: 3mm 4.5mm; margin: 3mm 0; page-break-inside: avoid; }
.check h4 { color: #8a6d3b; }
.check p { margin: 0; font-size: 9.6pt; }
figure.fig { margin: 4mm 0 5mm; text-align: center; page-break-inside: avoid; }
figure.fig img { width: 100%; max-width: 165mm; }
.figcap { font-family: 'JetBrains Mono', monospace; font-size: 6.6pt; color: #777; text-align: center; margin-top: 1.5mm; }
.toc { page-break-before: always; }
.toc h2 { font-size: 21pt; }
.toc ol { list-style: none; padding: 0; margin: 0; }
.toc li { margin: 0 0 1.4mm; font-size: 9.6pt; }
.toc a { color: #1a1a1a; text-decoration: none; border: none; }
.toc a::after { content: leader('.') target-counter(attr(href), page); color: #8a6d3b; }
.toc li.tocmod { margin-top: 2.4mm; font-family: 'JetBrains Mono', monospace; font-size: 8.2pt; letter-spacing: .6px; text-transform: uppercase; }
.toc li.toclesson { padding-left: 5mm; font-size: 9.2pt; color: #333; }
.quizpage h3 { margin-top: 0; font-size: 15pt; }
.q { margin-bottom: 3.6mm; page-break-inside: avoid; }
.qn { font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #8a6d3b; margin-right: 2mm; }
.qline { border-bottom: .4px solid #ccc; height: 5mm; margin-top: 1mm; }
.qtext { font-size: 9.6pt; }
.akey { page-break-inside: avoid; margin-bottom: 4mm; }
.akey h4 { font-size: 7.4pt; }
.akey ol { padding-left: 5mm; }
.akey li { font-size: 8.6pt; margin-bottom: 1.6mm; }
table.camp td { height: 10mm; }
table.camp th:nth-child(1), table.camp td:nth-child(1) { width: 12mm; }
table.camp th:nth-child(2), table.camp td:nth-child(2) { width: 24mm; }
.log { border: .8px solid #111; padding: 4mm 4.5mm; }
.log p { margin: 0 0 1mm; font-size: 8.8pt; }
.log .line { border-bottom: .4px solid #bbb; height: 6mm; margin-bottom: 1.6mm; }
.appbox { border-top: 1.4px solid #b08d57; margin-top: 6mm; padding-top: 4mm; page-break-inside: avoid; }
.appbox h3 { margin-top: 0; }
.appbox p { font-size: 9pt; }
table.trouble td { font-size: 8.4pt; }
table.path td { font-size: 8.6pt; }
table.gloss td { font-size: 8.4pt; }
table.gloss td:first-child { width: 34mm; font-family: 'JetBrains Mono', monospace; font-size: 7.4pt; }
.model { border-left: 2mm solid #b08d57; padding: 2mm 4mm; margin: 0 0 4mm; page-break-inside: avoid; }
.model p { margin: 0; font-size: 9.4pt; }
"""

os.makedirs(os.path.join(ROOT, "output"), exist_ok=True)
open(os.path.join(ROOT, "output", "SIGIL-MAGIC.html"), "w", encoding="utf-8").write(DOC)
HTML(string=DOC, base_url=ROOT).write_pdf(
    os.path.join(ROOT, "output", "SIGIL-MAGIC.pdf"),
    stylesheets=[CSS(string=CSS_TEXT)],
)
print("PDF written")
