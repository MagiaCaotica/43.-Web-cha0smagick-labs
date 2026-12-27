#!/usr/bin/env python3
"""Cola de la serie de apoyo del curso en @magiacaotica (2 piezas por semana).

Uso:
  python scripts/telegram-support-queue.py --run        # envia la siguiente pieza si toca
  python scripts/telegram-support-queue.py --run --dry-run
  python scripts/telegram-support-queue.py --status

La tarea programada "Cha0smagick Telegram Support Queue" ejecuta --run cada dia a las 11:00.
Si el ordenador estaba apagado, no acumula envios: envia una y fija la siguiente fecha.
"""
import argparse
import json
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POSTS = ROOT / "data" / "telegram-support-posts-2026-12.json"
PIECES = ROOT / "content-calendar" / "chaos-course-support-pieces-2026-12.json"
STATE = ROOT / "data" / "telegram-support-queue.json"
LOG = ROOT / "logs" / "telegram-support.log"
INTERVAL_HOURS = 84  # dos piezas por semana


def env(name):
    path = ROOT / ".env"
    if not path.exists():
        return None
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        if line.strip().startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        if key.strip() == name:
            return value.strip().strip('"')
    return None


def now_iso(dt=None):
    return (dt or datetime.now(timezone.utc)).isoformat(timespec="seconds")


def load_state():
    if STATE.exists():
        return json.loads(STATE.read_text(encoding="utf-8"))
    return {"sent": [], "next_at": None}


def save_state(state):
    tmp = STATE.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(STATE)


def log(message):
    LOG.parent.mkdir(exist_ok=True)
    with LOG.open("a", encoding="utf-8") as fh:
        fh.write(f"[{now_iso()}] {message}\n")


def cta_for(piece_id):
    data = json.loads(PIECES.read_text(encoding="utf-8"))
    piece = next(p for p in data["pieces"] if p["id"] == piece_id)
    parts = urllib.parse.urlsplit(piece["cta_es"])
    query = dict(urllib.parse.parse_qsl(parts.query))
    query.update(
        {
            "utm_source": "telegram",
            "utm_medium": "channel",
            "utm_campaign": "chaos_course_support",
            "utm_content": piece_id,
        }
    )
    return urllib.parse.urlunsplit(parts._replace(query=urllib.parse.urlencode(query)))


def build_text(post):
    return post["title"] + "\n\n" + post["body"] + "\n\nEl método completo, paso a paso: " + cta_for(post["id"])


def send_message(token, chat, text):
    data = urllib.parse.urlencode({"chat_id": chat, "text": text}).encode()
    request = urllib.request.Request(f"https://api.telegram.org/bot{token}/sendMessage", data=data)
    with urllib.request.urlopen(request, timeout=30) as response:
        result = json.load(response)
    if not result.get("ok"):
        raise RuntimeError(str(result)[:200])
    return result["result"]["message_id"]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--run", action="store_true")
    parser.add_argument("--status", action="store_true")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    payload = json.loads(POSTS.read_text(encoding="utf-8"))
    posts = payload["posts"]
    state = load_state()
    sent_ids = {entry["id"] for entry in state.get("sent", [])}
    pending = [p for p in posts if p["id"] not in sent_ids]

    if args.status or not args.run:
        print(json.dumps({"channel": payload["channel"], "sent": len(sent_ids), "total": len(posts),
                          "next": state.get("next_at"), "pending": [p["id"] for p in pending]},
                         ensure_ascii=False))
        return 0

    if not pending:
        print("serie completa")
        return 0

    now = datetime.now(timezone.utc)
    if state.get("next_at"):
        due = datetime.fromisoformat(state["next_at"])
        if now < due:
            print(f"no toca: siguiente {state['next_at']}")
            return 0

    post = pending[0]
    text = build_text(post)
    if args.dry_run:
        print(f"dry-run: {post['id']} ({len(text)} chars)\n{text[:300]}")
        return 0

    token = env("TELEGRAM_BOT_TOKEN")
    if not token:
        log("ERROR sin TELEGRAM_BOT_TOKEN")
        print("ERROR sin TELEGRAM_BOT_TOKEN")
        return 1
    try:
        message_id = send_message(token, payload["channel"], text)
    except Exception as exc:  # noqa: BLE001
        log(f"ERROR {post['id']}: {exc}")
        print(f"ERROR {post['id']}: {exc}")
        return 1

    state.setdefault("sent", []).append({"id": post["id"], "message_id": message_id, "sent_at": now_iso(now)})
    state["next_at"] = now_iso(now + timedelta(hours=INTERVAL_HOURS))
    save_state(state)
    log(f"sent {post['id']} message_id={message_id} next={state['next_at']}")
    print(f"sent {post['id']} message_id={message_id} next={state['next_at']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
