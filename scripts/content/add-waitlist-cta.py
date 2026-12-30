#!/usr/bin/env python3
"""Inserta (de forma idempotente) el bloque CTA de lista de espera del curso
de Magia del Caos antes de </article> en las paginas top que reciben clics.

Uso: python scripts/content/add-waitlist-cta.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
START = "<!-- cm-waitlist-cta:start -->"
END = "<!-- cm-waitlist-cta:end -->"

# (archivo, utm_content, texto del enlace secundario, url secundaria)
PAGES = [
    ("blog/chaos-magick-beginners-complete-guide.html", "chaos-guide",
     "Or start with Sigil Magic: The Complete Method ($67)",
     "https://pay.hotmart.com/F108769804A?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=course_sigil&utm_content=chaos-guide&src=web"),
    ("blog/how-to-charge-sigil-correctly.html", "how-to-charge-sigil",
     "Or start with Sigil Magic: The Complete Method ($67)",
     "https://pay.hotmart.com/F108769804A?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=course_sigil&utm_content=how-to-charge-sigil&src=web"),
    ("blog/how-to-create-magickal-servitor.html", "servitor-guide",
     "Browse all books and courses",
     "https://cha0smagicklabs.com/books/?utm_source=blog&utm_medium=cta&utm_campaign=chaos_course_waitlist&utm_content=servitor-guide"),
    ("blog/goetic-magic-beginners-guide.html", "goetic-guide",
     "Or start with Goetia: The 72 Spirits ($97)",
     "https://pay.hotmart.com/G108677301A?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=course_goetia&utm_content=goetic-guide&src=web"),
    ("blog/planetary-magic-squares-sigil-creation.html", "planetary-squares",
     "Or start with Sigil Magic: The Complete Method ($67)",
     "https://pay.hotmart.com/F108769804A?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=course_sigil&utm_content=planetary-squares&src=web"),
    ("tools/sigil-generator.html", "sigil-generator-tool",
     "Or start with Sigil Magic: The Complete Method ($67)",
     "https://pay.hotmart.com/F108769804A?checkoutMode=10&utm_source=cha0smagicklabs&utm_medium=website&utm_campaign=course_sigil&utm_content=sigil-generator-tool&src=web"),
]


def block(content: str, secondary_text: str, secondary_url: str, with_form: bool) -> str:
    waitlist = (
        "https://cha0smagicklabs.com/books/chaos-magick-course.html"
        f"?utm_source=blog&utm_medium=cta&utm_campaign=chaos_course_waitlist&utm_content={content}"
    )
    form = (
        '\n<div class="ml-embedded" data-form="UOlyYH" style="max-width:420px;margin:1rem auto 0"></div>'
        if with_form else ""
    )
    return (
        f"{START}\n"
        '<aside style="max-width:720px;margin:2rem auto 0;padding:1.25rem 1.5rem;background:#0d0d0d;'
        'border:1px solid #c9a84c;border-radius:8px;line-height:1.6">\n'
        '<p style="margin:0 0 .45rem"><strong>New course in preparation: Chaos Magick — The Complete System.</strong> '
        "11 modules, 52 lessons, bilingual ES/EN, workbook and quizzes. Join the waitlist and get the free Quickstart Guide PDF.</p>\n"
        f'<p style="margin:0"><a href="{waitlist}" style="color:#c9a84c;font-weight:600">Join the course waitlist →</a>'
        f' &nbsp;·&nbsp; <a href="{secondary_url}" style="color:#c9a84c">{secondary_text} →</a></p>'
        f"{form}\n"
        f"{END}\n"
    )


def main() -> int:
    changed = 0
    for rel, content, sec_text, sec_url in PAGES:
        path = ROOT / rel
        html = path.read_text(encoding="utf-8")
        has_ml = "ml('account'" in html
        new_block = block(content, sec_text, sec_url, with_form=has_ml)
        if START in html and END in html:
            s = html.index(START)
            e = html.index(END) + len(END)
            html2 = html[:s] + new_block.rstrip("\n") + html[e:]
        else:
            idx = html.rfind("</article>")
            if idx == -1:
                print(f"SKIP {rel}: no </article>")
                continue
            html2 = html[:idx] + new_block + html[idx:]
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
