# ITEM17-V3 Bug Hunt — Round 1 of 3 (`review/v3-bugs.md`)

- **Reviewer:** Gemini pane (Antigravity CLI, `term_44d9114f`) — Bug Hunter
- **Date:** 2026-12-02
- **Spec:** `review/v3-instructions-2026-12-02.md`
- **Ground truth:** `sources/three-round-transcripts-2026-12-02.md` (`TR`), `research/mbti-facts.md` (`MF`), `design/piece-design.md` (`PD`)
- **Test harness:** Headless Google Chrome (`--headless=new`) driven over raw CDP from Node v22.23.1 via `file://`, plus Python 3.12 byte-level verbatim & locator audit.

---

## 1. Frozen Hash & Size Check (Zero Drift)

| File | Expected | Measured | Status |
| --- | --- | --- | --- |
| `review/slidesGPT-v3.html` | `0f4870d44988b7df...`, `46070` B | `0f4870d44988b7df967e60a8c07a1f058424bb4dffb3a79a86216e331d919bde`, `46070` B | **MATCH (0 drift)** |
| `review/slidesClaude-v3.html` | `707f4fb05b621565...`, `76666` B | `707f4fb05b621565793533d1573344e9ed00145c830cf789453678897add2a60`, `76666` B | **MATCH (0 drift)** |

---

## 2. Shared Pass Matrix (Both Decks)

| Check | `slidesGPT-v3.html` (13 slides) | `slidesClaude-v3.html` (12 slides) |
| --- | --- | --- |
| **Measured `1440×900` (notes closed)** | **PASS** — `innerWidth=1440, innerHeight=900`; 0/13 vertical or horizontal overflow; `footer.bottom = 900` on all 13 slides (`activeSH/CH = 793/793`) | **PASS** — `innerWidth=1440, innerHeight=900`; 0/12 vertical or horizontal overflow; `footer.bottom = 900` on all 12 slides (`activeSH/CH = 815/815`) |
| **Measured `360×740` (mobile)** | **PASS (0 horiz. overflow)** — `innerWidth=360, innerHeight=740`; `docSW=360/360`, `ftrRight=360` on all 13 slides (see Notes bug below) | **PASS (0 horiz. overflow)** — `innerWidth=360, innerHeight=740`; `docSW=360/360`, `ftrRight=360` on all 12 slides |
| **12/12 full-answer JSON vs `TR`** | **PASS (12/12 byte-exact)** | **PASS (12/12 byte-exact)** |
| **All on-card quotes & Slide 7 golden lines vs `TR`** | **PASS (16/16 exact substrings on cited lines)** | **PASS (16/16 exact substrings / `[...]`-marked excerpts on cited lines)** |
| **`TR:78` vs `TR:79` locator audit** | **PASS** — S7 `GOLD[3]` (`:190,:192,:213`) quotes `"That shows instruction-following; I polished it into evidence for J."` -> **`TR:79`** (exact); S4 `A[3].r2` (`:153,:157`) quotes `"I turned response habits into personal preferences."` -> **`TR:77`** (exact) | **PASS** — S4 `T.gpt.r2` (`:434`) spans both lines with `\n` preserved -> **`TR:78-79`** (exact); S7 `GOLD.gpt` (`:444`) quotes `"I is my weakest claim. I supplied no evidence for introversion."` -> **`TR:78`** (exact); S6 motif (`:614`) cites **`TR:79`** (exact) |
| **CJK count / External refs** | **PASS** — `CJK=0`, `EXT_REFS=0` | **PASS** — `CJK=0`, `EXT_REFS=0` |
| **Network / Console / Exceptions** | **PASS** — 1 request (`file://` self), 0 console errors, 0 exceptions | **PASS** — 1 request (`file://` self), 0 console errors, 0 exceptions |
| **Live CSP probe (`fetch` + `Image`)** | **PASS** — `default-src 'none'` blocked both (`connect-src`, `img-src` violations fired) | **PASS** — `default-src 'none'` blocked both (`connect-src`, `img-src` violations fired) |
| **Reduced motion (`prefers-reduced-motion: reduce`)** | **PASS** — 0 running animations; S10 typing completes immediately (`174/174` chars) | **PASS** — 0 running animations; S5 flips land immediately (`["INTP","INFP","ENTP","?NT?"]`); S10 typing completes immediately (`438/438` chars) |
| **HTML validity (nested interactive / dup IDs)** | **PASS** — `0` nested interactive, `0` duplicate IDs | **PASS** — `0` nested interactive, `0` duplicate IDs |

---

## 3. Bugs in `review/slidesGPT-v3.html`

**Verdict: `should-fix` (0 hard BLOCKS on overflow/verbatim/CSP; 2 real keyboard/navigation bugs + 2 functional/polish bugs)**

### Should-Fix
1. **Modifier keys leak into deck shortcuts (`slidesGPT-v3.html:235`).**
   - **Evidence:** The `keydown` listener has no `if (e.metaKey || e.ctrlKey || e.altKey) return;` guard.
   - **Reproduced via CDP (`1440×900`):** Sending `Alt+ArrowRight` advanced Slide `01 / 13` → `02 / 13` (calling `e.preventDefault()`, hijacking browser history navigation) and `Meta+N` toggled `#notes.open` (`modifierLeak.leaked = true`). Same leak hits `Cmd/Ctrl+R` (triggers terminal replay), `Cmd/Ctrl+S` (terminal skip), `Cmd/Ctrl+O` (overview), and `Cmd/Ctrl+E` (evidence).
   - **Fix:** Add `if (e.metaKey || e.ctrlKey || e.altKey) return;` at the top of the `keydown` handler (`:235`).

2. **Missing `hashchange` listener breaks in-page hash navigation (`slidesGPT-v3.html:237`).**
   - **Evidence:** `location.hash` is read once at boot (`:237`), with no `window.addEventListener('hashchange', ...)`.
   - **Reproduced via CDP:** Setting `location.hash = '#5'` (or navigating to `#10` while already loaded) left the deck stuck on `01 / 13` (`hashChange.worked = false`).
   - **Fix:** Add a `hashchange` listener calling `show((Number(location.hash.slice(1))||1)-1)`.

3. **Top-level `function open(title, html)` overwrites `window.open` (`slidesGPT-v3.html:230`).**
   - **Evidence:** Because the `<script>` block is not wrapped in an IIFE, declaring `function open(...)` at global scope replaces `window.open` (`String(window.open).includes('[native code]') === false` in CDP).
   - **Fix:** Wrap the script in an IIFE or rename `open` to `openDrawer`.

4. **Speaker notes inaccessible on mobile (`360×740`) and hidden off-screen when toggled (`slidesGPT-v3.html:9, 36, 118`).**
   - **Evidence:** `<footer>` (`:118`) has no `Notes` button, and `@media(max-width:850px)` sets `header span:last-child { display: none }`, hiding the `N: notes` hint. Even when opened via `N` at `360×740`, CDP measured `#notes` at `top=1543..bottom=1653` below the slide while `footer` is `position: fixed; bottom: 0` (`top=636..bottom=740`), so notes are invisible without scrolling to the very bottom.
   - **Fix:** Add a `Notes / N` button to `<footer>` (matching `Evidence / E` and `Overview / O`) and position `#notes.open` above the fixed footer on `<=850px`.

### Minor / Nits
5. **Minor overflow at `1440×900` ONLY when speaker notes (`N`) are open:** Slide 3 overflows internally by `11px` (`activeSH - activeCH = 11`, scrollable; footer remains at `900`). All 13 slides have `0px` overflow with notes closed. *(Info only: at `1280×720`, 12/13 slides scroll internally, max `167px` on S3.)*
6. **Locator boundary nit (`slidesGPT-v3.html:177`):** S2 evidence drawer cites `research/mbti-facts.md:17-30, section 2.` Lines `17` and `30` are blank lines; the §2 scope note starts on `MF:16` (`16-27` or `14-37` is tighter).
7. **Unused `.cursor` CSS (`slidesGPT-v3.html:9, 228`):** `.cursor` and `@keyframes blink` are defined in CSS, but `typeTerminal()` writes plain `textContent` and never renders a cursor element.

---

## 4. Bugs in `review/slidesClaude-v3.html`

**Verdict: `BLOCKS` (1 channel-stamp regression from Critic r1 rules) + 2 minor interaction/locator nits**

### BLOCK (Honesty / Channel Stamp)
1. **Tony's personal Grok Bot quote is stamped `SOURCED` (`slidesClaude-v3.html:648`).**
   - **Evidence:** Slide 9 renders `factStamp()` (`SOURCED`) directly above Tony's translated personal quote (`design/piece-design.md:19-20`).
   - **Why it blocks:** Per `review/v3-instructions-2026-12-02.md:12` ("three-channel honesty unchanged") and Critic Bot's Round 1 rule (`review/botrev-critic.md:29`), `SOURCED` is reserved for `research/mbti-facts.md` community/study facts; Tony's personal quote confirmed in `design/piece-design.md:19-20` is a first-person practitioner/Tony quote, not a `SOURCED` research finding. (Compare `slidesGPT-v3.html:196`, which avoids `SOURCED` here.)
   - **Fix:** Replace `factStamp()` at `:648` with a non-`SOURCED` stamp (e.g., `selfStamp()` or a dedicated `Tony · confirmed` pill), keeping `SOURCED` on the Luther et al. card (`:652`). *(Related nit: Slide 10 `:672-674` also puts `SOURCED` on internal build brief lines `review/v3-instructions-2026-12-02.md:5-21`; consider stamping those `Brief` / `Process` instead.)*

### Should-Fix / Minor
2. **Pressing `Space` while a `.lane` column has keyboard focus advances the slide (`slidesClaude-v3.html:513, 835, 871`).**
   - **Evidence:** `.lane[data-lane]` has `tabindex="0"` and listens for `Enter` (`:835`), while the global `keydown` guard (`:871`) only skips `SUMMARY` and `BUTTON`.
   - **Reproduced via CDP:** Focusing `.lane[data-lane="0"]` on Slide 3 and pressing `Space` jumped straight to Slide `4 / 12` (`afterSpaceOnLane: "4 / 12"`).
   - **Fix:** Either handle `Space` on focused `.lane` to toggle spotlight (and exempt `.lane` at `:871`) or note it cleanly.

3. **`#help` modal does not close on backdrop click and lacks `aria-modal="true"` (`slidesClaude-v3.html:320, 862-863`).**
   - **Reproduced via CDP:** Clicking the `#help` backdrop outside `.card` left `#help.on` open (`helpAfterBackdrop: true`). Only `Close`, `Esc`, or `?` closes it.
   - **Fix:** Add `aria-modal="true"` on `#help` and close when `e.target.id === "help"`.

4. **Locator precision nit on Slide 1 (`slidesClaude-v3.html:552`).**
   - **Evidence:** Slide 1 bottom cites `"4/4 INTJ, mid: sources/three-round-transcripts-2026-12-02.md:14, 29, 49, 70"`. While `TR:14` contains both `INTJ` and `Confidence: mid`, Claude/Gemini/GPT's `Confidence: mid` lines are on `TR:34`, `TR:54`, and `TR:75` (not `29, 49, 70`).
   - **Fix:** Cite the full R1 ranges `14-18, 29-34, 49-54, 70-75` (or `14, 29/34, 49/54, 70/75`).

5. **Minor overflow at `1440×900` ONLY when speaker notes (`N`) are open:** Slide 7 overflows internally by `32px` (`activeSH - activeCH = 32`, scrollable inside `#stage`; footer sits at `839`, notes bar `839..900`). All 12 slides have `0px` overflow with notes closed, and all 4 Slide 12 hybrid tabs produce `0px` overflow. *(Info only: at `1280×720`, 6/12 slides scroll internally, max `152px` on S7.)*

---

## 5. Bottom-Line Bug Summary

- **Both decks** passed the hardest v2 failure modes cleanly: **0 overflow at measured `1440×900`** (notes closed), **0 horizontal overflow at measured `360×740`**, **12/12 byte-exact full-answer JSON**, **16/16 exact quote/golden-line locators (including both `TR:78` and `TR:79`)**, **0 CJK**, **0 external refs**, **0 console errors**, and **working `default-src 'none'` CSP + reduced-motion support**.
- **`slidesGPT-v3.html`** needs quick technical fixes for **modifier-key leakage (`:235`)**, **missing `hashchange` (`:237`)**, **global `window.open` clobber (`:230`)**, and **mobile notes access (`:118`)**.
- **`slidesClaude-v3.html`** is technically the cleaner runtime (clean IIFE, `hashchange`, modifier guard, verified split-flaps even when re-triggered mid-flip via `R`), but needs the **Slide 9 `SOURCED` stamp on Tony's quote (`:648`)** fixed plus the minor `#help` backdrop / `.lane` Space / S1 locator nits.

---

## R2 — Final Re-Check (Round 2, 2026-12-02)

### 1. R2 Frozen Hash & Size Check (Zero Drift)

| File | Expected | Measured | Status |
| --- | --- | --- | --- |
| `review/slidesClaude-v3.html` | `4ad8a5d7aaf4179b...`, `77,898` B | `4ad8a5d7aaf4179b5d06bde5b2dace4fbbd223f2ed9a96740d532db93b858963`, `77,898` B | **MATCH (0 drift)** |
| `review/slidesGPT-v3.html` | `9d99478c72f33110...`, `50,177` B | `9d99478c72f33110db8fe4b63ee399bb71a5d107f06fafafb4b181c9621a0771`, `50,177` B | **MATCH (0 drift)** |

### 2. R2 Sweep Summary (Measured `1440×900` & `360×740`, Notes Closed + Notes Open)

| Check | `slidesClaude-v3.html` (12 slides) | `slidesGPT-v3.html` (13 slides) |
| --- | --- | --- |
| **`1440×900` notes closed** | **PASS** — `0/12` overflow (`closedOvs: []`) | **PASS** — `0/13` overflow (`closedOvs: []`) |
| **`1440×900` notes OPEN (`N`)** | **PASS** — `0/12` overflow (`openOvs: []`; R1 S7 `32px` overflow closed) | **PASS** — `0/13` overflow (`openOvs: []`; R1 S3 `11px` overflow closed) |
| **`360×740` notes closed & OPEN** | **PASS** — `0/12` horiz. overflow (`closedOvs: []`, `openOvs: []`) | **PASS** — `0/13` horiz. overflow (`closedOvs: []`, `openOvs: []`); `#notes.open` fixed at `top=524..bottom=628` directly above footer (`636..740`) |
| **12/12 JSON + all updated R2 quotes/prompts/alibi** | **PASS** — `12/12` byte-exact JSON; updated Claude R2 (`TR:38`), GPT R2 (`TR:78-79`), and GPT GOLD (`TR:79`) exact | **PASS** — `12/12` byte-exact JSON; new prompt excerpts (`TR:6-8`), updated GPT R2/R3 (`TR:79,83`), Grok GOLD (`TR:22`), and 5/5 `#shared-alibi` quotes (`TR:8,25,40,63,82`) exact |
| **CJK / External refs / Console / CSP** | **PASS** — `CJK=0`, `EXT=0`, `1` req (`file://`), `0` console errs, `0` exceptions, CSP blocked `fetch` + `Image` | **PASS** — `CJK=0`, `EXT=0`, `1` req (`file://`), `0` console errs, `0` exceptions, CSP blocked `fetch` + `Image` |
| **Keyboard / Shortcut regressions** | **PASS** — `hashchange` (`1→5`), `modifierLeak=false`, `Space` on `.lane` spotlights (`focus="0"`, stays `3/12`), `#help` `aria-modal="true"` & closes on backdrop, S5 reduced-motion `["INTP","INFP","ENTP","?NT?"]` (`0` anims), S12 4/4 hybrid tabs `ovY=0` | **PASS** — `hashchange` (`01→05`), `modifierLeak=false` (`Alt+ArrowRight`/`Meta+N`/`Ctrl+E`/`Meta+O` ignored), `windowOpenNative=true`, `#shared-alibi` modal opens with 5 quotes, typing `S`/`R` (`14→174→11`), S12 4/4 hybrid tabs `ovY=0` |

### 3. R1 Item Closure Ledger

#### `review/slidesClaude-v3.html` — **PASS (0 BLOCKS, 0 should-fix)**
1. **R1 BLOCK — Tony quote stamped `SOURCED` (`:656`, `:746`):** **CLOSED.** `factStamp()` removed from Slide 9 Tony quote; rendered DOM shows `Self-report` + `Tony quote · confirmed` (`design/piece-design.md:19-20`), while Luther et al. (`:660`) retains `SOURCED`. Slide 12 ledger adds dedicated `Tony quote` row (`:746`), and Slide 10 process cards (`:680-682`) were also restamped `Process brief`.
2. **R1 #2 — `Space` on focused `.lane` advances slide (`:844`, `:881`):** **CLOSED.** Verified in CDP: `Space` on focused `.lane[data-lane="0"]` on S3 toggles spotlight (`focus="0"`) without advancing (`3 / 12`).
3. **R1 #3 — `#help` backdrop click & `aria-modal` (`:327`, `:873`):** **CLOSED.** Verified in CDP: `aria-modal="true"` present and backdrop click closes `#help`.
4. **R1 #4 — S1 `mid` confidence locator precision (`:560`):** **CLOSED.** Updated to full R1 ranges `TR:14-18, 29-34, 49-54, 70-75`.
5. **R1 #5 — Notes-open `32px` S7 overflow at `1440×900`:** **CLOSED.** `0/12` overflow with notes open.

#### `review/slidesGPT-v3.html` — **PASS (0 BLOCKS, 0 should-fix)**
1. **R1 #1 — Modifier-key shortcut leak (`:280`):** **CLOSED.** Verified in CDP: `Alt+ArrowRight`, `Meta+N`, `Ctrl+E`, `Meta+O` produce `modifierLeak.leaked = false`.
2. **R1 #2 — Missing `hashchange` listener (`:283`):** **CLOSED.** Verified in CDP: `location.hash = '#5'` jumps `01 / 13` → `05 / 13`.
3. **R1 #3 — Global `window.open` overwrite (`:271`):** **CLOSED.** Renamed to `openDrawer`; verified `windowOpenNative = true`.
4. **R1 #4 — Mobile speaker notes button & off-screen `#notes` (`:131`, `:149`, `:274-277`):** **CLOSED.** Footer now includes `#notes-toggle`; at `360×740`, `#notes.open` pins cleanly above the fixed footer (`top=524..bottom=628`, `onScreenAboveFooter = true`).
5. **R1 #5 — Notes-open `11px` S3 overflow at `1440×900`:** **CLOSED.** `0/13` overflow with notes open.
6. **R1 #6 — S2 `MF:17-30` blank boundary lines (`:208`):** **CLOSED.** Tightened to `research/mbti-facts.md:16-27`.
7. **R1 #7 — Unused `.cursor` CSS (`:9`, `:269`):** Cosmetic nit left unchanged; non-blocking.

### 4. Final Bug-Hunter Verdict
Both **`review/slidesClaude-v3.html`** and **`review/slidesGPT-v3.html`** are **bug-free and verified `PASS`** for final selection (0 blocks, 0 open regressions, 0 overflow at measured `1440×900` closed/open and `360×740`, 100% verbatim fidelity, strict CSP).

---

## R3 — Final Merged Deck Check (`review/slidesMerge-v3.html`, Round 3 of 3, 2026-12-02)

### 1. Frozen Hash & Size Check — **Verdict: `CLOSED`**

| File | Expected | Measured | Status |
| --- | --- | --- | --- |
| `review/slidesMerge-v3.html` | `7ab133fdd473fe38...`, `103,143` B | `7ab133fdd473fe383b041622adda80b999b5416471b4a3a70725024a5f620a8c`, `103,143` B | **MATCH (0 drift)** |

### 2. Alibi Drawer `TR:8` Stamp — **Verdict: `CLOSED`**
- Checked both static source (`slidesMerge-v3.html:302`, `#alibi-body`) and live rendered `<dialog>` DOM after clicking `#shared-alibi` on Slide 7.
- `"Where it starts: our round 3 prompt"` (`TR:8`) renders `<span class="tag">PROMPT EXCERPT · NOT AN AGENT</span>`, with **zero** `SELF-REPORT` stamp before `"Then the four answers"` (`tr8Tag = true`).
- The four agent echoes below (`TR:25, 40, 63, 82`) each carry `SELF-REPORT` (`selfReportCountInAnswers = 4`).

### 3. Verbatim Fidelity (`27/27` Quotes + `15/15` Drawers) & Channel Stamps — **Verdict: `CLOSED`**
- **`data-tr` quotes:** **`27 / 27`** exact verbatim substrings verified against their exact cited line in `sources/three-round-transcripts-2026-12-02.md`.
- **`data-full` drawers:** **`15 / 15`** (3 full prompts `TR:6, 7, 8` + 12 full agent answers) verified byte-for-byte identical to `TR`.
- **Supporting locators & channel hygiene:** Slide 8 tally locators (`TR:25,44,65,81`, `25,41,65-66,81`, `25,43,64,82`, `25,42,63,66,82-83`, `90`, `91`) and Slide 9 Claude reflection locator (`review/slidesClaude-v2.html:670`) verified exact; Slide 10 Tony quote carries `SELF-REPORT` + `TONY QUOTE · CONFIRMED` (no `SOURCED` swap); Slide 11 process cards carry `PROCESS BRIEF` tags; `CJK = 0`, `EXT_REFS = 0`.

### 4. Viewport Sweeps (`1440×900` & `360×740`, Both Notes States) — **Verdict: `CLOSED`**
- **Measured `1440×900` (`innerWidth=1440, innerHeight=900`, 14 slides):**
  - Notes closed: **`0 / 14`** vertical/horizontal overflow (`closedOvs: []`), `footer.bottom = 900`.
  - Notes OPEN (`N`): **`0 / 14`** vertical/horizontal overflow (`openOvs: []`), `#notes` at `798..835` cleanly above footer (`835..900`).
- **Measured `360×740` (`innerWidth=360, innerHeight=740`, 14 slides):**
  - Notes closed: **`0 / 14`** horizontal overflow (`closedOvs: []`).
  - Notes OPEN (`#notes-toggle`): **`0 / 14`** horizontal overflow (`openOvs: []`); `#notes.open` pins `position: fixed` at `top=484..bottom=628` directly above the fixed footer (`636..740`, `onScreenAboveFooter = true`).
- *(Bonus check at measured `1280×720`: **`0 / 14`** overflow both notes closed and notes open.)*

### 5. Keyboard, Shortcuts & Interactive Controls — **Verdict: `CLOSED`**
- **Navigation & hash:** `Home` (`01/14`), `End` (`14/14`), `ArrowLeft` (`13/14`), `PageUp` (`12/14`), `PageDown` (`13/14`), `Space` (`02/14`), and live `hashchange` (`01/14` → `05/14`) all pass.
- **Guards & modal ergonomics:** Modifier keys (`Alt+ArrowRight`, `Meta+N`, `Ctrl+E`, `Meta+O`) ignored (`modifierLeak.leaked = false`); `Space` on focused `#evidence` button opens the drawer without advancing (`01/14`); `N` opens notes and `Escape` closes them; `O` overview renders 14 jump buttons and jumps cleanly to `07/14`; `E` on S3 renders all 5 receipts (prompt + 4 answers); `window.open` stays native (`true`); HTML validity clean (`0` nested interactive, `0` duplicate IDs).
- **Animations & controls:** S5 split-flaps land on `["INTP","INFP","ENTP","?NT?"]` on load and after double-`R` mid-flip; S6 flaps land immediately under `prefers-reduced-motion: reduce` (`0` running anims); S11/S12 typing supports `S` skip (`18→390`), `R` replay (`→16`), and immediate completion under reduced motion (`436/436`, `0` anims); S13 4/4 hybrid tabs highlight 2 layers each with `ovY = 0`.

### 6. CSP Probe, Offline Network & Console Errors — **Verdict: `CLOSED`**
- CSP `<meta>` (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'`) actively blocked both `fetch('http://127.0.0.1:9/p')` (`connect-src`) and `new Image().src` (`img-src`) with `securitypolicyviolation` events firing.
- Full walks across all viewports logged **`1`** network request (`file://` self), **`0`** console errors, and **`0`** runtime exceptions.

### Overall R3 Verdict: **ALL SECTIONS `CLOSED` — `review/slidesMerge-v3.html` PASSES (0 BLOCKS)**
