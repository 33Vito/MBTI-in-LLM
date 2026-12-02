# ITEM17-BOTREV round 3 (final): Coding seat

Reviewer: Coding Bot (claude pane, Opus 5.5). Date: 2026-12-02. Ground truth: `sources/three-round-transcripts-2026-12-02.md` (`src:<line>`). Round 1 items come from `review/botrev-coding.md`; fix-sheet items come from `review/botrev-r1-fixsheet.md`.

## Step 0: drift check (run before anything was opened)

`shasum -a 256` + `wc -c`, all four match the dispatch exactly:

| file | sha256 prefix | bytes | lines |
|---|---|---|---|
| slidesGrok-v2.html | b170b14ae574b681 | 61,593 | 1,051 |
| slidesClaude-v2.html | b8802b0a14579cb7 | 76,445 | 903 |
| slidesGemini-v2.html | 70ec4ef0601cf404 | 93,252 | 2,216 |
| slidesGPT-v2.html | 6fc1bcd6d6bd9fa6 | 37,046 | 127 |

## Method (fresh, re-run from scratch)

- Headless Chrome over raw CDP (Node 22), `file://` load at 1280x800, at 360x740 (mobile emulation) and at **1440x900**. I walked every slide with real ArrowRight key events. Then I pressed Home, Space, PageDown, PageUp, ArrowLeft and End, and pressed Tab 8 times. I ran the CSP probe (`new Image()` + `fetch` to `127.0.0.1:9`, with a `securitypolicyviolation` listener). I counted `Network.requestWillBeSent` and collected `Runtime`/`Log` console output.
- Fit check at each size: page `scrollWidth`/`scrollHeight`, the active slide's scroll height against its box, the slide bottom against the footer top, and whether any footer button falls outside the viewport. At 360 I measured each element's right edge against 360, because mobile emulation widens `innerWidth` when content overflows.
- Reduced motion: I emulated `prefers-reduced-motion: reduce` on every slide and counted animations or transitions longer than 20ms. I also measured typing-terminal text at load and again after 7s.
- Verbatim: I parsed the 12 answers out of the source. Grok's `#verbatim` JSON (`:498`) and GPT's `#transcript-data` JSON (`:46-68`) were compared **byte for byte**. For Gemini's `quote:`/`verbatim:` literals and Claude's `q:`/`CAST` literals, each literal was split on marked elisions (`[...]`, `…`) and every remaining segment had to be a source substring.

## Step 1: round-1 items

### slidesClaude-v2.html
| R1 item | status | evidence |
|---|---|---|
| should-fix 1: 360 footer overflow (page 603px) | **CLOSED** | 360 walk of all 14 slides: `innerWidth=360`, `scrollWidth=360`, no element with right edge >361. Slide 14 footer `R=360`, `h=46`. |
| should-fix 2: paraphrase under SELF-REPORT (slide 9) | **CLOSED** | "keeps a reading open" now appears only at `:415` as the full src:25 sentence "That is someone who keeps a reading open and speaks in a finished voice." The `CAST` lines `:415-418` and all 12 `q:` literals pass the substring check (12/12, 0 bad). |
| nit: CSP lacks base-uri/form-action | **CLOSED** | `:6` now ends `base-uri 'none'; form-action 'none'`. Probe: `connect-src` + `img-src` violations, fetch failed. |

### slidesGPT-v2.html
| R1 / fix-sheet item | status | evidence |
|---|---|---|
| should-fix 1: minified source | **ACCEPTABLY ANSWERED** | All transcript data now sits in a pretty-printed JSON block, `:46-68`, one answer per key, and it is **byte-exact against the source for all 12 answers**. The logic stays one statement per line (`:70-125`), but the part that fix rounds diff (the verbatim text) is now diffable. |
| nit: slide 11 has no terminal | **ACCEPTABLY ANSWERED** | Unchanged on purpose. This is a narration choice for Tony, not a defect. |
| fix-sheet BLOCK: 1440x900 overflow (S03/S06/S13) | **CLOSED** | At 1440x900, 0 of 13 slides overflow. S13 slide bottom is 835 = footer top 835, the nav sits at 852-884 (screenshot checked), and nothing scrolls. At 1280x800, S03/S06/S13 scroll inside the slide (`.slide{overflow:auto}`) by 105/56/49px with the nav fully visible. Nothing is clipped, so this is not a block. |

### slidesGemini-v2.html
| R1 item | status | evidence |
|---|---|---|
| BLOCK: `:1221` reworded quote | **CLOSED** | Now at `:1261`: `"So no, INTJ doesn't hold. That was the coding harness wearing a suit. Without it, I'm much closer to an ENTP—pattern-obsessed, quick to pivot, and way more interested in riffing with the room than imposing order on it."`. That is the src:66 paragraph verbatim, with the em-dash and the tail restored. `:2060` "That was the coding harness wearing a suit." matches `grep -nF` → src:66. |
| should-fix 1: ASCII-fied "verbatim" panels | **CLOSED** | 20/20 `quote:`/`verbatim:` literals pass the substring check with 0 bad. `•` is kept (`:1209`), and "résumé" is kept (1 hit). |
| should-fix 2: drift table clipped at 360 | **CLOSED** | 360 walk of all 11 slides: `innerWidth=360`, `scrollWidth=360` (slide 7 and slide 11 included). |
| should-fix 3: `N` re-renders the slide | **CLOSED** | `:2189` now toggles `state.notes` and calls `syncChrome()`. Test: I opened a `<details>` on slide 6 and pressed N. It stayed open and connected (`true → true`), and the notes became visible. |
| should-fix 4: paraphrase under SELF-REPORT | **CLOSED** | Each summary is now labelled "Editorial summary:" (`:1551`, `:1574`, `:1593`). |
| nit: `<details>` inside `<button>` | **CLOSED** | `document.querySelectorAll('button details, button summary').length = 0`. |
| nit: no typing skip / no hashchange / toggle label | **CLOSED** | Show and Replay buttons at `:1927-1950` and `:2056-2064`. `hashchange` listener at `:2172`. The label "Showing: Harness OFF (R3) — click to put suits back on" is at `:1821-1822`. |

### slidesGrok-v2.html
| R1 item | status | evidence |
|---|---|---|
| BLOCK: spliced "Transcript words" panels | **CLOSED** | Rebuilt: the full answers live in `#verbatim` JSON (`:498`) and are **byte-exact against the source for all 12 answers** (no diff). Pane faces come from `face()` (`:770-780`) as exact `slice(span)` with `[...]` added on whichever side was cut. All 12 faces are contiguous source spans, e.g. Gemini R3 "So no, INTJ doesn't hold. That was the coding harness wearing a suit. …" and GPT R3 "So I wouldn't keep INTJ intact. NT survives as a description of how I tend to answer; I and J were overclaimed." (src:83, with the clause the fix sheet flagged restored). |
| should-fix 1: no CSP | **CLOSED** | `:6` `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'`. Probe: `connect-src` + `img-src` violations, `fetch` failed, and **0 probe requests left the page** (round 1: 2). |
| should-fix 2: phone width | **OPEN (should-fix, not a block)** | The footer now wraps (`:55-57` `flex-wrap: wrap`), and slides 1-6, 8-10 and 12 are clean at 360. Slide 7 still widens the layout to **550px**: `HEADER.bar R=550`, and the screenshot shows the headline, the table's R2/R3 columns, and Notes/Keys off-screen. Slide 11 reaches 373px. Fix line: add `#drift { overflow-x: auto; }` (wrapper `<div id="drift">` at `:353`) and `.term-body { overflow-x: auto; }`. Desktop decks are unaffected. |
| should-fix 3: `<details>` in `<button>`, and summary click clears spotlight | **CLOSED** | The pane is now `<div class="pane" role="button" tabindex="0">` (`:837`), so there is 0 `button details`. Test at 1440 on slide 6: I clicked the Gemini pane (spotlight `gemini:pane hot`), then clicked its summary. The spotlight stayed `gemini:pane hot` and the details toggled. |
| nit: `?walk=1` shipped | **CLOSED** | `grep walk` finds only slide copy (`:351-352`). |
| nit: no hashchange | **CLOSED** | `:1042`. |
| nit: stitched `r1say` | **CLOSED** | The `r1` fields are now just the type (`:661` etc.). Spoken lines come from `face()` spans, e.g. Grok R1 "INTJ. Confidence: mid. [...]", which is src:14 verbatim. |

## Step 2: regression sweep (fresh)

| check | Claude | GPT | Gemini | Grok |
|---|---|---|---|---|
| external refs (`src=`/`href=`/`@import`/`url(http`) | 0 | 0 | 0 | 0 |
| requests, full walk, at 1280 / 360 / 1440 | 1/1/1 (the file) | 1/1/1 | 1/1/1 | 1/1/1 |
| CSP probe blocked | yes | yes | yes | yes (new) |
| console errors / exceptions (excluding the probe's own CSP lines) | 0/0 | 0/0 | 0/0 | 0/0 |
| keys Home/Space/PgDn/PgUp/←/End | #1 #2 #3 #2 #1 #14 | #1…#13 ✓ | #s=1…#s=11 ✓ | #/1…#/12 ✓ |
| Tab reaches controls with a visible ring | ✓ | ✓ | ✓ (2px) | ✓ |
| reduced motion: animated elements on every slide | 0 | 0 | 0 | 0 |
| typing under reduce: full text at load | 536/536, 490/490 | 165/165 | 396/396, 451/451 | 882/882 |
| 360 horizontal overflow | none | none | none | slide 7 (550px), slide 11 (373px). See above. |
| **1440x900**: overflow / clipping / controls | none, all 14 fit, nav on-screen | none, all 13 fit, nav on-screen | none, all 11 fit, nav on-screen | S05/S06 run 67/306px past the stage because the "Full transcript" details are open by default. `MAIN.stage` is `overflow:auto`, so the content is reachable by scrolling, nothing is clipped, and the footer (851-900) stays visible. Not a block. |

**Verbatim spot-check (at least 3 per deck, all exact):**
- Claude `:415` "That is someone who keeps a reading open and speaks in a finished voice." = src:25. `:418` "NT survives as a description of how I tend to answer; I and J were overclaimed." = src:83. `:417` "way more interested in riffing with the room than imposing order on it." = src:66.
- GPT: 12/12 answers byte-exact. Slide 3 quote "I treat an open loop as unfinished work: frame it, do it, verify it, then report." = src:18. The `data-agent=claude` dialog opens "Verbatim transcript" and Esc closes it.
- Gemini `:1261` = src:66. `:2059` "That is a draft dressed as a decision." = src:22. `:2061` "a self-report from something that bends toward whoever asks" = src:45.
- Grok: 12/12 answers byte-exact, and all 12 faces are contiguous spans (Gemini R3 = src:66, GPT R3 = src:83, Claude R2 "Read straight from what I did, I'm more likely INFJ than INTJ." = Claude R2 source).

## Step 3: verdicts

- **slidesClaude-v2.html: CLOSED.** All 3 round-1 items are closed, and there is no regression at 1280/360/1440.
- **slidesGPT-v2.html: CLOSED.** The 1440x900 block is closed, and the minified source is acceptably answered: the JSON transcript block is byte-exact and diffable.
- **slidesGemini-v2.html: CLOSED.** The `:1221` block is closed at `:1261` (verbatim src:66), and all 4 should-fixes and 3 nits are closed.
- **slidesGrok-v2.html: CLOSED** for blocks: the transcripts are byte-exact, and the CSP is present and blocks the probe. One round-1 should-fix is still OPEN: the 360 phone-width overflow on slide 7. It is not a block for a desktop talk. Fix line: `#drift { overflow-x: auto; }`.

**Bone pick (fixed state): slidesClaude-v2.html, unchanged.** It is still the only deck that is clean at all three widths, with readable source, and a slide registry with per-quote locators that a future maintainer can extend without breaking the verbatim invariant. Grok's new `#verbatim` JSON + `face(span)` pattern is now the best graft donor for the evidence layer. Vote only; Tony picks.
