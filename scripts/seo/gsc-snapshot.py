#!/usr/bin/env python3
"""Captura una instantánea de Search Console (28d, 7d, daily) en data/seo-snapshot-YYYY-MM-DD.json.

Uso: python scripts/seo/gsc-snapshot.py [YYYY-MM-DD]
Requiere .gsc-token.json vigente (node .gsc.cjs url / exchange).
"""
from __future__ import annotations
import json, sys, urllib.request, urllib.parse
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = 'sc-domain:cha0smagicklabs.com'
API = 'https://searchconsole.googleapis.com/webmasters/v3/sites/' + urllib.parse.quote(SITE, safe='') + '/searchAnalytics/query'
TOKEN = json.loads((ROOT / '.gsc-token.json').read_text(encoding='utf-8'))['access_token']

def query(start: date, end: date, dimensions: list[str], row_limit: int = 500):
    body = json.dumps({
        'startDate': start.isoformat(), 'endDate': end.isoformat(),
        'dimensions': dimensions, 'rowLimit': row_limit,
    }).encode()
    req = urllib.request.Request(API, data=body, headers={
        'Authorization': 'Bearer ' + TOKEN, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=40) as r:
        return json.load(r).get('rows', [])

def block(start: date, end: date):
    dims = ['query', 'page', 'country', 'device']
    out = {}
    for d in dims:
        name = 'queries' if d == 'query' else ('pages' if d == 'page' else d + 's')
        out[name] = query(start, end, [d], 500 if d in ('query', 'page') else 100)
    return out

def main():
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    end = date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else date.today() - timedelta(days=2)
    # GSC suele cerrar con 2-3 días de retraso; usar el día pedido tal cual
    d28_start = end - timedelta(days=27)
    prev28_end = d28_start - timedelta(days=1)
    prev28_start = prev28_end - timedelta(days=27)
    d7_start = end - timedelta(days=6)
    prev7_end = d7_start - timedelta(days=1)
    prev7_start = prev7_end - timedelta(days=6)
    daily_start = end - timedelta(days=179)
    snap = {
        'captured_at': date.today().isoformat(),
        'site': SITE,
        'range': {'28d': [d28_start.isoformat(), end.isoformat()], '7d': [d7_start.isoformat(), end.isoformat()]},
        'daily': query(daily_start, end, ['date'], 500),
        '28d': block(d28_start, end),
        'prev28d': block(prev28_start, prev28_end),
        '7d': block(d7_start, end),
        'prev7d': block(prev7_start, prev7_end),
        'es': {
            '28d': query(d28_start, end, ['page'], 500),
        },
        'spain_28d': query(d28_start, end, ['country'], 10),
    }
    out = ROOT / 'data' / f'seo-snapshot-{date.today().isoformat()}.json'
    out.write_text(json.dumps(snap, ensure_ascii=False, indent=2), encoding='utf-8')
    print('wrote', out, '28d queries', len(snap['28d']['queries']), 'pages', len(snap['28d']['pages']))
    tot = snap['28d']['queries']
    print('28d totals: clicks', sum(int(r.get('clicks', 0)) for r in tot), 'impressions', sum(int(r.get('impressions', 0)) for r in tot))

if __name__ == '__main__':
    main()
