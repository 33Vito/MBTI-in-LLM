# site/ — final single-file page (MBTI-T3, steps E+F)

Entry point: `site/index.html`. It is one file with no build step, no external requests, and a CSP of `default-src 'none'`.

Base: `arena/site/candidate-3/index.html`. Grafts come from candidates 1 and 2 (see the change list below).

## How the copy is stored, and why

**All reader-facing copy and source metadata live in one block:** `<script type="application/json" id="content">`, near the end of the file. This covers card fields, community-says sources with dates, jokes, section prose, table rows, scenario labels, diagram labels and link URLs. A small inline renderer, the last `<script>`, builds the page from that block and holds no copy of its own.

- **Links never appear as raw HTML in the copy.** Every URL is in `content.sources` with a `label`, a `url` and a `date`. Prose refers to a source by id:
  - `[[id]]` or `[[id|label;id2]]` renders as a bracketed citation `[label, date]`.
  - `{{id|text}}` renders as an inline link followed by its date.
  - Official docs and repositories without a publication date use `"date": "undated"` with a `checked` date. They render as `未注日期 · 2026-12-02 查`.

  Fixing a URL or a date is therefore a one-line edit, and the fix shows up everywhere that source is cited.
- **Sprites and schematics are art, not copy.** They sit in `<template>` elements. Their accessible names and every word drawn inside the schematics (`data-k` slots) come from the JSON.
- **The Tony quote.** Tony confirmed the Open Q4 sentence with "是原话，可用" (item 7, event e186, 2026-12-02). It lives verbatim in `content.tonyQuote` (`status: TONY_CONFIRMED`, `confirmation: "Tony, item 7 e186, 2026-12-02"`), copied from `design/piece-design.md:20`. It renders in §2.2 as a parchment pull-quote with a coral rule and the label 「亲历 · 不是研究证据」, attributed to 托尼亲历. That styling keeps it apart from the white, ink-ruled evidence fences. The old placeholder and PENDING box are gone.

### No-JS fallback: headings plus a note, not a full pre-render

**I chose a minimal fallback.** It holds the static `<title>`, the hero kicker and `h1`, the Part 2 and Part 3 `h2`s, and a `<noscript>` note saying the body is rendered from the inline JSON.

**Why not a full pre-render:**
- A build-free pre-render would mean keeping a hand-written copy of roughly 20 KB of prose in step with the JSON. Every copy fix would then touch two places, and the two would drift. That defeats fix 1.
- Generating the pre-render from the JSON would need a generator, which is a build step.

**How drift is controlled:** the fallback headings carry `data-fb="<json path>"`. `check.mjs` fails if any of them, or the `<title>`, differs from the JSON. A heading edit therefore fails the check until the fallback matches.

**Cost:** a reader with JS off sees the headings and the note, not the essay. The audience reads this in a normal browser, and the CSP still allows the inline script, so I accepted that cost.

## Checks

- `node site/check.mjs` runs static checks with no dependencies:
  - no external `src`, stylesheet/preload `href`, `@import` or `url()`
  - the CSP meta is present
  - the JSON parses
  - the Tony quote appears exactly once, verbatim and rendered, and the old placeholder appears 0 times
  - every source has a URL and a date (or `undated` plus a checked date)
  - every citation token resolves, every registered source is cited at least once, and every source appears in the sources list
  - the fallback headings match the JSON
  - the file is under 300 KB

  A mutation test (Q4 sentence placed in the body, an external `<img src>`, an emptied date, a changed fallback heading) made the matching checks fail.
- `node site/browser-check.mjs [chrome-path]` drives headless Chrome over CDP with no dependencies (Node 22 or later). At 1280px and 360px it checks:
  - the network log shows the document only
  - `scrollWidth` equals the viewport
  - there are no console errors
  - `innerText` contains the placeholder but not the Q4 sentence
  - the portrait well is 104×104
  - every visible text element is at least 4.5:1 with no reduced opacity
  - each scenario button selects one pane and four cells while all text stays at full opacity and at least 4.5:1

  It writes screenshots to `site/shots/`.

## Change list against candidate 3

Grafts:
- **From C1:**
  - The two-layer evidence block in §2.2 now has full headings: 第一层「起名字，可能帮人『想到』该派什么活」 with a `因果未验证` badge, and 第二层「在『已经指定的任务』里，像人的 AI 会被多用一点」.
  - A scope paragraph before the layers explains why they must not stand in for each other, and the 边界 fence uses C1's wording.
  - I softened C1's 「更容易被用」 to 「会被多用一点」 because the study reports a small effect.
  - C1's explicit `未注日期 · <date> 查` labels now cover every undated official doc or repo: Claude Code memory docs, the Codex repo, Orca Bots docs, n8n, Dify Key Concepts and the Dify tutorial.
- **From C2:**
  - On the Grok card, the r/claudexplorers link is now labelled as the dated ENTP-A reply (2026-01-24), and the community-says block lists the AgentTune Grok 4.7 counterexample (23/50 INTJ, 12/50 ISTJ, 2026-11-26).
  - The Grok drawer now links every supporting source: the @MaraCakeHotSale 「出厂 ENFJ」 screenshot, the nishiyama hackathon write-up and the Grok Build announcement.
  - C2's Chinese translation of the @stretchcloud quote sits under the English original, marked 译文. I checked it against `sources/critic-x-notes-2026-12-02.md:139`: “A terminal full of named sessions solves visibility. It doesn’t solve who gets to say yes.”

Fixes:
1. **Copy in one place.** All copy is in the JSON block, rendered by an inline renderer, with the headings-only fallback described above.
2. **Contrast.**
   - `--ink-muted` went from `#78716C` (4.33:1 on parchment, 3.93:1 on `#EDE8DD`) to `#68625C` (5.43:1 on parchment, ≥ 4.9:1 on every surface used).
   - The `opacity: .8` / `.85` on the fact and joke micro-labels is gone; they now use an explicit `#D8D3C8` on ink.
   - Scenario highlighting no longer dims the other panes. The selected pane gets a 3px ink border, a `#FFFBEA` background, the pixel shadow and a 「▶ 当前场景推荐」 badge. Selected table cells get the same background and an inset border.
3. **Mobile well.** The portrait well is 104×104 at every width. Only the sprite drops to 80px below 420px, per spec §5.3.
4. **Tony slot.** It is unchanged in substance: placeholder only, and the Q4 sentence lives only in the non-rendered JSON field.
5. **No external requests.** The CSP `default-src 'none'` is kept, and the browser check confirms zero external requests.

Deliberately not taken:
- **C1's editorial sentence attributing 「用户想看 Bot 的工作状态，主要是为了安心」 to the Grok design team.** I could not tie that sentence to a locator in T1, so it stays out.
- **C1's and C2's longer §3.1 prose (the @0xRafy quote, the Tech Demos narrative).** C3's shorter §3.1 plus the Hybrid Stack list already carries the Tech Demos case. I kept the scope as the judge picked it.
- **C3's in-copy repo pointers (「T1 §2」, `research/mbti-facts.md` in the sources heading).** I removed them from the published copy. Per C1's rationale, reader-facing citations are public URLs, and repo paths stay in comments.

Still open:
- **§2 and §3 prose is candidate-drafted** from T2 §4.2/§4.3 and still needs the content-review rounds.
- **C2 flagged one item for Research to confirm:** the zonted.com post is labelled "Huang" by inference from T1's numbering ([52]).
- **The "Implement" label in the spec schematic** sits tight against its box at 1280px. It was inherited from C3 and is cosmetic.

## Content review round 1 (applied 2026-12-02)

- **A1:** removed the candidate quote. The pending marker now points to piece-design §0 Q4, and the check asserts count=0.
- **B1–B7:** copy corrections against `research/mbti-facts.md:25,27,72` and `sources/critic-x-notes-2026-12-02.md:84-86,116-123`.
  - B7: the @uudonX mapping has no URL in the sources, so it can't go in the registry. 「不太敢直接说不」 became 「主见分偏低」, which rests on AA's conviction 35.
- **C1–C6:**
  - The AA version scope sits in the card footnote and in the Claude card drawer.
  - The text now separates AgentTune's GPT-6 Astra from AA's GPT-6.2 Astra.
  - New `botHome` source (T1 [48]) for the SOUL/MEMORY split. `orca285` is removed, since no release-notes claim remained to cite it.
  - `introGrokBot` is now cited in §3.1.
  - The spec schematic's Implement box is wider.
- **D:**
  - §2.4: @Snowbow1905's keep/drop specifics.
  - §3.1: @0xRafy's conductor loop, with new source `rafy`.
  - §3.3: the documented Dify support-flow example (`research/mbti-facts.md:76`).
- **E:** 主见 is the gloss for conviction throughout. Scope labels now read Chat/未注明 and Claude Code/子代理.
- **Z:** the zonted.com source is labelled Bernard Huang, with post date 2026-05-25 and checked 2026-12-02.

## Closeout: Tony quote confirmed (2026-12-02)

Round history for `site/index.html`:

| Round | What changed | Size (bytes) |
|---|---|---|
| E+F (graft + verify) | C3 base plus C1/C2 grafts; copy moved into the `#content` JSON; contrast, 104px well, CSP | 88,962 |
| Content review round 1 | A1 (quote removed while pending), B1–B7, C1–C6, D, E, Z | 90,351 |
| Round 2 closure (M1–M4) | M1 hedged §2.3 opener; M2 `orcaDocs` cited in §3.1; M3 Gemini drawer scope matches its badge; M4 Khazix link in Claude drawer | 90,522 (+171) |
| Closeout | Placeholder replaced by Tony's confirmed pull-quote; PENDING styles removed | 90,424 (-98) |

Checks changed at closeout:
- `check.mjs` now asserts that the quote appears exactly once (count=1), verbatim, as `TONY_CONFIRMED` with the confirmation recorded, and rendered rather than hidden. It also asserts that the placeholder appears 0 times and no PENDING markup is left. It accepts an optional path so broken copies can be checked.
- `browser-check.mjs` asserts that the quote is in `innerText` exactly once, visible, and at least 4.5:1, and that the placeholder is absent. It also saves `shots/phone-360-tony-quote.png`.
- `mutation-test.mjs` is new. It checks broken temp copies for seven faults: missing quote, duplicated quote, returned placeholder, external src, empty date, uncited source and fallback drift. All seven must fail.
