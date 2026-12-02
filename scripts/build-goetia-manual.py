# -*- coding: utf-8 -*-
import json, html, os
from weasyprint import HTML, CSS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = json.load(open(os.path.join(ROOT, "data/goetia-72.json"), encoding="utf-8"))

def esc(s):
    return html.escape(str(s))

def short(s, n=170):
    s = " ".join(str(s).split())
    return s if len(s) <= n else s[: n - 1].rsplit(" ", 1)[0] + "…"

# ---------------------------------------------------------------- quizzes
QUIZZES = [
    ("Module 1 — What the Goetia actually is", [
        ("The Goetia is the first book of which compilation?", ["The Lemegeton", "The Heptameron", "The Picatrix", "The Grand Grimoire"], 0),
        ("The first printed edition of the Goetia appeared in…", ["1563", "1663", "1904", "2001"], 2),
        ("The closest textual ancestor of the catalogue is…", ["Weyer's Pseudomonarchia Daemonum", "The Testament of Solomon", "The Ars Notoria", "The Key of Solomon"], 0),
        ("Weyer's 1563 list contains how many spirits?", ["72", "69", "64", "80"], 1),
        ("The standard critical edition today is…", ["Mathers-Crowley 1904", "Peterson 2001", "Skinner-Rankine 2010", "Weyer 1563"], 1),
        ("Crowley's 1904 edition added, among other things…", ["The 72 seals", "A preliminary invocation from Enochian sources", "The five cabinets", "The 17 contraindications"], 1),
        ("The five cabinets (Jet, Eth, Oth, Phe, Dof) are…", ["A medieval classification", "A modern operational framework", "Part of Weyer's list", "A zodiac system"], 1),
        ("The claim of a printed 1663 Latin edition is…", ["Correct", "A manuscript date mistaken for a printed edition", "The first Peterson edition", "A Crowley addition"], 1),
        ("The rank counts in the 72 are…", ["9 kings, 23 dukes, 15 marquises, 12 presidents, 7 princes, 5 earls, 1 knight", "8 kings, 24 dukes, 14 marquises, 12 presidents, 8 princes, 5 earls, 1 knight", "9 kings, 20 dukes, 15 marquises, 15 presidents, 7 princes, 5 earls, 1 knight", "10 kings, 23 dukes, 15 marquises, 12 presidents, 7 princes, 4 earls, 1 knight"], 0),
        ("The question “which edition?” protects you from…", ["Reading the seals", "Conflating manuscript, translation and interpretation", "Learning the offices", "Using the app"], 1),
    ]),
    ("Module 2 — The 72 spirits in working order", [
        ("The first filter when choosing a spirit is…", ["Fame", "Office", "Colour", "Legion count"], 1),
        ("Rank primarily sets…", ["The seal", "The register and the legions", "The price", "The zodiac range"], 1),
        ("The legion numbers are best read as…", ["Census data", "Rhetoric of authority", "A planetary table", "A safety rule"], 1),
        ("The cabinet is used as…", ["History", "A modern tie-breaker", "A rank", "A seal"], 1),
        ("A usable request must be…", ["Vague", "Checkable", "Secret", "Long"], 1),
        ("Choosing the famous spirit and inventing a task is…", ["The standard method", "A common failure", "A rank protocol", "A cabinet rule"], 1),
        ("Which spirits are associated with hidden things in this course?", ["Bael, Agares, Vassago", "Furcas, Orobas, Vapula", "Bune, Bifrons, Alloc", "Paimon, Beleth, Purson"], 0),
        ("Which spirit is associated with recovering stolen goods?", ["Andromalius", "Amon", "Sitri", "Zagan"], 0),
        ("By rank, a King is associated with…", ["The Sun", "The Moon", "Mercury", "Saturn"], 0),
        ("The Goetia does not assign which of these per spirit?", ["Rank", "Legions", "Office", "Planet, element, metal, colour, incense and zodiac"], 3),
    ]),
    ("Module 3 — Before you call anything", [
        ("The five inputs of the go/no-go decision are…", ["Room, operator, text, record, check-in", "Seal, candle, incense, robe, circle", "Name, rank, legion, office, cabinet", "Date, hour, planet, element, metal"], 0),
        ("If one input fails, the answer is…", ["Yes, with caution", "No", "Maybe", "Ask the spirit"], 1),
        ("The room must above all be…", ["Beautiful", "Lockable with a clear exit", "Dark", "Soundproof"], 1),
        ("Fasting and continence are treated as…", ["Morality", "Attention technology", "Legal requirements", "Rank markers"], 1),
        ("The log is opened…", ["After the session", "Before the session", "At the end of the month", "Only if something happens"], 1),
        ("A check-in means…", ["You call the spirit", "One trusted person knows where you are and when to end", "You check the seal", "You post on social media"], 1),
        ("A dry run is…", ["A full session", "A run without calling anything", "A safety drill only", "A quiz"], 1),
        ("Open flame is forbidden near…", ["Stone", "Fabric, paper or an oxygen source", "Metal", "Water"], 1),
        ("The operator's state includes…", ["Sleep, food, substances and fear", "Only sleep", "Only food", "Only fear"], 0),
        ("Preparation is written on paper because…", ["It looks professional", "Memory is the first thing the session changes", "The app requires it", "It is a legal rule"], 1),
    ]),
    ("Module 4 — The invocation", [
        ("The four failure modes are vague request, open loop, missing record and…", ["Wrong seal", "Untested answer", "Wrong hour", "Wrong rank"], 1),
        ("A vague request cannot be…", ["Spoken", "Evaluated", "Written", "Closed"], 1),
        ("An open loop means…", ["No licence to depart or closing seal", "No candle", "No circle", "No app"], 0),
        ("The answer test is…", ["Could I have guessed this?", "Is it vivid?", "Did I like it?", "Was it loud?"], 0),
        ("The standard script is designed to last about…", ["30 seconds", "4 minutes", "30 minutes", "1 hour"], 1),
        ("The script order is…", ["Opening, call, constraint, licence, close", "Call, opening, close, licence", "Close, call, opening, licence", "Constraint, close, call, opening"], 0),
        ("The log has about…", ["Three lines", "Ten lines", "One page per hour", "No fixed length"], 1),
        ("The closing is…", ["Politeness", "The end of the procedure", "Optional", "A second invocation"], 1),
        ("If the script takes more than four minutes, you should…", ["Add more names", "Cut it", "Speak faster", "Repeat it"], 1),
        ("A good request example is…", ["Wealth", "Love", "The contract signed at the figure I named by the end of the month", "Protection"], 2),
    ]),
    ("Module 5 — When it goes wrong", [
        ("The correct order in a difficult session is…", ["Interpret, stop, record", "Stop, restore the room, restore the body, record", "Close the ritual, then call for help", "Continue and debrief later"], 1),
        ("The 17 contraindications are…", ["Permanent judgments", "Disqualifying for that day", "Suggestions", "Rank rules"], 1),
        ("Level 2 action includes…", ["Light on, flame out, grounding", "Continue the conjuration", "Call emergency services", "Open the seal"], 1),
        ("Level 3 action includes…", ["Leave the boundary and call a trusted person", "Continue at lower volume", "Ignore it", "Repeat the session"], 0),
        ("Level 4 is…", ["Mild unease", "Danger to self or others", "Sensory overload", "Baseline"], 1),
        ("Level 5 means…", ["Call emergency services", "Rest", "Write the log", "Change the seal"], 0),
        ("After a Level 2 session, you should…", ["Continue the same day", "Not continue that day", "Repeat immediately", "Drive home"], 1),
        ("After a difficult session, avoid repeating it for at least…", ["1 hour", "24 hours", "72 hours", "A year"], 2),
        ("Aftercare includes…", ["Alcohol", "Sleep, food, no alcohol, tell one person", "Driving", "A new session"], 1),
        ("Seek professional help if symptoms…", ["Last more than a week", "Last an hour", "Are mild", "Never happen"], 0),
    ]),
    ("Module 6 — Integration", [
        ("A request must be…", ["Falsifiable", "Vague", "Secret", "Poetic"], 0),
        ("Record three things separately: what happened, what you expected and…", ["What you concluded", "What you spent", "Who you called", "What you wore"], 0),
        ("The base rate asks…", ["What would have happened anyway?", "What did the spirit say?", "How vivid was it?", "How much did it cost?"], 0),
        ("Confirmation bias is corrected by…", ["Logging the misses", "Logging only hits", "Asking friends", "Repeating until it works"], 0),
        ("Ending the work means…", ["A date and a decision to close", "A new seal", "A new request", "A public post"], 0),
        ("The 30-day review has…", ["Four questions", "One question", "Ten questions", "No questions"], 0),
        ("The fourth review answer is…", ["Keep, change or drop", "The spirit's name", "The price", "The rank"], 0),
        ("Ethics means no promises of…", ["Health, money, love or protection", "Historical sources", "Editions", "Logs"], 0),
        ("The campaign lasts…", ["7 days", "30 days", "90 days", "1 year"], 1),
        ("At the end, you should share…", ["One result, good or bad", "Only the hits", "Nothing", "The whole log with private data"], 0),
    ]),
]

# ---------------------------------------------------------------- html pieces
def quiz_html():
    out = []
    letters = "ABCD"
    for title, qs in QUIZZES:
        out.append(f'<section class="section"><h2>{esc(title)}</h2><p class="muted">Ten questions. Answer without looking back; then check the key.</p>')
        for i, (q, opts, ans) in enumerate(qs, 1):
            out.append(f'<div class="q"><p class="qtext">{i}. {esc(q)}</p><ol class="opts">')
            for j, o in enumerate(opts):
                out.append(f'<li><span class="letter">{letters[j]}</span> {esc(o)}</li>')
            out.append("</ol></div>")
        out.append("</section>")
    out.append('<section class="section"><h2>Answer key</h2><div class="key">')
    for title, qs in QUIZZES:
        out.append(f'<p class="keytitle">{esc(title)}</p><p class="keyline">')
        out.append(" &nbsp; ".join(f"{i+1}-{letters[a]}" for i, (_, _, a) in enumerate(qs)))
        out.append("</p>")
    out.append("</div></section>")
    return "\n".join(out)

def table_html():
    out = ['<table class="spirits"><thead><tr><th>#</th><th>Name</th><th>Rank</th><th>Legions</th><th>Planet</th><th>Office</th></tr></thead><tbody>']
    for r in rows:
        out.append(
            f'<tr><td class="n">{r["n"]}</td><td class="nm">{esc(r["name"])}</td>'
            f'<td>{esc(r["rank"])}</td><td class="n">{esc(r["legions"])}</td>'
            f'<td>{esc(r["planet"])}</td><td class="of">{esc(short(r["office"], 175))}</td></tr>'
        )
    out.append("</tbody></table>")
    return "\n".join(out)

CORR = [
    ("King", "Sun", "Fire", "Gold", "Gold / yellow", "Frankincense"),
    ("Marquis", "Moon", "Water", "Silver", "Silver / white", "Jasmine"),
    ("President", "Mercury", "Air", "Quicksilver", "Orange", "Mastic"),
    ("Duke", "Venus", "Earth", "Copper", "Green", "Rose"),
    ("Earl", "Mars", "Fire", "Iron", "Red", "Dragon's blood"),
    ("Prince", "Jupiter", "Air", "Tin", "Blue / royal blue", "Cedar"),
    ("Knight", "Saturn", "Earth", "Lead", "Black", "Myrrh"),
]
def corr_html():
    out = ['<table class="corr"><thead><tr><th>Rank</th><th>Planet</th><th>Element</th><th>Metal</th><th>Colour</th><th>Incense</th></tr></thead><tbody>']
    for r in CORR:
        out.append("<tr>" + "".join(f"<td>{esc(c)}</td>" for c in r) + "</tr>")
    out.append("</tbody></table>")
    return "\n".join(out)

MODULES = [
    ("1", "What the Goetia actually is", "The Lemegeton, Weyer 1563, the Heptameron, the manuscript tradition, the 1904 print, Peterson 2001. The five cabinets are a modern framework, not history.", "Compare one spirit in Weyer and Peterson; write what changed and which edition you will cite.", "Can I name the manuscript, the edition and one Crowley addition?", "Quoting a modern author as if they were the manuscript."),
    ("2", "The 72 spirits in working order", "Office first, rank second, constraints third, legions as rhetoric, cabinet as a tie-breaker. Choose by function, not fame.", "Write one checkable request and a shortlist of exactly three spirits with office and rank.", "Is the request checkable and the office a real match?", "Choosing the famous spirit and inventing a task that fits it."),
    ("3", "Before you call anything", "Five inputs: room, operator, text, record, check-in. If one fails, the answer is no. The checklist is on paper.", "Do a full dry run without calling anything; time it and mark the five inputs.", "Can I lock the room, leave it, and does one person know when I stop?", "Doing the checklist in your head."),
    ("4", "The invocation", "Four failure modes: vague request, open loop, missing record, untested answer. The script has five parts and fits on one page.", "Record the standard script; cut everything that is not opening, call, constraint, licence or close.", "Can I say it in under four minutes and label the answer as impression, guess or evidence?", "Accepting every impression as an answer."),
    ("5", "When it goes wrong", "Stop first, understand later. 17 contraindications, five escalation levels, aftercare and an incident record.", "Rehearse a Level 3 stop out loud; put the trusted person's number where you can see it.", "Can I name all five levels and the first action of Level 3?", "Trying to close the ritual before the person is safe."),
    ("6", "Integration", "Evidence discipline, base rates, confirmation bias, ending the work, the 30-day review, ethics and further reading.", "Start the 30-day campaign: request, shortlist and review date in the calendar.", "Do I have a start date, a review date and a result I will share?", "Running ten sessions in a week and calling it a practice."),
]
def modules_html():
    out = []
    for n, title, body, mission, check, failure in MODULES:
        out.append(f'''<section class="section module">
<h2>Module {n} — {esc(title)}</h2>
<p class="lead">{esc(body)}</p>
<div class="box"><p class="boxtitle">FIELD MISSION · 15 MINUTES</p><p>{esc(mission)}</p></div>
<div class="box"><p class="boxtitle">COMMON FAILURE</p><p>{esc(failure)}</p></div>
<div class="box"><p class="boxtitle">SELF-CHECK</p><p>{esc(check)}</p></div>
<div class="notes"><p class="boxtitle">NOTES</p><div class="line"></div><div class="line"></div><div class="line"></div><div class="line"></div></div>
</section>''')
    return "\n".join(out)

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
def contra_html():
    return "<ol class=\"contra\">" + "".join(f"<li>{esc(c)}</li>" for c in CONTRA) + "</ol>"

LEVELS = [
    ("0", "Baseline", "Normal attention, normal breathing, can name the room, the hour and the exit. Continue only while this is true."),
    ("1", "Unease", "Pause the script. Name three objects. Breathe for one minute. Water. If it clears, you may continue; if it returns, go to Level 2."),
    ("2", "Sensory overload", "Stop. Light on. Flame out. Feet on the floor. Five seen, four heard, three touched, two smelled, one tasted. Do not continue that day."),
    ("3", "Loss of control or panic", "Stop speaking. Open the door. Leave the boundary. Call your trusted person and stay on the line until you can name the date, the place and the next action. Record within two hours."),
    ("4", "Danger to self or others", "Do not argue with the content. Remove sharps and flames. Stay within sight. Call emergency services if there is any risk of injury."),
    ("5", "Medical or psychiatric emergency", "Call emergency services. Give the address. Say what was happening. Follow their instructions. Do not leave the person alone."),
]
def levels_html():
    out = ['<table class="levels"><thead><tr><th>Level</th><th>Name</th><th>Action</th></tr></thead><tbody>']
    for n, name, act in LEVELS:
        out.append(f'<tr><td class="n">{n}</td><td class="lv">{esc(name)}</td><td>{esc(act)}</td></tr>')
    out.append("</tbody></table>")
    return "\n".join(out)

CAMPAIGN = [
    ("Week 1 — Set the baseline", "Day 1 write the request. Day 2 choose three spirits by office. Day 3 run the go/no-go checklist. Day 4 read the script aloud, timed. Day 5 set the room. Day 6 run the safety drill. Day 7 rest and review in five lines."),
    ("Week 2 — Run the first session", "Day 8 final check. Day 9 session. Day 10 write the log before interpreting. Day 11 write the counter-explanation. Day 12 do nothing. Day 13 talk to one person. Day 14 review."),
    ("Week 3 — Test the claim", "Day 15 define hit and miss. Day 16 check the public record. Day 17 write the base rate. Day 18 ask whether your behaviour changed. Day 19 second session only if the first was safe and recorded. Day 20 log. Day 21 rest."),
    ("Week 4 — Decide", "Day 22 read the three logs together. Day 23 mark each line T (text), F (framework) or I (interpretation). Day 24 write the 30-day review. Day 25 decide keep, change or drop. Day 26 write the next request. Day 27 share one result. Day 28 rest. Day 29 reread the safety module. Day 30 close the campaign in writing."),
]
def campaign_html():
    out = []
    for h, p in CAMPAIGN:
        out.append(f'<div class="camp"><h3>{esc(h)}</h3><p>{esc(p)}</p></div>')
    return "\n".join(out)

BIBLIO = [
    ("The Testament of Solomon", "Greek text, roughly 1st–3rd century CE; the literary frame of the Solomonic tradition."),
    ("Johann Weyer, Pseudomonarchia Daemonum (1563)", "The closest textual ancestor: 69 spirits with ranks, legions and offices."),
    ("The Heptameron (Pseudo-Peter of Abano)", "Ritual grammar: circles, names, hours, licence to depart."),
    ("The Lemegeton Clavicula Salomonis", "Seventeenth-century manuscript compilation in five books; the Goetia is Book I."),
    ("S. L. MacGregor Mathers and Aleister Crowley, The Book of the Goetia of Solomon the King (1904)", "The first printed edition of the Goetia; it includes Crowley's additions."),
    ("Joseph H. Peterson, The Lesser Key of Solomon (Weiser, 2001)", "The standard critical edition; collates the Sloane manuscripts and prints all five books."),
    ("Skinner and Rankine, The Goetia of Dr Rudd", "A manuscript-based edition with a different ritual layer."),
    ("The Munich manual (CLM 849)", "A fifteenth-century handbook in the same practical family; not a direct copy of the Goetia."),
]
def biblio_html():
    return "".join(f"<p class=\"bib\"><strong>{esc(a)}</strong><br>{esc(b)}</p>" for a, b in BIBLIO)

# ---------------------------------------------------------------- document
CSS_TEXT = """
@page {
  size: A4;
  margin: 20mm 18mm 20mm 18mm;
  @top-left { content: "GOETIA — FIELD MANUAL"; font-family: 'JetBrains Mono', monospace; font-size: 7pt; letter-spacing: 2px; color: #8a6d3b; }
  @top-right { content: "Cha0smagick Labs"; font-family: 'JetBrains Mono', monospace; font-size: 7pt; letter-spacing: 1px; color: #8a6d3b; }
  @bottom-right { content: counter(page); font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #555; }
  @bottom-left { content: "Companion to the online course"; font-family: 'JetBrains Mono', monospace; font-size: 6.5pt; color: #999; }
}
@page cover { margin: 0; @top-left { content: none; } @top-right { content: none; } @bottom-right { content: none; } @bottom-left { content: none; } }
@page front { @bottom-right { content: none; } @bottom-left { content: none; } }
html { font-family: Georgia, 'DejaVu Serif', serif; color: #1a1a1a; }
body { margin: 0; font-size: 10.4pt; line-height: 1.55; }
.cover { page: cover; width: 210mm; height: 297mm; position: relative; overflow: hidden; background: #0a0a0a; }
.cover .bg { position: absolute; top: 0; left: 0; width: 210mm; height: 297mm; }
.cover .veil { position: absolute; top: 0; left: 0; width: 210mm; height: 297mm; background: linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,.10) 42%, rgba(0,0,0,.72) 100%); }
.cover .t { position: absolute; left: 20mm; right: 20mm; top: 28mm; color: #e8d5a8; }
.cover .k { font-family: 'JetBrains Mono', monospace; font-size: 8pt; letter-spacing: 4px; text-transform: uppercase; color: #c9a84c; margin-bottom: 8mm; }
.cover h1 { font-size: 34pt; line-height: 1.05; margin: 0 0 4mm; font-weight: normal; letter-spacing: 1px; color: #e8d5a8; }
.cover h2 { font-size: 13pt; font-weight: normal; font-style: italic; color: #d8c9a0; margin: 0; }
.cover .foot { position: absolute; left: 20mm; right: 20mm; bottom: 18mm; color: #d8c9a0; font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; letter-spacing: 2px; }
.titlepage { page: front; page-break-before: always; padding-top: 30mm; text-align: center; }
.titlepage .k { font-family: 'JetBrains Mono', monospace; font-size: 8pt; letter-spacing: 3px; color: #8a6d3b; }
.titlepage h1 { font-size: 26pt; font-weight: normal; margin: 8mm 0 3mm; }
.titlepage h2 { font-size: 12pt; font-weight: normal; font-style: italic; color: #555; margin: 0 0 18mm; }
.titlepage .meta { font-family: 'JetBrains Mono', monospace; font-size: 8.5pt; color: #555; line-height: 2; }
.titlepage .rule { width: 40mm; height: 1px; background: #b08d57; margin: 12mm auto; }
h1, h2, h3 { font-weight: normal; color: #111; }
.section { page-break-before: always; }
.section h2 { font-size: 20pt; margin: 0 0 6mm; padding-bottom: 3mm; border-bottom: 1.5px solid #b08d57; letter-spacing: .3px; }
.section h3 { font-size: 13pt; margin: 8mm 0 2mm; }
p { margin: 0 0 3.2mm; text-align: justify; hyphens: auto; }
.lead { font-size: 11.2pt; color: #333; }
.muted { color: #666; font-size: 9pt; }
.box { border: 1px solid #d9c9a3; background: #faf7ef; padding: 4mm 5mm; margin: 4mm 0; page-break-inside: avoid; }
.boxtitle { font-family: 'JetBrains Mono', monospace; font-size: 7pt; letter-spacing: 2px; color: #8a6d3b; margin: 0 0 1.5mm; text-transform: uppercase; }
.box p:last-child { margin: 0; }
table { border-collapse: collapse; width: 100%; }
.spirits { font-size: 7.4pt; line-height: 1.3; }
.spirits th { background: #111; color: #e8d5a8; font-family: 'JetBrains Mono', monospace; font-size: 6.5pt; letter-spacing: .6px; text-align: left; padding: 2mm 1.5mm; }
.spirits td { border-bottom: .4px solid #ddd; padding: 1.4mm 1.5mm; vertical-align: top; }
.spirits tr:nth-child(even) td { background: #faf8f2; }
.spirits .n { text-align: right; color: #777; width: 6mm; }
.spirits .nm { font-weight: bold; width: 30mm; }
.spirits .of { color: #444; }
.corr, .levels { font-size: 8.6pt; margin: 4mm 0; page-break-inside: avoid; }
.corr th, .levels th { background: #111; color: #e8d5a8; font-family: 'JetBrains Mono', monospace; font-size: 6.8pt; letter-spacing: .6px; text-align: left; padding: 2mm; }
.corr td, .levels td { border-bottom: .5px solid #ddd; padding: 1.8mm 2mm; vertical-align: top; }
.levels .n { width: 10mm; font-weight: bold; color: #8a6d3b; }
.levels .lv { width: 38mm; font-weight: bold; }
.contra { padding-left: 5mm; }
.contra li { margin-bottom: 1.6mm; }
.camp { border-left: 2px solid #b08d57; padding-left: 4mm; margin: 0 0 5mm; page-break-inside: avoid; }
.camp h3 { margin: 0 0 1.5mm; font-size: 12pt; }
.q { margin: 0 0 3.5mm; page-break-inside: avoid; }
.qtext { font-weight: bold; margin: 0 0 1mm; }
.opts { list-style: none; padding-left: 0; margin: 0; }
.opts li { margin: 0 0 .6mm; }
.letter { font-family: 'JetBrains Mono', monospace; color: #8a6d3b; font-weight: bold; }
.key { columns: 2; column-gap: 10mm; }
.keytitle { font-weight: bold; margin: 0 0 .5mm; font-size: 8.6pt; }
.keyline { font-family: 'JetBrains Mono', monospace; font-size: 8pt; color: #333; margin: 0 0 3mm; }
.bib { font-size: 9pt; margin-bottom: 3mm; }
.notes { margin-top: 12mm; border-top: 1px solid #d9c9a3; padding-top: 3mm; }
.notes .line { border-bottom: .5px solid #cfc6b2; height: 7mm; }
.script { border: 1px solid #111; padding: 6mm; background: #fcfbf7; }
.script p { margin-bottom: 2.5mm; }
.app { text-align: center; }
.app img { width: 42mm; height: 42mm; margin: 4mm auto; display: block; }
.app .url { font-family: 'JetBrains Mono', monospace; font-size: 7.5pt; word-break: break-all; color: #555; }
.log { border: 1px solid #111; padding: 5mm; }
.log .line { border-bottom: .5px solid #bbb; height: 7mm; }
.toc { page-break-before: always; }
.toc h2 { font-size: 20pt; border-bottom: 1.5px solid #b08d57; padding-bottom: 3mm; }
.toc ol { list-style: none; padding: 0; counter-reset: toc; }
.toc li { margin: 0 0 2.5mm; font-size: 10.5pt; }
.toc a { color: #1a1a1a; text-decoration: none; }
.toc a::after { content: leader('.') target-counter(attr(href), page); color: #8a6d3b; }
.toc .sub { font-size: 9pt; color: #666; margin-left: 6mm; }
.small { font-size: 8.6pt; color: #555; }
"""

DOC = f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>GOETIA - Field Manual</title><meta name="author" content="Cha0smagick Labs"><meta name="description" content="Companion field manual to the Goetia course: the 72 spirits, the protocol, the safety system, quizzes and the 30-day campaign."><meta name="keywords" content="goetia, 72 spirits, ars goetia, ritual protocol, field manual"></head>
<body>
<div class="cover">
  <img class="bg" src="assets/images/goetia-manual-cover.png" alt="">
  <div class="veil"></div>
  <div class="t">
    <div class="k">Cha0smagick Labs · Field Manual</div>
    <h1>GOETIA</h1>
    <h2>The 72 Spirits, the Protocol, and the Record</h2>
  </div>
  <div class="foot">COMPANION TO THE ONLINE COURSE · EDITION 1.0 · 2026</div>
</div>

<div class="titlepage">
  <div class="k">FIELD MANUAL</div>
  <h1>GOETIA</h1>
  <h2>The 72 Spirits, the Protocol, and the Record</h2>
  <div class="rule"></div>
  <div class="meta">
    Cha0smagick Labs<br>
    Frater Alek0s<br>
    Edition 1.0 · December 2026<br>
    Companion to the online course
  </div>
</div>

<section class="section">
<h2>Before you begin</h2>
<p>This manual is a working companion, not a promise of results. It documents a practice, labels its sources, and gives you a protocol you can test and record. It does not present itself as medicine, law, finance or therapy.</p>
<p><strong>Safety comes first.</strong> If a session escalates, stop. The five-level protocol in this manual takes precedence over the ritual. If you have a condition that makes altered states unsafe, do not run the session; consult a qualified professional.</p>
<p><strong>What “scientific” means here.</strong> It means four things: history with editions, models labelled as models, requests that can be shown false, and outcomes recorded before they are interpreted. It does not mean that the practice has been proven to produce supernatural results.</p>
<p class="small">Published by Cha0smagick Labs. This manual is supplied with the online course. It may be printed for personal use. It may not be resold.</p>
</section>

<nav class="toc">
<h2>Contents</h2>
<ol>
<li><a href="#how">How to use this manual</a></li>
<li><a href="#modules">The six modules</a></li>
<li><a href="#spirits">The 72 spirits: reference table</a></li>
<li><a href="#corr">Correspondences: what is attested and what is derived</a></li>
<li><a href="#script">The one-page ritual script</a></li>
<li><a href="#safety">Safety: 17 contraindications and five levels</a></li>
<li><a href="#campaign">The 30-day campaign</a></li>
<li><a href="#quiz">Quizzes and answer key</a></li>
<li><a href="#app">Companion app</a></li>
<li><a href="#biblio">Sources</a></li>
<li><a href="#log">Log template</a></li>
</ol>
</nav>

<section class="section" id="how">
<h2>How to use this manual</h2>
<p>Read the six module summaries first. They are not a substitute for the online lessons; they are the spine. Then use the 72-spirit table as a reference, the script as a template, the safety page as a gate, and the campaign as the place where the course becomes a practice.</p>
<h3>The source hierarchy</h3>
<p>Every claim in this manual belongs to one of four layers. Keep them apart and you will not confuse a manuscript with an editor, or a model with history.</p>
<ol>
<li><strong>Manuscript layer.</strong> The text as copied in a specific manuscript. Variants in names, seals and order are normal.</li>
<li><strong>Editorial layer.</strong> Mathers, Crowley, Peterson, Skinner and Rankine. Each chose a manuscript and normalised it.</li>
<li><strong>Translation layer.</strong> Latin, French or English renderings; a single word can change an office.</li>
<li><strong>Interpretation layer.</strong> The modern author's model. Most “the Goetia says” claims live here.</li>
</ol>
<p>When a claim matters, ask four questions: which manuscript, which edition, which translation, which interpretation. If one is missing, the claim is incomplete. You can still use it; you cannot call it history.</p>
<div class="box"><p class="boxtitle">THE ONE RULE</p><p>If you cannot write the edition next to the claim, do not use the claim as evidence.</p></div>
</section>

<section class="section" id="modules">
<h2>The six modules</h2>
<p class="muted">The summary of each online module, with its field mission and self-check.</p>
{modules_html()}
</section>

<section class="section" id="spirits">
<h2>The 72 spirits: reference table</h2>
<p>The table gives the columns the Goetia and its manuscript tradition actually support: name, rank, legions and office. The <strong>planet</strong> column is derived from the rank, following the traditional rank-planet association (Kings with the Sun, Marquises with the Moon, Presidents with Mercury, Dukes with Venus, Earls with Mars, Princes with Jupiter, and the Knight with Saturn). It is not a planet assigned to each spirit by the Goetia.</p>
<p class="small">The table does not assign element, metal, colour, incense or zodiac per spirit. Those are later systems; the next section explains how to use them without presenting them as canonical.</p>
{table_html()}
</section>

<section class="section" id="corr">
<h2>Correspondences: what is attested and what is derived</h2>
<p>The Goetia gives rank, legions and office. It does not give a planet, element, metal, colour, incense or zodiac range for each spirit. Any table that claims otherwise is either using a later system or inventing one.</p>
<p>What the tradition does give is a <strong>rank-planet association</strong>: Kings with the Sun, Marquises with the Moon, Presidents with Mercury, Dukes with Venus, Earls with Mars, Princes with Jupiter, and the sole Knight with Saturn. The table below derives the rest from that planet through the standard correspondences of the Western magical tradition (the schema popularised in <em>777</em>). The derivation is labelled; it is not presented as Goetia.</p>
{corr_html()}
<p class="small">Use these correspondences as a coherent working set, not as a historical claim. If you use a different system, name it and record it. The log is where the choice becomes auditable.</p>
<h3>How to apply them</h3>
<p>Start from the office, then the rank. The planet tells you the day and the hour to prefer; the metal, colour and incense are optional supports. If you cannot meet them, record the substitution. A correspondence you cannot source is decoration; a correspondence you can source and record is method.</p>
</section>

<section class="section" id="script">
<h2>The one-page ritual script</h2>
<div class="script">
<p><strong>OPENING.</strong> “I stand within the boundary of [name]. I work under [authority]. This room is closed and this hour is set.”</p>
<p><strong>THE CALL.</strong> “I call [spirit], [rank], who [office in one sentence]. I call you by the name in [edition], and I ask you to attend this working.”</p>
<p><strong>THE CONSTRAINT.</strong> “I ask one thing: [specific, checkable request]. I will record what happens before I interpret it.”</p>
<p><strong>THE LICENCE.</strong> “I license you to depart. Go in peace, return to your place, and do not remain in this room, this hour, or my attention. This working is closed.”</p>
<p><strong>THE CLOSING SEAL.</strong> Close the seal or cover it. Extinguish or cover the flame. Open the window. Leave the boundary. Do something ordinary for twenty minutes.</p>
</div>
<p class="small">If the script does not fit on one page, cut it until it does. If it takes more than four minutes, cut it again.</p>
</section>

<section class="section" id="safety">
<h2>Safety: 17 contraindications and five levels</h2>
<p>Do not open a session if any of these is true. They disqualify that day, not the person.</p>
{contra_html()}
<h3>The five-level escalation protocol</h3>
{levels_html()}
<h3>Closing a session that went wrong</h3>
<p>If the session reached Level 2 or above, the ritual is already closed by the stop. Say: “This working is closed. Nothing here continues. I return to this room and this hour.” Then restore the room, restore the body, restore orientation, contact a trusted person, do not repeat for 72 hours, and write the incident record the same day.</p>
</section>

<section class="section" id="campaign">
<h2>The 30-day campaign</h2>
<p>One session, one log, one review. The campaign is deliberately slow. It gives you a beginning, a middle and an end, and it produces the only thing that makes the course worth its price: a record you can show.</p>
{campaign_html()}
<div class="box"><p class="boxtitle">THE SATISFACTION TEST</p><p>At the end of thirty days, answer four questions: What did I ask? What happened? What would have happened anyway? Would I run it again? If you can answer them, the course did its job. If you cannot, say so in the community so it can be fixed.</p></div>
</section>

<section class="section" id="quiz">
<h2>Quizzes</h2>
<p class="muted">Sixty questions. Answer first, then check the key.</p>
{quiz_html()}
</section>

<section class="section app" id="app">
<h2>Companion app</h2>
<p><strong>Goetia: 72 Spirits Guide</strong> — Android. The 72 spirits, their seals and a structured ritual log in one app. One-time payment, offline, no subscription.</p>
<img src="assets/images/goetia-app-qr.png" alt="QR code for the Goetia app on Google Play">
<p class="url">https://play.google.com/store/apps/details?id=com.cha0smagick.sigilgeneratorfinal</p>
<p class="small">The app is a companion, not a replacement for the safety protocol. Use it to study the seals and keep the log; use this manual for the method.</p>
</section>

<section class="section" id="biblio">
<h2>Sources</h2>
{biblio_html()}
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
<p><strong>Review date:</strong></p><div class="line"></div>
</div>
<p class="small">Ten lines. Written the same day. The log is the instrument.</p>
</section>
</body></html>"""

open(os.path.join(ROOT, "output", "GOETIA-Field-Manual.html"), "w", encoding="utf-8").write(DOC)
HTML(string=DOC, base_url=ROOT).write_pdf(
    os.path.join(ROOT, "output/GOETIA-Field-Manual.pdf"),
    stylesheets=[CSS(string=CSS_TEXT)],
)
print("PDF written")
