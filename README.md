# Mage Knight: The Apocalypse Dragon – Rules Trainer

An interactive, phone-first trainer for every new rule in the **Mage Knight: The Apocalypse Dragon** expansion. It assumes you already know the base game and earlier expansions.

- **The big picture**: everything new in the box on one screen, how the systems feed each other (possessed enemy → Psychic Attack → Faction token, Horseman → destroyed site → stronger Dragon head) and which scenarios need each one.
- **Learn for game night**: pick a scenario and mode and get only the rules it uses, in the order they come up, each system opening with what it is. Tick extras that apply (Coral, Proxy player, new tiles, Quests, campaign).
- **Tricky rules** (optional): the exceptions and FAQ rulings people play wrong, plus anything you missed, as flip cards or a quiz, for all rules or one scenario.
- **Chapters** start with the idea (what it is, why it matters), then short rule cards with diagrams and "Try it" widgets, each followed by quick checks. Rules that change something you know open with a "What happens?" guess (a warm-up, not scored); brand-new procedures get a worked example after the rule.
- **191 quiz questions**, each pointing to its rulebook page, with progress, mistakes review and a mixed quiz.
- **Practice tools**: Dragon combat simulator, air attack, ziggurat floors, Psychic Block, possessed enemy builder, Quest offer and more.
- **Setup helper** for every scenario, mode and player count: components to take out, a map drawing, a round timeline and a checklist.
- **Installable**: add it to your home screen (iPhone: Share → Add to Home Screen). It opens like an app and works offline.
- **Rulebook viewer (optional)**: add your own copy of the rulebook PDF and every page reference opens that page with the exact paragraphs highlighted. The PDF stays in your browser and is never uploaded.

Get the rulebook from BoardGameGeek (free account): https://boardgamegeek.com/filepage/320488/mage-knight-the-apocalypse-dragon-rulebook

## Build and run

```sh
python3 build.py          # writes dist/: index.html, manifest, icons, service worker
open dist/index.html      # or serve the folder: python3 -m http.server -d dist
```

## Test

```sh
pip install playwright && python3 -m playwright install chromium
python3 build.py && python3 tests/test_app.py
RULEBOOK_PDF=rulebook/rulebook.pdf python3 tests/test_app.py   # also tests the PDF viewer
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`: build, test, then deploy `dist/` to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Rulebook highlights

`src/refs.js` holds the highlight boxes (page + position) for every rule card and question. Regenerate it whenever you add or rename a lesson section or add, remove or reorder questions:

```sh
pip install pdfplumber
cp ~/Downloads/<rulebook>.pdf rulebook/rulebook.pdf    # git-ignored
python3 tools/rulebook/blocks.py                       # PDF -> build/blocks.json
node tools/rulebook/match.js                           # -> src/refs.js, build/match-report.txt
python3 tools/rulebook/check.py "psychic|Blocking it" "psychic-4"   # eyeball -> build/check.png
```

## App icon

`python3 tools/icons/make_icons.py` redraws `assets/*.png` (needs Pillow).

## Claude Code

`docs/claude-code-prompt.md` is a ready-made prompt for starting a Claude Code session on this repo.

## Copyright

Rules are summarised in our own words with page references; no rulebook text, images or PDF are included. Mage Knight is © WizKids.
