"""Collect the visible facts each page's JSON-LD is built from: H1, breadcrumbs, FAQ and the
"Zkontrolováno" date. Everything comes from the page text, so the structured data can only
say what the page itself says. Writes src/web/page-facts.json.

Usage: python scripts/design/page_facts.py <design/project dir> <repo dir>
"""
import html, json, re, sys

sys.path.insert(0, __file__.rsplit("/", 1)[0].rsplit("\\", 1)[0])
from convert_pages import PAGES, route_of  # noqa: E402

DESIGN, REPO = sys.argv[1], sys.argv[2]


def text(fragment):
    fragment = re.sub(r"<svg.*?</svg>", "", fragment, flags=re.S)
    fragment = re.sub(r"<[^>]+>", " ", fragment)
    return re.sub(r"\s+", " ", html.unescape(fragment).replace(" ", " ")).strip()


def facts(name):
    src = open(f"{DESIGN}/{name}.dc.html", encoding="utf-8").read()
    body = src[src.index("</helmet>"): src.index("</x-dc>")]
    out = {"h1": text(re.search(r"<h1[^>]*>(.*?)</h1>", body, re.S).group(1))}

    crumbs = re.search(r'<nav class="crumbs"[^>]*>(.*?)</nav>', body, re.S)
    if crumbs:
        items = []
        for m in re.finditer(r'<a href="([^"]+)"[^>]*>(.*?)</a>|<span style="[^"]*">(.*?)</span>', crumbs.group(1), re.S):
            if m.group(1):
                items.append({"name": text(m.group(2)), "path": route_of(m.group(1))})
            else:
                items.append({"name": text(m.group(3)), "path": "/" + (PAGES[name] + "/" if PAGES[name] else "")})
        out["crumbs"] = items

    faq_section = re.search(r'<section[^>]*>((?:(?!</section>).)*?<div class="faq">.*?)</section>', body, re.S)
    if faq_section:
        out["faq"] = [
            {"q": text(m.group(1)), "a": text(m.group(2))}
            for m in re.finditer(r"<details[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>", faq_section.group(1), re.S)
        ]

    checked = re.search(r"Zkontrolováno (\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})", text(body))
    if checked:
        d, m, y = checked.groups()
        out["checked"] = f"{y}-{int(m):02d}-{int(d):02d}"
    return out


if __name__ == "__main__":
    data = {name: facts(name) for name in PAGES}
    open(f"{REPO}/src/web/page-facts.json", "w", encoding="utf-8", newline="\n").write(
        json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    )
    for name, f in data.items():
        print(f"{name:30s} faq {len(f.get('faq', [])):2d}  crumbs {len(f.get('crumbs', []))}  checked {f.get('checked', '-')}  h1 {f['h1'][:50]}")
