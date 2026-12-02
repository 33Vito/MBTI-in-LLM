# Repo layout proposal: site, slides, room tour

Task: ITEM32-REPO-LAYOUT. Author: Coding Bot. Date: 2026-12-02.
Based on: `main` at `1dbdbcb`. Proposal only: nothing has been moved, deleted or committed.

> **Update, 2026-12-02:** Tony had the five room tour pages parked in `review/` for now, so the root is clean.
> This replaces the `room-tour/index.html` part of this plan for the moment, including the steps that move room tour pages out of the root.
> Where the accepted tour will finally live is an open question. The rest of the plan stands.

## Recommendation in short

**Keep the three pieces separate.** Give each its own folder, link them from one README, and move every losing version into `archive/`.
Do the move after the merged deck (`slidesMerge-v3.html`, being built now) is accepted. Agents are still reading and writing paths in `review/`.

## a) Target tree

```
README.md            NEW. What each piece is, which file to open, and the old-to-new path list.
AGENTS.md CLAUDE.md .gitignore
site/                The essay (Chinese). Not touched: its checks find files relative to this folder.
slides/index.html    The accepted deck. Added only after Tony accepts one.
room-tour/index.html The accepted 3D tour (today's roomTourPi.html).
archive/slides/      The 10 earlier decks: v1, v2, and both v3 finalists. Kept as records, never edited.
archive/room-tour/   The Codex and Gemini tours and the first Claude tour.
review/              Review notes and instructions only (.md). File names unchanged.
assets/              TonyCozyRoom.png, the photo the room tours were modelled on. Not moved.
design/ research/ sources/  Not moved: they are the evidence that every piece cites.
arena/               Not moved. Stays ignored by git, on this computer only.
```

`design/`, `research/` and `sources/` stay because the files cite them by path and line. For example, `research/mbti-facts.md` is named 233 times, including inside the two frozen v3 decks, which we may not edit.

## b) One piece or three?

| | Combine into one file | Keep separate, linked by a README (recommended) |
|---|---|---|
| Reader | One link to share | Pick the piece that fits: read, present, or explore |
| Language | Mixes a Chinese essay with English slides and tour | Each piece stays in one language |
| Code | The deck and the tour both take over the keyboard and the `#` in the address, and all define page-wide styles. They would need rewriting to coexist. | No code change |
| Checks | `site/check.mjs` covers only the essay. A combined page needs new checks. | Existing checks keep working |
| Frozen files | Cannot be combined without copying and changing accepted work | Every byte stays the same |
| Cost | Content overlaps: the tour already retells the essay in English and has its own 3-slide version | A fact fix may be needed in three places |

Size is not the reason to separate: essay + GPT v3 deck + tour is about 196 KB.

Embedding one page inside another is also blocked: the essay and both v3 decks use `default-src 'none'`, which forbids frames. Plain links are fine.

**What would change my mind:**
- Tony wants one public address. Then add a small `index.html` with three links, not a combined file. GitHub Pages is off today.
- Tony wants to present the tour and the deck as one talk. Then link the tour's last stop to the deck.
- The same facts keep needing fixes in all three. Then share one data source and build the pages from it.

## c) Migration plan

**Wait for:** (1) Tony accepts a final deck; (2) the merge worker and round-3 reviewers are finished; (3) Tony approves this plan.
**Branch:** `docs/repo-layout`. Merging it to `main` needs Tony's yes.

Commit 1, moves only (run from the repo root, stop on any error):

```sh
set -euo pipefail
mkdir -p room-tour archive/slides archive/room-tour
for v in "" -v2; do for p in Claude GPT Gemini Grok; do
  git mv "review/slides$p$v.html" archive/slides/; done; done
git mv review/slidesClaude-v3.html review/slidesGPT-v3.html archive/slides/
git mv roomTourPi.html room-tour/index.html
# Pi now has a CSP line, so it no longer equals roomTourClaude.html. Check each hash, or stop:
echo "2c03f67cd3aa4f0f8394e47cca64a0a3ecd788596e91d54dfdae07c0a2281636  room-tour/index.html" | shasum -a 256 -c
echo "de12e52f61b6187b8fa8d4fb5784fe8a01d480dd36d5343f825e8c6b51069270  roomTourClaude.html" | shasum -a 256 -c
git rm roomTourClaude.html
git mv roomTourClaude-v1-backup.html roomTourCodex.html roomTourGemini.html archive/room-tour/
git mv roomTourJudge.md review/roomTourJudge.md
# Only after Tony accepts the deck. The file is new today, so commit it first in its own commit:
mkdir -p slides && git mv review/slidesMerge-v3.html slides/index.html
```

If Tony picks a v3 finalist instead of the merge, use `cp` from `archive/slides/` to `slides/index.html`, and move the merge to `archive/slides/`.

Commit 2, text only: create `README.md`; add a short "Repo layout" section to `AGENTS.md`.

**Left alone on purpose:** old paths inside review notes and decks (62 mentions of `review/slides*.html`). They are dated records. The README will say: "paths in records are as of commit `1dbdbcb`", and list old path -> new path.

**Check after the move:**
- `shasum -a 256`: Claude v3 `4ad8a5d7…`, GPT v3 `9d99478c…`, room tour `2c03f67c…` (55,427 B, with the CSP), essay `c596fcc6…`.
- Every file content from before still exists (compare `git ls-files -s` blob ids). One expected exception: the pre-CSP room tour, kept in history at `1dbdbcb`.
- `node site/check.mjs` and `node site/mutation-test.mjs`. Run `browser-check.mjs` in a separate clone: it rewrites screenshots in `site/shots/`.
- Open `site/`, `slides/` and `room-tour/` `index.html` in a browser.

**Undo:** revert the two commits. All old files also stay in history at `1dbdbcb`.

**Must never be lost:**
- Both v3 finalists, byte for byte.
- `review/*.md`, `sources/` (the three-round transcripts are the only verbatim record), `research/`, `design/`.
- `arena/`: 15 MB, **not in git at all**, and `site/NOTES.md` points to its candidate 3. Never run `git clean -x`. Suggest copying it to a folder outside the repo first.
- Branch `feat/mbti-site`: its two commits are not in main's history. Its site files are identical to main's and its design file is older, so no content is missing, but keep the branch.

## d) Root cleanup

| File now at root | What happens | Why |
|---|---|---|
| `roomTourPi.html` | -> `room-tour/index.html` | Accepted version (item 30) |
| `roomTourClaude.html` | removed | Exact copy of Pi from before the CSP (`de12e52f…`). It stays in history at `1dbdbcb`, so nothing is lost |
| `roomTourClaude-v1-backup.html` | -> `archive/room-tour/` | The version the judge report scored (43,452 B) |
| `roomTourCodex.html` | -> `archive/room-tour/` | Not chosen |
| `roomTourGemini.html` | -> `archive/room-tour/` | Not chosen. The judge found an error that repeats all session |
| `roomTourJudge.md` | -> `review/roomTourJudge.md` | It is a review note |

Root afterwards: `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `README.md`, and folders.

## Corrections to the brief, and open points

- `review/` holds 32 files, not 33. There are 4 cross-review files (`xrev-*.md`) plus their instructions, not 12.
- **Room tour CSP: done.** Tony approved it on 2026-12-02 (item 32). `roomTourPi.html` gained one line, a CSP (browser rule that blocks outside loading), and nothing else: 55,247 -> 55,427 B, `de12e52f…` -> `2c03f67c…`. Not committed yet, so commit it before the move. Still without a CSP, and only kept as records: `roomTourClaude.html`, `roomTourClaude-v1-backup.html`, `roomTourCodex.html`, `slidesClaude.html`, `slidesGrok.html`.
- Cleaning up the old worktree `MBTI-in-LLM-IntroRoomTour3D` (clean, at `5863363`) is not part of this plan.

## Evidence

- Rehearsed commit 1 (without the merged deck, and before the CSP line; the `cmp` check was used then) in a throwaway clone of `1dbdbcb`: exit 0, 15 renames, 1 removal, no file content lost (blob list identical before and after), all four hashes as listed above. `check.mjs`: all passed. `mutation-test.mjs`: 7 of 7 caught. `browser-check.mjs`: exit 0.
- `git log --follow` still finds older history for the moved Claude v3 deck and room tour.
- Keyboard and hash handlers, languages and CSP lines were found by reading the files with grep. Not tested: a combined page.
