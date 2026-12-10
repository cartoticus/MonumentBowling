#!/usr/bin/env python3
"""Weekly match-day email graphic for Monument Bowling.

Reads assets/schedule.js, finds every match/event from RUN_DATE through the
following 6 days (a Wednesday run covers that Wednesday through next Tuesday),
and renders a 1200px-wide PNG with headless Chrome. If nothing is scheduled in
that window, it renders a "No match this week" graphic that names the next one.

Usage: python3 tools/match-graphic/make_graphic.py [--date YYYY-MM-DD] [--out DIR]
Prints the path of the PNG it wrote.
"""
import argparse, datetime as dt, html, json, os, shutil, subprocess, sys, tempfile

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
HOME_LANES = "Cove Lanes"
DEFAULT_START, DEFAULT_ARRIVE = "4:00 PM", "3:45 PM"

def load_schedule():
    js = "global.window={};require(%s);process.stdout.write(JSON.stringify(window.MB_SCHEDULE))" % json.dumps(os.path.join(REPO, "assets", "schedule.js"))
    return json.loads(subprocess.check_output(["node", "-e", js]))

def pdate(s): return dt.date.fromisoformat(s)
def long_date(d): return d.strftime("%A, %B ") + str(d.day)
def short_date(d): return d.strftime("%a, %b ") + str(d.day)
def e(s): return html.escape(str(s))

def city(loc):
    return {"Cove Lanes": "Great Barrington, MA", "K & M Bowling": "Pittsfield, MA",
            "Greylock Lanes": "North Adams, MA", "Northampton Lanes": "Northampton, MA"}.get(loc, "")

def label(ev):
    note = ev.get("note", "")
    if "State" in note: return "STATE CHAMPIONSHIP"
    if "County Championship" in note: return "COUNTY CHAMPIONSHIP"
    return "HOME MATCH" if ev["location"] == HOME_LANES else "AWAY MATCH"

def subtitle(ev):
    if ev.get("opponent"): return "vs " + ev["opponent"]
    note = ev.get("note", "").split(" · ")[0].replace("State Championship: ", "")
    return note or "Berkshire County League"

def time_cell(t):
    if " " not in t:
        return f'<div class="t">{e(t)}</div>'
    h, ap = t.rsplit(" ", 1)
    return f'<div class="t">{e(h)}<span>{e(ap)}</span></div>'

def rows_for(ev):
    rows = []
    if ev.get("van"):
        rows.append((ev["van"], "Van leaves school", "Departure from Monument"))
    arrive = ev.get("arrive") or (DEFAULT_ARRIVE if ev.get("time") == DEFAULT_START else None)
    if arrive:
        rows.append((arrive, "Arrive at the lanes", "Arrival time to be announced" if arrive == "TBD" else "Check in and get ready"))
    start_lbl = "Match starts" if ev["type"] == "match" else "Starts"
    rows.append((ev["time"], start_lbl, "Good luck, Monument!"))
    return rows

def block(ev, show_date):
    d = pdate(ev["date"])
    out = []
    if show_date:
        out.append(f'<div class="bdate"><span class="pill">{e(label(ev))}</span>{e(long_date(d))} <em>{e(subtitle(ev))}</em></div>')
    c = city(ev["location"])
    out.append(f'''<div class="where"><div class="pin"><svg width="22" height="22" viewBox="0 0 24 24" fill="#800020"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></div>
<div><div class="lbl">LOCATION</div><div class="name">{e(ev["location"])}</div>{f'<div class="city">{e(c)}</div>' if c else ''}</div></div>''')
    rows = rows_for(ev)
    rh = []
    for i, (t, h, s) in enumerate(rows):
        key = " key" if i == len(rows) - 1 else ""
        rh.append(f'<div class="row{key}">{time_cell(t)}<div class="d"><div class="h">{e(h)}</div><div class="s">{e(s)}</div></div></div>')
    out.append('<div class="times">' + "".join(rh) + "</div>")
    return "\n".join(out)

CSS = open(os.path.join(os.path.dirname(__file__), "style.css")).read()

def page(kicker, title, sub, body):
    return f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body><div class="card">
<div class="top"><div class="brand"><img src="logo.png"><div>Monument Bowling<small>MONUMENT MOUNTAIN REGIONAL HS</small></div></div>
<div class="kicker">{e(kicker)}</div><h1>{e(title)}</h1><div class="vs">{e(sub)}</div></div>
{body}
<div class="foot">Questions? Contact Coach Wayne. <b>Go Monument!</b></div><div class="stripe"></div></div></body></html>'''

def build(run, events):
    end = run + dt.timedelta(days=6)
    games = [x for x in events if x["type"] in ("match", "event") and run <= pdate(x["date"]) <= end]
    if len(games) == 1:
        g = games[0]
        sub = subtitle(g) + ("" if "Championship" in label(g) else " · Berkshire County League")
        return f"match-{g['date']}.png", page(label(g), long_date(pdate(g["date"])), sub, block(g, False))
    if games:
        word = {2: "Two", 3: "Three"}.get(len(games), str(len(games)))
        title = f"{word} {'matches' if all(g['type']=='match' for g in games) else 'events'} this week"
        sub = " & ".join(short_date(pdate(g["date"])) for g in games)
        return f"match-week-of-{run}.png", page("THIS WEEK", title, sub, "\n".join(block(g, True) for g in games))
    nxt = [x for x in events if x["type"] in ("match", "event") and pdate(x["date"]) > end]
    if nxt:
        n = nxt[0]
        body = f'''<div class="where none"><div><div class="lbl">NEXT UP</div><div class="name">{e(long_date(pdate(n["date"])))}</div>
<div class="city">{e(subtitle(n))} · {e(n["location"])} · {e(n["time"])}</div></div></div>'''
    else:
        body = '<div class="where none"><div><div class="lbl">SEASON</div><div class="name">That’s a wrap!</div><div class="city">Thanks for a great season.</div></div></div>'
    return f"no-match-week-of-{run}.png", page("THIS WEEK", "No match this week", f"Week of {run.strftime('%B')} {run.day}", body)

def render(html_doc, out_png):
    chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    if not chrome: sys.exit("Chrome/Chromium not found")
    with tempfile.TemporaryDirectory() as tmp:
        shutil.copy(os.path.join(REPO, "assets", "logo.png"), tmp)
        src = os.path.join(tmp, "card.html"); open(src, "w").write(html_doc)
        shot = os.path.join(tmp, "shot.png")
        subprocess.run([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                        "--force-device-scale-factor=2", "--window-size=600,1400", f"--screenshot={shot}", "file://" + src],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        from PIL import Image
        import numpy as np
        im = Image.open(shot).convert("RGB"); a = np.array(im).astype(int)
        rows = (abs(a - [0xFB, 0xF9, 0xF8]).sum(2) > 6).any(1).nonzero()[0]
        im.crop((0, 0, im.width, rows.max() + 1)).save(out_png, optimize=True)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--date", default=dt.date.today().isoformat(), help="run date (default today)")
    ap.add_argument("--out", default=".", help="output folder")
    a = ap.parse_args()
    name, doc = build(pdate(a.date), load_schedule()["events"])
    os.makedirs(a.out, exist_ok=True)
    out = os.path.join(a.out, name); render(doc, out); print(out)

if __name__ == "__main__":
    main()
