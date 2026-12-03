"""Build the single-file app: python3 build.py  ->  dist/index.html

The page is one self-contained HTML file. src/template.html holds the markup,
styles and app code; the data and helper scripts below are inlined where the
template says /*DATA*/, in this order (later files use names from earlier ones).
"""
import os

ROOT = os.path.dirname(os.path.abspath(__file__))
PARTS = [
    "src/rules.js",             # chapters, lessons, quiz questions (MODULES)
    "src/scenarios.js",         # scenario setup checklists (SCN)
    "src/figures.js",           # icons, diagrams, setup visuals (ICONS, FIG, setupVisual)
    "src/concepts-widgets.js",  # concept cards, trimmed text, interactive widgets (CONCEPT, W)
    "src/refs.js",              # generated rulebook highlight boxes (REFS)
]


def build():
    template = open(os.path.join(ROOT, "src/template.html"), encoding="utf-8").read()
    if "/*DATA*/" not in template:
        raise SystemExit("src/template.html is missing the /*DATA*/ marker")
    data = "\n".join(open(os.path.join(ROOT, p), encoding="utf-8").read() for p in PARTS)
    out = os.path.join(ROOT, "dist")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "index.html"), "w", encoding="utf-8") as f:
        f.write(template.replace("/*DATA*/", data))
    print("built dist/index.html (%d KB)" % (os.path.getsize(os.path.join(out, "index.html")) // 1024))


if __name__ == "__main__":
    build()
