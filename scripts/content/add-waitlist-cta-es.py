#!/usr/bin/env python3
"""Inserta CTA de lista de espera del curso (ES) + captura MailerLite en
herramientas ES top por impresiones (GSC 28d). Idempotente.

Uso: python scripts/content/add-waitlist-cta-es.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
START = "<!-- cm-waitlist-cta-es:start -->"
END = "<!-- cm-waitlist-cta-es:end -->"
ML_MARK = "<!-- cm-mailerlite-universal -->"

PAGES = [
    ("es/tools/iching.html", "es-iching"),
    ("es/tools/sigil-generator.html", "es-sigil-generator"),
    ("es/tools/rune-drawer.html", "es-rune-drawer"),
    ("es/tools/lunar-phase.html", "es-lunar-phase"),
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
        "https://cha0smagicklabs.com/es/curso-magia-del-caos.html"
        f"?utm_source=tools&utm_medium=cta&utm_campaign=chaos_course_waitlist&utm_content={content}"
    )
    return (
        f"{START}\n"
        '<aside style="max-width:720px;margin:2rem auto 0;padding:1.25rem 1.5rem;background:#0d0d0d;'
        'border:1px solid #c9a84c;border-radius:8px;line-height:1.6">\n'
        '<p style="margin:0 0 .45rem"><strong>Curso completo de Magia del Caos — 11 módulos, 52 lecciones, ES/EN.</strong> '
        f'<a href="{url}" style="color:#c9a84c;font-weight:600">Apúntate a la lista de espera</a> y recibe la Guía Rápida de Magia del Caos (PDF) gratis.</p>\n'
        '<div class="ml-embedded" data-form="I95d94" style="max-width:420px;margin:.75rem auto 0"></div>\n'
        '<p style="margin:.5rem 0 0;font-size:.8em;color:#888">Sin spam. Baja en un clic.</p>\n'
        f"{END}\n"
    )


def main() -> int:
    changed = 0
    for rel, content in PAGES:
        path = ROOT / rel
        if not path.exists():
            print(f"SKIP {rel}: no existe")
            continue
        html = path.read_text(encoding="utf-8")
        new_block = block(content)
        if START in html and END in html:
            s = html.index(START)
            e = html.index(END) + len(END)
            html2 = html[:s] + new_block.rstrip("\n") + html[e:]
        else:
            idx = html.rfind("</main>")
            if idx == -1:
                print(f"SKIP {rel}: no </main>")
                continue
            html2 = html[:idx] + new_block + html[idx:]
        if ML_MARK not in html2:
            body_close = html2.rfind("</body>")
            if body_close != -1:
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
