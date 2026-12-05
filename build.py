"""Build the app: python3 build.py  ->  dist/ (index.html, manifest, icons, service worker)

The page is one self-contained HTML file. src/template.html holds the markup,
styles and app code; the data and helper scripts below are inlined where the
template says /*DATA*/, in this order (later files use names from earlier ones).
"""
import hashlib
import os
import shutil

ROOT = os.path.dirname(os.path.abspath(__file__))
PARTS = [
    "src/rules.js",             # chapters, lessons, quiz questions (MODULES)
    "src/scenarios.js",         # scenario setup checklists (SCN)
    "src/figures.js",           # icons, diagrams, setup visuals (ICONS, FIG, setupVisual)
    "src/concepts-widgets.js",  # concept cards, trimmed text, interactive widgets (CONCEPT, W)
    "src/examples.js",          # guess-first and worked examples per section (EX)
    "src/paths.js",             # big picture and per-scenario learning paths (BIG, PATHS)
    "src/refs.js",              # generated rulebook highlight boxes (REFS)
]


def build():
    template = open(os.path.join(ROOT, "src/template.html"), encoding="utf-8").read()
    if "/*DATA*/" not in template:
        raise SystemExit("src/template.html is missing the /*DATA*/ marker")
    data = "\n".join(open(os.path.join(ROOT, p), encoding="utf-8").read() for p in PARTS)
    out = os.path.join(ROOT, "dist")
    os.makedirs(out, exist_ok=True)
    html = template.replace("/*DATA*/", data)
    with open(os.path.join(out, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    # installable app: manifest, icons and a service worker whose cache name changes with the content
    shutil.copy(os.path.join(ROOT, "src/manifest.webmanifest"), out)
    for name in os.listdir(os.path.join(ROOT, "assets")):
        shutil.copy(os.path.join(ROOT, "assets", name), out)
    sw = open(os.path.join(ROOT, "src/sw.js"), encoding="utf-8").read()
    version = hashlib.sha256((html + sw).encode("utf-8")).hexdigest()[:10]
    sw = sw.replace("__VERSION__", version)
    with open(os.path.join(out, "sw.js"), "w", encoding="utf-8") as f:
        f.write(sw)
    print("built dist/ (index.html %d KB, version %s)" % (os.path.getsize(os.path.join(out, "index.html")) // 1024, version))


if __name__ == "__main__":
    build()
