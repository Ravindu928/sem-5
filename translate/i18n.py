#!/usr/bin/env python3
"""Sinhala text for the site.
  i18n.py extract <module/lesson>   write translate/<module>__<lesson>.en.txt (numbered English lines)
  i18n.py build                     join every .en.txt with its .si.txt into web/si/<module>/<lesson>.js
Lines are "number|text". `x` is code and **x** is bold. A number missing from .si.txt stays English."""
import sys
sys.dont_write_bytecode = True
import re, json, html, glob, os
from html.parser import HTMLParser
HERE = os.path.dirname(os.path.abspath(__file__)); WEB = os.path.join(HERE, "..", "web")
BLOCKS = "p h1 h2 h3 h4 li td th div figcaption summary ul ol table figure pre svg".split()
norm = lambda h: re.sub(r"\s+", " ", html.unescape(h)).strip()

def short(h):  # html -> compact form
    h = re.sub(r"\s+", " ", h).strip()
    if "`" in h or "**" in h: return h
    h = re.sub(r"<code>([^<]*)</code>", lambda m: "`" + html.unescape(m[1]) + "`", h)
    return re.sub(r"<strong>(.*?)</strong>", r"**\1**", h)
def long(t):
    parts = re.split(r"(`[^`]+`)", t)
    t = "".join("<code>" + html.escape(p[1:-1], quote=False) + "</code>" if p[0:1] == "`" and len(p) > 2 else p for p in parts)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)

VOID = "br img input meta link hr path line rect circle ellipse polyline polygon use stop".split()
class Node:
    def __init__(self, tag, attrs, start): self.tag, self.attrs, self.start, self.end, self.kids = tag, dict(attrs), start, start, []
    def find(self, f):
        for k in self.kids:
            if isinstance(k, Node):
                if f(k): yield k
                yield from k.find(f)
class Dom(HTMLParser):
    """keeps the source position of every element, so inner HTML is read from the file itself"""
    def __init__(self, src):
        super().__init__(convert_charrefs=False); self.src = src; self.lines = [0]
        for l in src.splitlines(True): self.lines.append(self.lines[-1] + len(l))
        self.root = Node("", [], 0); self.stack = [self.root]; self.feed(src); self.close(); self.root.end = len(src)
    def at(self): l, c = self.getpos(); return self.lines[l - 1] + c
    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.at() + len(self.get_starttag_text())); self.stack[-1].kids.append(n)
        if tag not in VOID: self.stack.append(n)
    def handle_startendtag(self, tag, attrs): self.stack[-1].kids.append(Node(tag, attrs, self.at()))
    def handle_endtag(self, tag):
        if tag in VOID: return
        n = self.stack.pop(); assert n.tag == tag, (n.tag, tag, self.getpos()); n.end = self.at()
    def text(self, d):
        k = self.stack[-1].kids
        if k and isinstance(k[-1], str): k[-1] += d
        else: k.append(d)
    handle_data = text
    def handle_entityref(self, n): self.text("&" + n + ";")
    def handle_charref(self, n): self.text("&#" + n + ";")

def walk(dom, el, out):
    a = el.attrs
    if el.tag in ("pre", "svg", "script") or "math" in (a.get("class") or "").split() or "data-fig" in a or a.get("id") in ("pages", "chapters"): return
    if not any(el.find(lambda n: n.tag in BLOCKS)): out.append(("h", dom.src[el.start:el.end])); return
    for n in el.kids:
        if isinstance(n, Node): walk(dom, n, out)
        elif n.strip(): out.append(("h", n))

def segments(path):
    d = Dom(open(path, encoding="utf-8").read()); out = []
    for e in d.root.find(lambda n: (n.tag, n.attrs.get("class")) in (("article", "reading"), ("main", "page"))): walk(d, e, out)
    def data(i): return next((json.loads(d.src[n.start:n.end]) for n in d.root.find(lambda n: n.attrs.get("id") == i)), None)
    for x in data("quiz-data") or []: out += [("q", t) for t in [x["q"], *x["options"], x["why"]]]
    l = data("lab-data")
    if l: out += [("q", t) for t in [*l["tasks"], *l["hints"], l["solution"]["note"]]]
    return out

def prose(kind, t):  # skip code, numbers and formulas
    if re.match(r"(PDF pages?|Slides?|PDF|Notes?) ·", t.strip()): return None
    x = re.sub(r"<code>.*?</code>|`[^`]*`|<[^>]+>|&\w+;", " ", t)
    return re.search(r"[A-Za-z]{3}", x)

def extract(lesson):
    seen = set(); lines = []; n = 0
    skip = {norm(k) for f in ["common"] for k in load_pairs(f)}
    for p in sorted(glob.glob(os.path.join(WEB, lesson, "*.html")), key=lambda p: (p.endswith("index.html"), p)):
        lines.append("# " + os.path.basename(p)[:-5])
        for kind, t in segments(p):
            k = norm(t)
            if k in seen or k in skip or not prose(kind, t): continue
            seen.add(k); n += 1; lines.append(f"{n}{'' if kind == 'h' else 'q'}|" + (short(t) if kind == "h" else t))
    open(os.path.join(HERE, lesson.replace("/", "__") + ".en.txt"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
    print(lesson, n, "lines")

def read(f):
    if not os.path.exists(f): return {}
    d = {}
    for l in open(f, encoding="utf-8"):
        m = re.match(r"(\d+)(q?)\|(.*)", l.rstrip("\n"))
        if m:
            assert m[1] not in d, (f, "duplicate", m[1]); d[m[1]] = (m[2], m[3].strip())
    return d
def load_pairs(name):  # common.txt: English = Sinhala
    f = os.path.join(HERE, name + ".txt")
    return dict(l.rstrip("\n").split(" = ", 1) for l in open(f, encoding="utf-8") if " = " in l) if os.path.exists(f) else {}

def build():
    common = {norm(long(k)): long(v) for k, v in load_pairs("common").items()}; tot = done = 0
    for f in sorted(glob.glob(os.path.join(HERE, "*.en.txt"))):
        name = os.path.basename(f)[:-7]; en = read(f); si = read(f[:-7] + ".si.txt"); o = dict(common); miss = []
        for i in si: assert i in en, (name, "unknown line", i)
        for i, (q, t) in en.items():
            tot += 1
            if i not in si: miss.append(i); continue
            done += 1; v = si[i][1]
            a, b = (sorted(re.findall(r"`[^`]+`", x)) for x in (t, v))
            if a != b: print(f"  code differs {name} {i}: {[x for x in a if x not in b]} / {[x for x in b if x not in a]}")
            o[norm(t if q else long(t))] = v if q else long(v)
        p = os.path.join(WEB, "si", name.replace("__", "/") + ".js"); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, "w", encoding="utf-8").write("SI_ADD(" + json.dumps(o, ensure_ascii=False, indent=0) + ");\n")
        print(f"{name}: {len(en) - len(miss)}/{len(en)}" + (" untranslated: " + ",".join(miss[:40]) if miss and si else ""))
    print("total", done, "/", tot)
if __name__ == "__main__":
    extract(sys.argv[2]) if sys.argv[1] == "extract" else build()
