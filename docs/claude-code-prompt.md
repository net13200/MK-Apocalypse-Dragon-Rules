# Prompt for a new Claude Code session

Copy everything below the line into Claude Code, opened on this repo.

---

You're picking up my project **MK-Apocalypse-Dragon-Rules**: a phone-first, installable web app that teaches every rule of the board game expansion *Mage Knight: The Apocalypse Dragon* (WizKids). I already know the base game and all earlier expansions; the app only covers what's new in this box.

**Read first:** `CLAUDE.md` (layout, naming conventions, copyright rules) and `README.md` (build, test, deploy, regenerating rulebook highlights). Then run `python3 build.py && python3 tests/test_app.py` to confirm everything is green before changing anything.

**Where things stand**
- Live at https://net13200.github.io/MK-Apocalypse-Dragon-Rules/ via GitHub Pages. Every push to `main` builds, tests (Playwright, 400px) and deploys through `.github/workflows/pages.yml`. Pull requests are built and tested only.
- One self-contained page: `src/template.html` + data/scripts inlined by `build.py`. No framework, no npm runtime.
- Content: 21 chapters (core rules, every scenario, variants), 191 quiz questions with rulebook page numbers, a "what it is / why it matters" card opening each chapter, 24 diagrams, 25 interactive "Try it" widgets (Dragon combat, air attack, ziggurat floors, Psychic Block, possessed enemy builder, Set Aside, Quest offer, Proxy player, starting level, Solo Conquest heroes, etc.), a setup helper per scenario/mode/player count (components, map drawing, round timeline, checklist), search, progress and mistakes review.
- Optional rulebook viewer: the user adds their own PDF (BoardGameGeek link on Home), it's kept only in IndexedDB, rendered with pdf.js, and every page reference opens with the exact paragraphs highlighted (`src/refs.js`, generated from the PDF by `tools/rulebook/`).
- Installable PWA with offline support (manifest, service worker, sword-and-lightning icon).

**Hard rules**
- Never commit the rulebook PDF or any image/crop of it or of game components. Summarise rules in our own words with page numbers; don't paste rulebook text.
- Don't invent rules. Anything printed only on components (Dragon head tokens, possessed tokens, Site Description cards, the Against the Apocalypse scenario card, Quest cards, the Campaign book) isn't in the rulebook, so label examples as examples or ask me for the values.
- Keep question ids stable (append, don't reorder); they key saved progress and highlights. After changing sections or questions, regenerate `src/refs.js` (I'll put the PDF at `rulebook/rulebook.pdf`; it's git-ignored).
- Visual and interactive beats text. Each new concept opens with what it is and why it matters. Must work at 400px wide with no sideways scroll, in light and dark mode.
- Work on a branch and open a PR; I'll merge to deploy. Build and run the tests before every commit.

**Backlog (ideas I haven't decided on; ask me which to do)**
1. Stricter mastery: a question counts as mastered after two correct answers in a row, and missed questions come back a few questions later (spaced repetition).
2. Better answers: after a wrong answer, say why the option picked is wrong.
3. Picture questions: show a drawn situation (Dragon heads with Shields, a ziggurat with taken floors) and ask what happens next.
4. Scoring sheets: each scenario's scoring as an icon score pad, possibly an end-of-game score calculator.
5. Component values: if I send photos of the Dragon head tokens, possessed tokens or Site Description cards, add the real values to the simulator and builders.
6. Map accuracy: the setup map drawings are typical layouts; refine wedge/open shapes or let me tap to explore.
7. Review the automatic rulebook highlights (`build/match-report.txt`) and hand-fix any that point at too much.

Start by confirming the build and tests pass, then tell me in a few lines what you found and which backlog item you'd suggest first.
