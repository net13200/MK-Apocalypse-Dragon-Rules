"""End-to-end checks of dist/index.html at phone size.

Usage:
  python3 build.py
  python3 tests/test_app.py            # pip install playwright && playwright install chromium
  RULEBOOK_PDF=rulebook/rulebook.pdf python3 tests/test_app.py   # also tests the rulebook viewer
  PDFJS_DIR=node_modules/pdfjs-dist/build ...                     # optional: serve pdf.js locally (offline)

Checks: no script errors, no sideways scroll at 400px, every chapter and widget renders,
the lesson flow runs, every setup combination fills its templates, and (with a PDF)
adding the rulebook and opening highlighted pages.
"""
import functools
import http.server
import os
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF = os.environ.get("RULEBOOK_PDF")
failures = []


def check(ok, msg):
    print(("ok   " if ok else "FAIL ") + msg)
    if not ok:
        failures.append(msg)


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=os.path.join(ROOT, "dist"))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, "http://127.0.0.1:%d/index.html" % httpd.server_port


def main():
    httpd, url = serve()
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        # The service worker would bypass request routing, so the main checks run without it;
        # a separate context below checks that it registers.
        sw_page = browser.new_context().new_page()
        sw_page.route("https://fonts.googleapis.com/**", lambda r: r.abort())
        sw_page.goto(url)
        check(sw_page.evaluate("navigator.serviceWorker.ready.then(r=>!!r.active)"), "service worker registers")
        # offline: the page opens from the cache, both by its own URL and the installed start URL
        sw_page.context.set_offline(True)
        for u in [url, url.replace("index.html", "")]:
            try:
                sw_page.goto(u)
                ok = sw_page.evaluate("typeof MODULES!=='undefined'&&!!document.querySelector('.next')")
            except Exception:
                ok = False
            check(ok, "works offline: %s" % (u.rsplit("/", 1)[-1] or "start URL"))
        ok = sw_page.evaluate("fetch('icon-192.png').then(r=>r.ok).catch(()=>false)")
        check(ok, "works offline: icon from cache")
        sw_page.context.close()
        page = browser.new_context(viewport={"width": 400, "height": 860}, service_workers="block").new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.route("https://fonts.googleapis.com/**", lambda r: r.abort())
        pdfjs = os.environ.get("PDFJS_DIR")  # optional local pdfjs-dist/build folder, for offline runs
        if pdfjs:
            page.route("https://cdnjs.cloudflare.com/**", lambda r: r.fulfill(
                path=os.path.join(pdfjs, r.request.url.split("/")[-1]), content_type="application/javascript"))

        page.goto(url)
        page.wait_for_timeout(400)
        check(page.locator("#rbcard").count() == 1, "home shows the rulebook card first")
        check("boardgamegeek.com" in page.inner_html("#rbcard"), "rulebook card links to BoardGameGeek")

        for asset in ["manifest.webmanifest", "sw.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"]:
            check(page.request.get(url.replace("index.html", asset)).ok, "installable: %s is served" % asset)
        manifest = page.request.get(url.replace("index.html", "manifest.webmanifest")).json()
        check(manifest.get("display") == "standalone" and len(manifest.get("icons", [])) >= 3, "manifest is standalone with icons")

        modules = page.evaluate("MODULES.map(m=>m.id)")
        for m in modules:
            page.goto(url + "#read-" + m)
            page.wait_for_timeout(100)
            check(page.locator(".wbox:empty").count() == 0, "chapter %s: widgets render" % m)

        page.goto(url + "#ch-psychic")
        page.wait_for_timeout(150)
        kinds = []
        for _ in range(40):
            if not page.locator(".kind").count():
                break
            kinds.append(page.inner_text(".kind").split("\n")[0])
            if page.locator(".opt:not([disabled])").count():
                page.click(".opt >> nth=0")
            if not page.locator("#fn").count():
                break
            page.click("#fn")
        check(kinds[:1] == ["The idea"] and "Quick check" in kinds, "lesson flow: idea card, rules and quick checks")

        page.goto(url + "#setup")
        page.wait_for_timeout(150)
        bad = []
        for sc in page.evaluate("SCN.map(s=>s.id)"):
            page.select_option("#ssel", sc)
            for mode in ["comp", "coop", "solo"]:
                if not page.locator("[data-sm=%s]" % mode).count():
                    continue
                page.click("[data-sm=%s]" % mode)
                for n in ["2", "3", "4"]:
                    if page.locator("[data-sp='%s']" % n).count():
                        page.click("[data-sp='%s']" % n)
                    text = page.inner_text("#view")
                    if "{" in text or "[p" in text or "undefined" in text or "NaN" in text:
                        bad.append("%s/%s/%s" % (sc, mode, n))
        check(not bad, "setup helper fills every scenario/mode/player count %s" % bad)

        page.goto(url + "#tools")
        page.wait_for_timeout(100)
        for tool in page.eval_on_selector_all("[data-tool]", "els=>els.map(e=>e.dataset.tool)"):
            page.goto(url + "#tool-" + tool)
            page.wait_for_timeout(80)
            check(len(page.inner_text("#tb")) > 20, "practice tool %s renders" % tool)

        # the big picture and learning paths
        page.goto(url + "#big")
        page.wait_for_timeout(200)
        check(page.locator(".chain").count() == page.evaluate("BIG.chains.length"), "big picture shows every chain")
        check(page.locator(".sys").count() >= 12, "big picture lists the systems")
        unref = page.evaluate("[...document.querySelectorAll('#view button.chip.pg')].filter(b=>!REFS[b.dataset.ref]).map(b=>b.textContent)")
        check(not unref, "big picture: every page chip has a highlight %s" % unref)
        check(page.evaluate("document.documentElement.scrollWidth") <= 400, "big picture: no sideways scroll")
        bad = page.evaluate("""SCN.flatMap(sc=>Object.keys(sc.modes).map(md=>{const S=pathSteps(sc.id,md);
            return S.filter(x=>x.t==='rule').length&&S.every(x=>x.t!=='rule'||x.m)?null:sc.id+'-'+md})).filter(Boolean)""")
        check(not bad, "every scenario and mode has a path %s" % bad)
        missing = page.evaluate("""[...Object.values(PATHS).flatMap(p=>p.phases.flatMap(x=>x[1])),...Object.values(EXTRAS).flatMap(x=>x.k)]
            .map(k=>k.split('@')[0]).filter(k=>!MODULES.some(m=>m.lesson.some(x=>m.id+'|'+x.h===k)))""")
        check(not missing, "path sections exist %s" % missing)
        page.goto(url + "#night")
        page.wait_for_timeout(200)
        page.select_option("#nsel", "apoc")
        before = page.locator(".phases > li").count()
        page.locator("[data-px=coral]").check()
        page.wait_for_timeout(100)
        check(page.locator(".phases > li").count() == before + 1, "game night: an extra adds a part")
        check(page.locator("[data-px=tiles]").count() == 0, "game night: extras already in the path are hidden")
        check(page.evaluate("document.documentElement.scrollWidth") <= 400, "game night: no sideways scroll")
        page.goto(url + "#path-council-comp")
        page.wait_for_timeout(200)
        for _ in range(200):
            if page.locator(".done").count():
                break
            opt = page.locator(".opt:not(:disabled)")
            if opt.count():
                opt.first.click()
            page.click("#fn")
        check(page.locator(".done").count() == 1 and "Ready for" in page.inner_text(".done"), "game night path runs to the end")
        check(page.locator("[data-setup]").count() == 1, "path end links to the setup helper")

        # examples: guess before the rule (warm-up, not scored), worked example after it
        bad_ex = page.evaluate("""Object.entries(EX).filter(([k,e])=>{const[m,h]=k.split('|');const mod=MODULES.find(x=>x.id===m);
            const ok=mod&&mod.lesson.some(s=>s.h===h)&&typeof e.p==='number'&&e.sit&&(e.k==='guess'?(e.o.length>=2&&e.a>=0&&e.a<e.o.length&&e.why):(e.k==='worked'&&e.steps.length>0));return !ok}).map(x=>x[0])""")
        check(not bad_ex, "every example matches a section and is complete %s" % bad_ex)
        page.goto(url + "#ch-psychic")
        page.wait_for_timeout(200)
        before = page.evaluate("localStorage.getItem('mkad-trainer-v1')")
        for _ in range(6):
            if page.locator("[data-x]").count():
                break
            page.click("#fn")
        check(page.locator("[data-x]").count() >= 2 and "Skip to the rule" in page.inner_text("#fn"), "a guess comes before its rule")
        page.locator("[data-x]").first.click()
        page.wait_for_timeout(100)
        check(page.locator(".fb").count() == 1 and "See the rule" in page.inner_text("#fn"), "picking a guess shows why")
        after = page.evaluate("localStorage.getItem('mkad-trainer-v1')")
        strip = "JSON.stringify(Object.fromEntries(Object.entries(JSON.parse(%s||'{}')).filter(([k])=>k!=='pos'&&k!=='last')))"
        check(page.evaluate(strip % repr(before)) == page.evaluate(strip % repr(after)), "a guess isn't scored")
        page.click("#fn")
        check(page.locator(".card.rule h2").count() == 1, "the rule follows the guess")
        page.goto(url + "#read-dragon")
        page.wait_for_timeout(200)
        check(page.locator("details.exbox").count() >= 3, "chapter reading view shows the examples")

        # tricky rules: refresher list and quiz, all rules or one scenario
        page.goto(url + "#tricky")
        page.wait_for_timeout(200)
        n_all = page.locator("details.flip").count()
        check(n_all >= 40, "tricky rules lists exceptions and FAQ (%d)" % n_all)
        page.locator("details.flip summary").first.click()
        check(page.locator("details.flip[open] .ans").count() == 1, "tricky rules: a card flips open")
        page.select_option("#tsel", "dragon")
        page.wait_for_timeout(150)
        n_dragon = page.locator("details.flip").count()
        check(0 < n_dragon < n_all, "tricky rules: scenario filter (%d)" % n_dragon)
        check(page.evaluate("document.documentElement.scrollWidth") <= 400, "tricky rules: no sideways scroll")
        page.click("#tq")
        page.wait_for_timeout(150)
        check("Tricky rules" in page.inner_text(".flowtop"), "tricky rules quiz starts")

        check(page.evaluate("document.documentElement.scrollWidth") <= 400, "no sideways scroll at 400px")

        if PDF:
            page.goto(url)
            page.wait_for_timeout(300)
            page.set_input_files("#rbFile", PDF)
            page.wait_for_timeout(800)
            check("Rulebook added" in page.inner_text("#rbcard"), "adding the rulebook PDF")
            page.goto(url + "#read-oasis")
            page.wait_for_timeout(300)
            page.click("button.chip.pg[data-ref='oasis|Floors and traps']")
            page.wait_for_timeout(4000)
            check(page.locator("#pvBody canvas").count() == 1 and page.locator(".hl").count() > 0,
                  "viewer opens the page with highlights")

        check(not errors, "no script errors %s" % errors)
        browser.close()
    httpd.shutdown()
    print("\n%d failure(s)" % len(failures))
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
