"""Convert Claude Design .dc.html pages into Next.js App Router pages.

Each page becomes:
  src/web/<Name>.tsx      React server component with the page markup
  src/web/<Name>.css      the page's own CSS, scoped under .pg-<name>
and a route file src/app/(web)/<route>/page.tsx.
"""
import html, json, os, re, sys
from html.parser import HTMLParser

DESIGN = REPO = None
IMGMAP = {}

PAGES = {
    "Main": "", "O-mne": "o-mne", "Kontakt": "kontakt", "Reference": "reference",
    "Reference-realio": "reference/realio", "Reference-emamky": "reference/emamky-a-novinex",
    "Reference-pripravim": "reference/pripravim", "Sluzby": "sluzby",
    "Sluzba-systemy": "sluzby/webove-aplikace-a-systemy", "Sluzba-weby": "sluzby/firemni-weby",
    "Sluzba-automatizace": "sluzby/automatizace", "Sluzba-prevzeti": "sluzby/prevzeti-aplikace",
    "Ostrava": "ostrava", "Pruvodce": "pruvodce",
    "Pruvodce-kolik-stoji-web": "pruvodce/kolik-stoji-webove-stranky",
    "Pruvodce-kolik-stoji-aplikace": "pruvodce/kolik-stoji-webova-aplikace",
    "Pruvodce-prevzeti": "pruvodce/jak-prevzit-aplikaci",
    "Pruvodce-pohoda": "pruvodce/import-do-pohody",
    "Pruvodce-evidence-zakazek": "pruvodce/evidence-zakazek-bez-excelu",
    "Pruvodce-poptavky": "pruvodce/automaticke-zpracovani-poptavek",
}

def route_of(href):
    m = re.match(r"^([A-Za-z-]+)\.dc\.html(#.*)?$", href)
    if not m or m.group(1) not in PAGES:
        return href
    r = PAGES[m.group(1)]
    return "/" + (r + "/" if r else "") + (m.group(2) or "")

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
ATTR = {"class": "className", "for": "htmlFor", "tabindex": "tabIndex", "readonly": "readOnly",
        "maxlength": "maxLength", "autocomplete": "autoComplete", "viewbox": "viewBox",
        "srcset": "srcSet", "crossorigin": "crossOrigin", "datetime": "dateTime",
        "colspan": "colSpan", "defaultvalue": "defaultValue", "autocomplete": "autoComplete", "rowspan": "rowSpan", "enterkeyhint": "enterKeyHint"}
KEEP = re.compile(r"^(aria-|data-)")

def camel(n):
    return re.sub(r"[-:]([a-z])", lambda m: m.group(1).upper(), n)

def style_obj(s):
    parts = []
    for decl in re.split(r";(?![^(]*\))", s):
        if ":" not in decl:
            continue
        k, v = decl.split(":", 1)
        k, v = k.strip(), v.strip()
        if not k:
            continue
        if k.startswith("--"):
            key = json.dumps(k)
        else:
            if k.startswith("-webkit-"):
                k = "Webkit-" + k[8:]
            key = camel(k)
        parts.append(f"{key}: {json.dumps(v, ensure_ascii=False)}")
    return "{{" + ", ".join(parts) + "}}" if not any(p.startswith('"--') for p in parts) else \
        "{{" + ", ".join(parts) + "} as React.CSSProperties}"

def esc_text(t):
    return re.sub(r"[{}<>]", lambda m: "{" + json.dumps(m.group(0)) + "}", t)

class Conv(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []
        self.skip = 0
        self.stack = []

    def handle_starttag(self, tag, attrs):
        if tag in ("x-dc", "helmet", "html", "head", "body"):
            return
        if tag == "inquiryform":
            tag = "InquiryForm"
        if tag == "cookiesettings":
            tag = "CookieSettingsLink"
        if tag in ("script", "style", "link", "meta", "title") or self.skip:
            if tag not in VOID:
                self.skip += 1
            return
        a = []
        for k, v in attrs:
            if k == "style":
                a.append(f"style={style_obj(v or '')}")
                continue
            if k in ("href",) and v:
                v = route_of(v)
            if k == "src" and v and v.startswith("/_blob/"):
                v = IMGMAP[v[7:]]
            name = k if KEEP.match(k) else ATTR.get(k, camel(k) if ("-" in k or ":" in k) else k)
            if v is None:
                a.append(name)
            elif name in ("tabIndex", "colSpan", "rowSpan", "maxLength", "rows") and re.fullmatch(r"-?\d+", v):
                a.append(f"{name}={{{v}}}")
            else:
                a.append(f"{name}={json.dumps(v, ensure_ascii=False)}")
        href = dict(attrs).get("href") or ""
        if tag == "a" and re.match(r"^/(?!/)", route_of(href)) and not href.startswith("/web/"):
            tag = "Link"
        self.out.append("<" + tag + ("" if not a else " " + " ".join(a)) + (" />" if tag in VOID else ">"))
        if tag not in VOID:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and not self.skip:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag in ("x-dc", "helmet", "html", "head", "body"):
            return
        if self.skip:
            if tag in ("script", "style", "title"):
                self.skip -= 1
            return
        if tag in VOID:
            return
        if tag == "inquiryform":
            tag = "InquiryForm"
        if tag == "cookiesettings":
            tag = "CookieSettingsLink"
        if tag == "a" and self.stack and self.stack[-1] == "Link":
            tag = "Link"
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
        self.out.append(f"</{tag}>")

    def handle_data(self, d):
        if self.skip:
            return
        # JSX drops whitespace-only lines and trims line edges; HTML keeps one space.
        t = re.sub(r"[ \t\r\n\f]+", " ", d)
        if t == " ":
            self.out.append('{" "}')
            return
        lead, core, trail = t[:1] == " ", t.strip(" "), t[-1:] == " "
        self.out.append(('{" "}' if lead else "") + esc_text(core) + ('{" "}' if trail else ""))

    def handle_comment(self, d):
        pass

def scope_css(css, cls):
    # Font names stay as in the design; next/font declares the faces under the same names.
    css = re.sub(r"/_blob/([a-f0-9]+)", lambda m: IMGMAP[m.group(1)], css)
    # hoist keyframes
    keys = []
    def take(m):
        keys.append(m.group(0)); return ""
    css = re.sub(r"@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", take, css)
    # body rule -> the page wrapper itself
    css = re.sub(r"(^|\n|\})\s*body\{", lambda m: m.group(1) + "\n&{", css)
    return "\n".join(keys) + f"\n.{cls}{{\n{css}\n}}\n"

FIELD_NAMES = [("Co potřebujete", "type"), ("Popis", "message"), ("Jméno", "name"),
               ("Firma", "company"), ("E-mail", "email"), ("Telefon", "phone")]
FIELD_ATTRS = {"name": ' required autocomplete="name"', "company": ' autocomplete="organization"',
               "email": ' type="email" required autocomplete="email"', "phone": ' type="tel" autocomplete="tel"'}

def _close_div(src, start):
    """Index just past the </div> that closes the <div> opening at start."""
    depth, i = 0, start
    for m in re.finditer(r"<(/?)div\b[^>]*>", src[start:]):
        depth += -1 if m.group(1) else 1
        if depth == 0:
            return start + m.end()
    raise ValueError("unclosed div")

def _field(m):
    label_open, label_html, span_attrs, text = m.group(1), m.group(2), m.group(3), m.group(4)
    plain = re.sub(r"<[^>]+>", "", label_html)
    name = next(n for k, n in FIELD_NAMES if plain.strip().startswith(k))
    ph = html.escape(html.unescape(text.strip()), quote=True)
    if name == "message":
        return f'{label_open}{label_html}<textarea class="in" name="message" rows="3" placeholder="{ph}"{span_attrs}></textarea></label>'
    return f'{label_open}{label_html}<input class="in" name="{name}"{FIELD_ATTRS.get(name, "")} placeholder="{ph}"{span_attrs}></label>'

DEAD_LINKS = {
    "Ochrana osobních údajů": 'href="/privacy-policy/"',
    "LinkedIn": 'href="https://www.linkedin.com/in/halatao/" target="_blank" rel="noopener"',
    "GitHub": 'href="https://github.com/halatao/" target="_blank" rel="noopener"',
    "Více o převzetí aplikace →": 'href="/sluzby/prevzeti-aplikace/"',
}

def fix_links(src):
    """Give the design's placeholder links (href="#") their real targets."""
    def repl(m):
        attrs, text = m.group(1), m.group(2)
        key = re.sub(r"\s+", " ", html.unescape(text).replace("\u00a0", " ")).strip()
        if key == "Nastavení cookies":
            return f'<cookiesettings{attrs}>{text}</cookiesettings>'
        if key in DEAD_LINKS:
            return f'<a {DEAD_LINKS[key]}{attrs}>{text}</a>'
        return m.group(0)
    return re.sub(r'<a href="#"((?: [a-z-]+="[^"]*")*)>([^<]*)</a>', repl, src)

def real_forms(src):
    """Turn the drawn contact forms (spans) into a working <InquiryForm> with real fields."""
    out, pos = [], 0
    for m in re.finditer(r'<div class="(form|kform)"', src):
        if m.start() < pos:
            continue
        end = _close_div(src, m.start())
        block = src[m.start():end]
        block = '<inquiryform' + block[4:block.rindex("</div>")] + "</inquiryform>"
        # select: drawn value + "Na výběr: …" list -> real <select>
        def sel(mm):
            current, svg, opts = mm.group(2).strip(), mm.group(3), mm.group(5)
            items = [o.strip() for o in html.unescape(opts).split(":", 1)[1].split(",")]
            options = "".join(f'<option>{html.escape(o)}</option>' for o in items)
            return (f'{mm.group(1)}<span class="selv" aria-hidden="true">{current}</span>'
                    f'<select name="type" defaultvalue="{html.escape(html.unescape(current), quote=True)}" '
                    f'aria-label="Co potřebujete?">{options}</select>{svg}</span>{mm.group(4)}')
        block, n = re.subn(r'(<span class="in sel"[^>]*>)([^<]*)(<svg.*?</svg>)</span>(<span class="opts"[^>]*>(.*?)</span>)', sel, block, flags=re.S)
        assert n == 1, n
        block = re.sub(r'(<label class="field">)((?:(?!<span class="in"|</label>).)*?)<span class="in"((?: style="[^"]*")?)>([^<]*)</span></label>', _field, block, flags=re.S)
        assert 'span class="in">' not in block, block[:300]
        block, n = re.subn(r'<a href="#" (class="btn[^"]*"[^>]*)>([^<]*)</a>', r'<button type="submit" \1>\2</button>', block)
        assert n == 1
        out.append(src[pos:m.start()]); out.append(block); pos = end
    out.append(src[pos:])
    return "".join(out)

# ---------- motion (same language as the approved animated homepage) ----------
REVEAL_GROUPS = ["head", "work-head", "svc", "wlist", "tiers", "guides", "get", "faq-side", "cbox-side",
                 "foot-nav", "glist", "hub", "tgrid", "segs"]
REVEAL_UP = ["form", "clients", "guar", "tbl"]

def _mark(src, cls, value):
    return re.sub(r'<(\w+) class="(' + re.escape(cls) + r'(?: [^"]*)?)"(?![^>]*data-rv)',
                  lambda m: f'<{m.group(1)} class="{m.group(2)}" data-rv="{value}"', src)

def add_motion(src, name):
    # The design's scroll-driven "rise" becomes the one-time reveal used on the homepage.
    src = re.sub(r'class="rise"', 'data-rv="up"', src)
    src = re.sub(r'class="([^"]*?) rise"', r'class="\1" data-rv="up"', src)
    if not name.startswith("Pruvodce-"):
        for c in REVEAL_GROUPS:
            src = _mark(src, c, "g")
        for c in REVEAL_UP:
            src = _mark(src, c, "up")
    # Headline word by word (only plain-text headlines).
    def words(m):
        text = m.group(2)
        spans = " ".join(f'<span class="wd" style="--i:{i}">{w}</span>' for i, w in enumerate(text.split(" ")))
        return f'<h1{m.group(1)} aria-label="{text}"><span aria-hidden="true">{spans}</span></h1>'
    src = re.sub(r'<h1([^>]*)>([^<]+)</h1>', words, src, count=1)
    if name == "Main":
        src = re.sub(r'(line-height: 1"|class="disp")>4(\s|\u00a0|&nbsp;)roky</b>', r'\1><span data-count="4">4</span>\2roky</b>', src, count=1)
        src = re.sub(r'(line-height: 1"|class="disp")>8</b>', r'\1><span data-count="8">8</span></b>', src, count=1)
        src = re.sub(r'(line-height: 1"|class="disp")>do(\s|\u00a0|&nbsp;)2(\s|\u00a0|&nbsp;)h</b>', r'\1>do\2<span data-count="2">2</span>\3h</b>', src, count=1)
    if name == "Main":
        src = src.replace('<header class="wrap" style="', '<header class="wrap hd" style="', 1)
        flow = re.search(r'<span class="flow" aria-hidden="true">.*?</span>\s*</span>', src, re.S)
        if flow:
            n = [0]
            def item(m):
                tag = m.group(0)
                out = (tag.replace("<svg ", f'<svg class="fl-arrow" style="--i:{n[0]}" ', 1) if tag.startswith("<svg")
                       else tag.replace('style="', f'style="--i:{n[0]}; ', 1))
                n[0] += 1
                return out
            src = src.replace(flow.group(0), re.sub(r'<span style="[^"]*">|<svg [^>]*>', item, flow.group(0)))
    return src

def pascal(n):
    return "".join(p.capitalize() for p in n.split("-")) + "Page"

def main():
    os.makedirs(f"{REPO}/src/web", exist_ok=True)
    titles = {}
    for name, route in PAGES.items():
        src = open(f"{DESIGN}/{name}.dc.html", encoding="utf-8").read()
        css = "\n".join(re.findall(r"<style>(.*?)</style>", src, re.S))
        cls = "pg-" + (name.lower())
        body = add_motion(fix_links(real_forms(src[src.index("</helmet>") + 9: src.index("</x-dc>")])), name)
        c = Conv(); c.feed(body); c.close()
        jsx = "".join(c.out).strip()
        comp = pascal(name)
        open(f"{REPO}/src/web/{name}.css", "w", encoding="utf-8", newline="\n").write(scope_css(css, cls))
        open(f"{REPO}/src/web/{name}.tsx", "w", encoding="utf-8", newline="\n").write(
            f'/* Generated from Claude Design {name}.dc.html by scripts/design/convert_pages.py. */\n'
            f'/* eslint-disable @next/next/no-img-element -- static export with unoptimized images, sizes as in the design. */\n'
            f'import Link from "next/link";\n\n'
            + ('import { CookieSettingsLink } from "./CookieSettingsLink";\n' if "<CookieSettingsLink" in jsx else "")
            + ('import { InquiryForm } from "./InquiryForm";\n' if "<InquiryForm" in jsx else "") +
            f'import "./{name}.css";\n\n'
            f'export default function {comp}() {{\n  return (\n    <div className="web {cls}">\n{jsx}\n    </div>\n  );\n}}\n')
        d = f"{REPO}/src/app/(web)/{route}".rstrip("/")
        os.makedirs(d, exist_ok=True)
        open(f"{d}/page.tsx", "w", encoding="utf-8", newline="\n").write(
            f'import {{ JsonLd }} from "@/web/JsonLd";\nimport {{ pageMetadata }} from "@/web/meta";\nimport Page from "@/web/{name}";\n\n'
            f'export const metadata = pageMetadata("{name}");\n\n'
            f'export default function Route() {{\n  return (\n    <>\n      <Page />\n      <JsonLd name="{name}" />\n    </>\n  );\n}}\n')
        print(name, "->", "/" + route, len(jsx))

if __name__ == "__main__":
    DESIGN, REPO = sys.argv[1], sys.argv[2]
    IMGMAP.update(json.load(open(sys.argv[3], encoding="utf-8")))
    main()
