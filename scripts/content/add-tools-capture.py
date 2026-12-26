#!/usr/bin/env python3
"""Anade captura de correo (MailerLite) + CTA de waitlist del curso a las 5
herramientas top por impresiones (GSC 28d, instantanea 2026-12-23).

Uso: python scripts/content/add-tools-capture.py
Idempotente: reemplaza el bloque entre marcadores y no duplica el script universal.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
START = "<!-- cm-tools-capture:start -->"
END = "<!-- cm-tools-capture:end -->"
ML_MARK = "<!-- cm-mailerlite-universal -->"

PAGES = [
    ("tools/astrology-sign-calculator.html", "astrology-sign-calculator"),
    ("tools/spell-builder.html", "spell-builder"),
    ("tools/full-birth-chart.html", "full-birth-chart"),
    ("tools/viking-runes.html", "viking-runes"),
    ("tools/iching-changing-lines.html", "iching-changing-lines"),
    # Top pages by GSC impressions (26-dic-2026) without capture
    ("blog/astrology-apps-android-guide.html", "astrology-apps-android-guide"),
    ("blog/sigils-theory-and-technique-how-to-make-a-sigil-guide-4.html", "sigils-theory-guide-4"),
    ("blog/spirit-box-frequency-settings.html", "spirit-box-frequency"),
    ("blog/how-to-induce-lucid-dreams-techniques-guide.html", "induce-lucid-dreams"),
    ("blog/the-72-goetia-spirits-complete-ranked-list.html", "72-goetia-spirits"),
    ("blog/candle-color-meanings-guide.html", "candle-color-meanings"),
    ("blog/ghost-hunting-apps-comparison-android.html", "ghost-hunting-apps"),
    ("blog/how-to-lucid-dream-tonight.html", "lucid-dream-tonight"),
    ("tools/sigil-generator.html", "sigil-generator"),
    ("blog/sigil-binding-unbinding-techniques-complete-guide.html", "binding-sigil"),
    ("blog/moon-phases-spell-timing-guide.html", "moon-phases-timing"),
    ("blog/evp-recording-complete-guide.html", "evp-recording"),
]

ML_SNIPPET = (
    ML_MARK + "\n"
    "<script>(function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[]).push(arguments);},"
    "l=d.createElement(e),l.async=1,l.src=u,n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})"
    "(window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');"
    "ml('account', '2539880');</script>\n"
)


def block(content: str) -> str:
    url = (
        "https://cha0smagicklabs.com/books/chaos-magick-course.html"
        f"?utm_source=tools&utm_medium=cta&utm_campaign=chaos_course_launch&utm_content={content}"
    )
    return (
        f"{START}\n"
        '<section aria-label="Free guide and course waitlist" style="max-width:640px;margin:2rem auto;padding:1.25rem 1.5rem;'
        'background:#0d0d0d;border:1px solid #c9a84c;border-radius:8px;line-height:1.6;text-align:center">\n'
        '<p style="margin:0 0 .5rem"><strong>Free PDF: Quickstart Guide to Chaos Magick.</strong> '
        f'Get it by email. The complete <a href="{url}" style="color:#c9a84c">Chaos Magick: The Complete System</a> course '
        "is open now (11 modules, 52 lessons, ES/EN).</p>\n"
        '<div class="ml-embedded" data-form="UOlyYH" style="max-width:420px;margin:0 auto"></div>\n'
        '<p style="margin:.75rem 0 0;font-size:.8em;color:#888">No spam. Unsubscribe anytime.</p>\n'
        f"{END}\n"
    )


def main() -> int:
    changed = 0
    for rel, content in PAGES:
        path = ROOT / rel
        html = path.read_text(encoding="utf-8")
        new_block = block(content)
        if START in html and END in html:
            s = html.index(START)
            e = html.index(END) + len(END)
            html2 = html[:s] + new_block.rstrip("\n") + html[e:]
        else:
            idx = html.rfind("</main>")
            if idx == -1:
                idx = html.find("<footer")
            if idx == -1:
                idx = html.rfind("</body>")
            if idx == -1:
                print(f"SKIP {rel}: no </main>, <footer> ni </body>")
                continue
            html2 = html[:idx] + new_block + html[idx:]
        if ML_MARK not in html2:
            body_close = html2.rfind("</body>")
            if body_close == -1:
                print(f"SKIP script {rel}: no </body>")
            else:
                html2 = html2[:body_close] + ML_SNIPPET + html2[body_close:]
        if html2 != html:
            path.write_text(html2, encoding="utf-8")
            changed += 1
            print(f"OK {rel}")
        else:
            print(f"UNCHANGED {rel}")
    print(f"changed={changed}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
