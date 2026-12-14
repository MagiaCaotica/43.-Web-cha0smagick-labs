#!/usr/bin/env python3
"""Recolector del informe cuatrimestral: GSC, GA4, Hotmart, MailerLite, Telegram y git.

Uso:
    python scripts/reporting/quarterly_fetch.py [YYYY-MM-DD inicio] [YYYY-MM-DD fin]

Escribe data/reporting/quarterly-<fin>.json. Solo lectura en todas las fuentes.
Si una fuente falla, se anota en `errors` y el resto sigue: un informe parcial es
util, un informe inventado no.
"""
import json
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request
from collections import defaultdict
from datetime import date, datetime, timedelta
from pathlib import Path

import matplotlib

matplotlib.use("Agg")

from google.auth.transport.requests import Request
from google.oauth2 import service_account

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "data" / "reporting"
SA_FILE = ROOT / "projects" / "playstore.json"
GSC_SITE = "sc-domain:cha0smagicklabs.com"
GA4_PROPERTY = "521860259"

TODAY = date.today()
END = date.fromisoformat(sys.argv[2]) if len(sys.argv) > 2 else TODAY
START = date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else (END - timedelta(days=182))

errors = []
notes = []


# --- utilidades -------------------------------------------------------------
def env(key, default=""):
    path = ROOT / ".env"
    if path.exists():
        for line in path.read_text(encoding="utf-8", errors="ignore").splitlines():
            if line.startswith(key + "="):
                return line.split("=", 1)[1].strip()
    return default


def http_json(url, body=None, headers=None, timeout=60):
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, headers=headers or {})
    return json.load(urllib.request.urlopen(req, timeout=timeout))


def sa_token(scope):
    info = json.load(open(SA_FILE, encoding="utf-8"))
    creds = service_account.Credentials.from_service_account_info(info, scopes=[scope])
    creds.refresh(Request())
    return creds.token


def month_key(iso_date):
    return iso_date[:7]


def months_between(a, b):
    out, cur = [], date(a.year, a.month, 1)
    while cur <= b:
        out.append(cur.strftime("%Y-%m"))
        cur = date(cur.year + (cur.month == 12), cur.month % 12 + 1, 1)
    return out


# --- Search Console ---------------------------------------------------------
def fetch_gsc():
    token = sa_token("https://www.googleapis.com/auth/webmasters.readonly")
    base = ("https://www.googleapis.com/webmasters/v3/sites/"
            + urllib.parse.quote(GSC_SITE, safe="") + "/searchAnalytics/query")
    head = {"Authorization": "Bearer " + token, "Content-Type": "application/json"}

    daily = http_json(base, {
        "startDate": START.isoformat(), "endDate": END.isoformat(),
        "dimensions": ["date"], "rowLimit": 25000}, head).get("rows", [])
    daily = sorted(
        ({"date": r["keys"][0], "clicks": r["clicks"], "impressions": r["impressions"],
          "ctr": r["ctr"], "position": r["position"]} for r in daily),
        key=lambda x: x["date"])

    q = http_json(base, {
        "startDate": START.isoformat(), "endDate": END.isoformat(),
        "dimensions": ["query"], "rowLimit": 25}, head).get("rows", [])
    queries = [{"query": r["keys"][0], "clicks": r["clicks"],
                "impressions": r["impressions"], "position": r["position"]} for r in q]

    p = http_json(base, {
        "startDate": START.isoformat(), "endDate": END.isoformat(),
        "dimensions": ["page"], "rowLimit": 15}, head).get("rows", [])
    pages = [{"page": r["keys"][0].replace("https://cha0smagicklabs.com", ""), "clicks": r["clicks"],
              "impressions": r["impressions"], "position": r["position"]} for r in p]

    by_month = defaultdict(lambda: {"clicks": 0, "impressions": 0, "days": 0, "pos_sum": 0.0})
    for row in daily:
        m = by_month[month_key(row["date"])]
        m["clicks"] += row["clicks"]
        m["impressions"] += row["impressions"]
        m["days"] += 1
        m["pos_sum"] += row["position"] * max(row["impressions"], 1)
    monthly = [{"month": k,
                "clicks": v["clicks"],
                "impressions": v["impressions"],
                "ctr": (v["clicks"] / v["impressions"]) if v["impressions"] else 0.0,
                "position": (v["pos_sum"] / v["impressions"]) if v["impressions"] else 0.0,
                "days": v["days"]}
               for k, v in sorted(by_month.items())]
    return {"daily": daily, "monthly": monthly, "queries": queries, "pages": pages}


# --- GA4 --------------------------------------------------------------------
def ga4_report(dimensions, metrics, filters=None, limit=25000):
    token = sa_token("https://www.googleapis.com/auth/analytics.readonly")
    body = {
        "dateRanges": [{"startDate": START.isoformat(), "endDate": END.isoformat()}],
        "dimensions": [{"name": d} for d in dimensions],
        "metrics": [{"name": m} for m in metrics],
        "limit": limit,
    }
    if filters:
        body["dimensionFilter"] = {"filter": {
            "fieldName": "eventName", "stringFilter": {"value": filters}}}
    url = f"https://analyticsdata.googleapis.com/v1beta/properties/{GA4_PROPERTY}:runReport"
    data = http_json(url, body, {"Authorization": "Bearer " + token,
                                 "Content-Type": "application/json"})
    return data.get("rows", [])


def ga4_country_daily():
    token = sa_token("https://www.googleapis.com/auth/analytics.readonly")
    body = {
        "dateRanges": [{"startDate": START.isoformat(), "endDate": END.isoformat()}],
        "dimensions": [{"name": "date"}, {"name": "country"}],
        "metrics": [{"name": "sessions"}],
        "limit": 10000,
    }
    url = f"https://analyticsdata.googleapis.com/v1beta/properties/{GA4_PROPERTY}:runReport"
    rows = http_json(url, body, {"Authorization": "Bearer " + token,
                                 "Content-Type": "application/json"}).get("rows", [])
    out = []
    for r in rows:
        d = r["dimensionValues"][0]["value"]
        out.append({"date": f"{d[0:4]}-{d[4:6]}-{d[6:8]}",
                    "country": r["dimensionValues"][1]["value"],
                    "sessions": int(r["metricValues"][0]["value"])})
    return out


def fetch_previous():
    """Ventana anterior del mismo tamano, para comparar crecimiento."""
    global START, END
    cur_start, cur_end = START, END
    END = cur_start - timedelta(days=1)
    START = END - timedelta(days=(cur_end - cur_start).days)
    prev_window = {"start": START.isoformat(), "end": END.isoformat()}
    try:
        prev_gsc = [{"date": r["date"], "clicks": r["clicks"], "impressions": r["impressions"]}
                    for r in fetch_gsc()["daily"]]
        prev_ga4 = [{"date": d["date"], "sessions": d["sessions"],
                     "purchase_clicks": d["purchase_clicks"]}
                    for d in fetch_ga4()["daily"]]
    finally:
        START, END = cur_start, cur_end
    return {"window": prev_window, "gsc": prev_gsc, "ga4": prev_ga4}


def fetch_ga4():
    base = ga4_report(["date"], ["sessions", "totalUsers", "screenPageViews"])
    clicks = ga4_report(["date"], ["eventCount"], "purchase_click")
    checkout = ga4_report(["date"], ["eventCount"], "begin_checkout")
    appstore = ga4_report(["date"], ["eventCount"], "app_store_click")

    def to_date(v):
        return f"{v[0:4]}-{v[4:6]}-{v[6:8]}"

    days = {}
    for r in base:
        d = to_date(r["dimensionValues"][0]["value"])
        days[d] = {"date": d,
                   "sessions": int(r["metricValues"][0]["value"]),
                   "users": int(r["metricValues"][1]["value"]),
                   "views": int(r["metricValues"][2]["value"]),
                   "purchase_clicks": 0, "begin_checkout": 0, "app_store_clicks": 0}
    for r in clicks:
        d = to_date(r["dimensionValues"][0]["value"])
        days.setdefault(d, {"date": d, "sessions": 0, "users": 0, "views": 0,
                            "purchase_clicks": 0, "begin_checkout": 0, "app_store_clicks": 0})
        days[d]["purchase_clicks"] = int(r["metricValues"][0]["value"])
    for r in checkout:
        d = to_date(r["dimensionValues"][0]["value"])
        if d in days:
            days[d]["begin_checkout"] = int(r["metricValues"][0]["value"])
    for r in appstore:
        d = to_date(r["dimensionValues"][0]["value"])
        if d in days:
            days[d]["app_store_clicks"] = int(r["metricValues"][0]["value"])
    daily = [days[k] for k in sorted(days)]

    countries = [{"country": r["dimensionValues"][0]["value"],
                  "sessions": int(r["metricValues"][0]["value"])}
                 for r in ga4_report(["country"], ["sessions"], limit=40)]
    pc_country = {r["dimensionValues"][0]["value"]: int(r["metricValues"][0]["value"])
                  for r in ga4_report(["country"], ["eventCount"], "purchase_click", 40)}
    for c in countries:
        c["purchase_clicks"] = pc_country.get(c["country"], 0)
    countries.sort(key=lambda x: -x["sessions"])

    channels = [{"channel": r["dimensionValues"][0]["value"],
                 "sessions": int(r["metricValues"][0]["value"])}
                for r in ga4_report(["sessionDefaultChannelGroup"], ["sessions"], limit=20)]
    pc_chan = {r["dimensionValues"][0]["value"]: int(r["metricValues"][0]["value"])
               for r in ga4_report(["sessionDefaultChannelGroup"], ["eventCount"],
                                   "purchase_click", 20)}
    for c in channels:
        c["purchase_clicks"] = pc_chan.get(c["channel"], 0)
    channels.sort(key=lambda x: -x["sessions"])

    events = [{"event": r["dimensionValues"][0]["value"],
               "count": int(r["metricValues"][0]["value"])}
              for r in ga4_report(["eventName"], ["eventCount"], limit=60)]
    events.sort(key=lambda x: -x["count"])

    print("  GA4 sesiones totales:", sum(d["sessions"] for d in daily))
    return {"daily": daily, "countries": countries, "channels": channels,
            "events": events[:25], "country_daily": ga4_country_daily()}


# --- Hotmart ----------------------------------------------------------------
FX = {}


def fx_rate(day, currency):
    """USD por 1 unidad de `currency`, a la fecha de la venta (fallback hacia atras)."""
    if currency == "USD":
        return 1.0
    if currency in FX:
        return FX[currency]
    d = datetime.strptime(day, "%Y-%m-%d").date()
    for _ in range(7):
        try:
            data = http_json(f"https://api.frankfurter.dev/v1/{d.isoformat()}"
                             f"?base=USD&symbols={currency}", timeout=30)
            rate = data["rates"][currency]
            FX[currency] = rate
            return rate
        except Exception:
            d -= timedelta(days=1)
    raise RuntimeError(f"FX no disponible para {currency}")


def fetch_hotmart():
    client_id = env("HOTMART_CLIENT_ID")
    client_secret = env("HOTMART_CLIENT_SECRET")
    basic = env("HOTMART_BASIC_TOKEN")
    if not (client_id and client_secret and basic):
        raise RuntimeError("faltan credenciales HOTMART_* en .env")

    tmp = Path(tempfile.gettempdir())
    body = f"grant_type=client_credentials&client_id={client_id}&client_secret={client_secret}"
    token = json.loads(subprocess.run(
        ["curl.exe", "-s", "--max-time", "60", "-X", "POST",
         "https://api-sec-vlc.hotmart.com/security/oauth/token",
         "-H", "Authorization: Basic " + basic,
         "-H", "Content-Type: application/x-www-form-urlencoded",
         "--data", body],
        capture_output=True, text=True).stdout)["access_token"]

    cfg = tmp / "hotmart-report-curlrc.txt"
    cfg.write_text('header = "Authorization: Bearer %s"\nheader = "Accept: application/json"\n'
                   'user-agent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"\n' % token,
                   encoding="ascii")

    def ms(d):
        return int(time.mktime(time.strptime(d, "%Y-%m-%d")) * 1000)

    start = (START - timedelta(days=365)).isoformat()  # un año extra de contexto
    base = "https://developers.hotmart.com/payments/api/v1/sales/history"
    items, page_token = [], ""
    for _ in range(30):
        url = f"{base}?start_date={ms(start)}&end_date={ms(END.isoformat())}&max_results=100"
        if page_token:
            url += "&page_token=" + page_token
        out = tmp / "hotmart-report-page.json"
        code = subprocess.run(["curl.exe", "-s", "--config", str(cfg), "--max-time", "90",
                               "-o", str(out), "-w", "%{http_code}", url],
                              capture_output=True, text=True).stdout.strip()
        if code != "200":
            raise RuntimeError("Hotmart HTTP " + code + ": "
                               + out.read_text(encoding="utf-8", errors="replace")[:200])
        raw = out.read_bytes()
        text = raw.decode("utf-8", errors="replace")
        if "\ufffd" in text:  # la API mezcla UTF-8 y Latin-1 en los nombres
            text = raw.decode("latin-1", errors="replace")
        page = json.loads(text)
        batch = page.get("items", [])
        items.extend(batch)
        page_token = page.get("page_info", {}).get("next_page_token") or ""
        if not page_token or not batch:
            break

    sales = []
    for it in items:
        p = it.get("purchase", {})
        when = datetime.utcfromtimestamp(p.get("order_date", 0) / 1000).strftime("%Y-%m-%d")
        currency = p.get("price", {}).get("currency_code", "USD")
        gross = float(p.get("price", {}).get("value", 0) or 0)
        fee = float(p.get("hotmart_fee", {}).get("total", 0) or 0)
        rate = 1.0
        try:
            rate = fx_rate(when, currency)
        except Exception as exc:
            errors.append(f"FX {currency} {when}: {exc}")
        sales.append({
            "date": when, "month": when[:7],
            "product": it.get("product", {}).get("name", "?"),
            "status": p.get("status"),
            "currency": currency, "gross": gross, "net": gross - fee,
            "usd_gross": round(gross / rate, 2), "usd_net": round((gross - fee) / rate, 2),
            "fx": rate,
        })
    sales.sort(key=lambda s: s["date"])

    monthly = defaultdict(lambda: {"count": 0, "usd_gross": 0.0, "usd_net": 0.0, "currencies": []})
    for s in sales:
        m = monthly[s["month"]]
        m["count"] += 1
        m["usd_gross"] += s["usd_gross"]
        m["usd_net"] += s["usd_net"]
        m["currencies"].append(f"{s['gross']:.2f} {s['currency']}")
    for m in monthly.values():
        m["usd_gross"] = round(m["usd_gross"], 2)
        m["usd_net"] = round(m["usd_net"], 2)

    return {"sales": sales,
            "monthly": [dict(month=k, **v) for k, v in sorted(monthly.items())],
            "products": sorted({s["product"] for s in sales})}


# --- MailerLite -------------------------------------------------------------
def fetch_email():
    key = env("MAILERLITE_API_KEY")
    if not key:
        raise RuntimeError("falta MAILERLITE_API_KEY")
    rows, cursor = [], None
    for _ in range(20):
        url = "https://connect.mailerlite.com/api/subscribers?limit=100"
        if cursor:
            url += "&cursor=" + cursor
        data = http_json(url, headers={"Authorization": "Bearer " + key,
                                       "Accept": "application/json"})
        rows.extend(data.get("data", []))
        cursor = (data.get("meta") or {}).get("next_cursor")
        if not cursor:
            break
    subs = [{"created_at": r.get("created_at"), "status": r.get("status")} for r in rows]
    by_month = defaultdict(int)
    for s in subs:
        if s["created_at"]:
            by_month[s["created_at"][:7]] += 1
    groups = http_json("https://connect.mailerlite.com/api/groups?limit=50",
                       headers={"Authorization": "Bearer " + key,
                                "Accept": "application/json"}).get("data", [])
    return {"total": len(subs),
            "active": sum(1 for s in subs if s["status"] == "active"),
            "by_month": [{"month": k, "new": v} for k, v in sorted(by_month.items())],
            "groups": [{"name": g.get("name"), "active": g.get("active_count")} for g in groups]}


# --- Telegram ---------------------------------------------------------------
def fetch_telegram():
    token = env("TELEGRAM_BOT_TOKEN")
    if not token:
        raise RuntimeError("falta TELEGRAM_BOT_TOKEN")
    out = {}
    for label, chat in (("canal", env("TELEGRAM_MAIN_CHANNEL")),
                        ("coven", "@magiacaoticacoven"),
                        ("canal_labs", env("TELEGRAM_CHANNEL"))):
        if not chat:
            continue
        try:
            data = http_json(f"https://api.telegram.org/bot{token}/getChatMemberCount"
                             f"?chat_id={urllib.parse.quote(chat, safe='@')}")
            out[label] = {"chat": chat, "members": data.get("result")}
        except Exception as exc:
            errors.append(f"Telegram {label}: {exc}")
    return out


# --- Git: paginas HTML nuevas por mes --------------------------------------
def fetch_content():
    try:
        raw = subprocess.run(
            ["git", "log", f"--since={START.isoformat()}", "--diff-filter=A",
             "--name-only", "--pretty=format:@@%ad", "--date=format:%Y-%m", "--", "*.html"],
            cwd=ROOT, capture_output=True, text=True, check=True).stdout
    except Exception as exc:
        errors.append(f"git: {exc}")
        return {"html_per_month": []}
    month, seen = None, defaultdict(set)
    for line in raw.splitlines():
        if line.startswith("@@"):
            month = line[2:].strip()
        elif line.strip():
            seen[month].add(line.strip())
    return {"html_per_month": [{"month": k, "pages": len(v)} for k, v in sorted(seen.items())]}


# --- Catalogo / resenas (snapshot publico de Play) -------------------------
def fetch_catalog():
    path = ROOT / "data" / "metrics-play-public-2026-11-07.json"
    if not path.exists():
        return None
    data = json.loads(path.read_text(encoding="utf-8"))
    apps = data.get("apps", [])
    ratings = [int(a.get("rating_count") or 0) for a in apps]
    prices = [float(a.get("price_usd") or 0) for a in apps]
    return {"captured_at": data.get("captured_at"), "apps": len(apps),
            "ratings_total": sum(ratings), "ratings_star_app": max(ratings) if ratings else 0,
            "apps_with_reviews": sum(1 for r in ratings if r > 0),
            "avg_price": round(sum(prices) / len(prices), 2) if prices else 0}


# --- Google Play: informes oficiales de ganancias (bucket de Play Console) ---
# Play no tiene API de ingresos, pero deja los informes mensuales en un bucket de
# Cloud Storage que la service account sí puede leer. Cada zip trae un CSV con una
# línea por movimiento: Charge, Google fee, Tax y sus refunds.
PLAY_BUCKET = "pubsite_prod_7178773232285214747"


def play_objects(token, prefix):
    names, page = [], None
    while True:
        url = (f"https://storage.googleapis.com/storage/v1/b/{PLAY_BUCKET}/o"
               f"?maxResults=1000&prefix={urllib.parse.quote(prefix)}")
        if page:
            url += "&pageToken=" + urllib.parse.quote(page)
        data = http_json(url, headers={"Authorization": "Bearer " + token})
        names += [i["name"] for i in data.get("items", [])]
        page = data.get("nextPageToken")
        if not page:
            return names


def play_float(value):
    try:
        return float((value or "0").replace(",", "").strip())
    except ValueError:
        return 0.0


def play_download(token, name):
    url = (f"https://storage.googleapis.com/storage/v1/b/{PLAY_BUCKET}/o/"
           + urllib.parse.quote(name, safe="") + "?alt=media")
    resp = urllib.request.urlopen(
        urllib.request.Request(url, headers={"Authorization": "Bearer " + token}), timeout=90)
    return resp.read()


PLAY_MONTHS = {m: i + 1 for i, m in enumerate(
    ("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"))}


def play_date(text):
    """'Nov 1, 2026' -> '2026-11-01' sin depender del locale del sistema."""
    mon, day, year = (text or "").replace(",", "").split()
    return f"{year}-{PLAY_MONTHS[mon[:3]]:02d}-{int(day):02d}"


def fetch_play():
    """Neto oficial por mes y por pedido. El mes en curso aún no está publicado."""
    import csv as _csv
    import io
    import zipfile

    token = sa_token("https://www.googleapis.com/auth/devstorage.read_only")
    zips = [n for n in play_objects(token, "earnings/earnings_")
            if n.endswith(".zip") and START.strftime("%Y%m") <= n.split("_")[1][:6] <= END.strftime("%Y%m")]

    orders, monthly, files = {}, defaultdict(lambda: {"charges": 0, "refunds": 0, "lines": 0,
                                                      "usd_net": 0.0, "usd_gross": 0.0,
                                                      "usd_refund": 0.0, "orphans": 0.0}), []
    for name in sorted(zips):
        stamp = name.split("_")[1][:6]
        month = f"{stamp[:4]}-{stamp[4:]}"
        with zipfile.ZipFile(io.BytesIO(play_download(token, name))) as zf:
            text = zf.read(zf.namelist()[0]).decode("utf-8-sig", "replace")
        rows = list(_csv.DictReader(io.StringIO(text)))
        files.append({"file": name, "rows": len(rows)})
        for r in rows:
            amount = play_float(r.get("Amount (Merchant Currency)"))
            kind = r.get("Transaction Type") or ""
            day = play_date(r.get("Transaction Date"))
            m = monthly[month]
            m["lines"] += 1
            m["usd_net"] += amount
            if kind == "Charge":
                m["charges"] += 1
                m["usd_gross"] += amount
            elif "refund" in kind.lower():
                m["usd_refund"] += -amount
            order = r.get("Description") or ""
            if not order:
                m["orphans"] += amount  # ajustes sin pedido: entran en el neto, no en el conteo
                continue
            o = orders.setdefault(order, {"date": day, "month": month,
                                          "app": r.get("Product Title") or "?",
                                          "package": r.get("Package ID") or "",
                                          "country": r.get("Buyer Country") or "",
                                          "usd": 0.0, "charged": False, "refunded": False})
            o["usd"] += amount
            o["app"] = r.get("Product Title") or o["app"]  # nombre más reciente
            if kind == "Charge":
                o["charged"] = True
            elif "refund" in kind.lower():
                o["refunded"] = True
            if day < o["date"]:
                o["date"] = day

    for o in orders.values():  # reembolsos: se cuentan pedidos, no líneas
        if o["refunded"]:
            monthly[o["month"]]["refunds"] += 1

    sales = []
    for o in orders.values():
        if not o["charged"] and o["usd"] >= 0:
            continue
        sales.append({"date": o["date"], "month": o["month"], "app": o["app"],
                      "package": o["package"], "country": o["country"],
                      "status": "Charged" if o["charged"] else "Refunded",
                      "usd": round(o["usd"], 2)})
    sales.sort(key=lambda s: s["date"])

    out = []
    for k, v in sorted(monthly.items()):
        out.append({"month": k, "charges": v["charges"], "refunds": v["refunds"],
                    "usd_gross": round(v["usd_gross"], 2),
                    "usd_refund": round(v["usd_refund"], 2),
                    "usd_net": round(v["usd_net"], 2),
                    "orphans": round(v["orphans"], 2)})

    check = None
    earn = ROOT / "projects" / "earn.csv"
    if earn.exists():
        with open(earn, encoding="utf-8-sig", newline="") as fh:
            official = sum(float(r["Amount (Merchant Currency)"] or 0) for r in _csv.DictReader(fh))
        july = next((m for m in out if m["month"] == "2026-07"), None)
        check = {"official_july_net": round(official, 2),
                 "computed_july_net": july["usd_net"] if july else None}

    return {"monthly": out, "sales": sales, "orders": len(sales), "files": files,
            "net_of_fees": True,
            "validation": check,
            "coverage_start": min((s["date"] for s in sales), default=None),
            "coverage_end": max((s["date"] for s in sales), default=None),
            "bucket": PLAY_BUCKET}


# --- main -------------------------------------------------------------------
def main():
    print(f"Ventana {START} -> {END}")
    result = {
        "generated_at": datetime.now().isoformat(timespec="seconds"),
        "window": {"start": START.isoformat(), "end": END.isoformat(),
                   "days": (END - START).days + 1},
        "sources": {},
    }

    for name, fn in (("gsc", fetch_gsc), ("ga4", fetch_ga4), ("hotmart", fetch_hotmart),
                     ("play", fetch_play), ("email", fetch_email),
                     ("telegram", fetch_telegram), ("content", fetch_content),
                     ("previous", fetch_previous), ("catalog", fetch_catalog)):
        print(f"- {name} ...", flush=True)
        try:
            result[name] = fn()
            result["sources"][name] = "ok"
        except Exception as exc:
            errors.append(f"{name}: {exc}")
            result[name] = None
            result["sources"][name] = "error"

    result["errors"] = errors
    result["months"] = months_between(START, END)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / f"quarterly-{END.isoformat()}.json"
    out.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")

    print("\nFuentes:", result["sources"])
    print("Errores:", errors or "ninguno")
    print("Guardado en", out)
    if result.get("ga4"):
        print("Sesiones:", sum(d["sessions"] for d in result["ga4"]["daily"]))
        print("Clics de compra:", sum(d["purchase_clicks"] for d in result["ga4"]["daily"]))
    if result.get("gsc"):
        print("Clics GSC:", sum(d["clicks"] for d in result["gsc"]["daily"]),
              "Impr:", sum(d["impressions"] for d in result["gsc"]["daily"]))
    if result.get("hotmart"):
        print("Ventas totales Hotmart:", len(result["hotmart"]["sales"]),
              "USD neto:", round(sum(s["usd_net"] for s in result["hotmart"]["sales"]), 2))
    if result.get("play"):
        pl = result["play"]
        print("Play: ", len(pl["sales"]), "lineas, neto",
              round(sum(m["usd_net"] for m in pl["monthly"]), 2),
              "hasta", pl["coverage_end"])
        print("Validacion julio:", pl["validation"])
    if result.get("previous"):
        pg, pa = result["previous"], result["previous"]
        print("Ventana previa:", result["previous"]["window"],
              "clics GSC:", sum(d["clicks"] for d in pg["gsc"]),
              "sesiones:", sum(d["sessions"] for d in pa["ga4"]))


if __name__ == "__main__":
    main()
