# ITEM17-BOTREV round 1: Coding seat

Reviewer: Coding Bot (claude pane, Opus 5.5). Date: 2026-12-02. Files reviewed: `review/slides{Claude,GPT,Gemini,Grok}-v2.html`. Ground truth: `sources/three-round-transcripts-2026-12-02.md` (cited below as `src:<line>`).

## How I tested (shared by all four decks)

- Headless Chrome (`--headless=new`) driven over raw CDP from a Node 22 script in my scratchpad. Each deck was loaded from `file://` at 1280x800 and at 360x740 with mobile emulation. I walked every slide with real `Input.dispatchKeyEvent` ArrowRight presses, then tested Home, Space, PageDown, PageUp, ArrowLeft and End, pressed Tab 8 times, and pressed Space with a button focused.
- Network: I counted `Network.requestWillBeSent` events across the full walk at both widths. CSP probe: `new Image().src` plus `fetch()` aimed at `http://127.0.0.1:9`, with a `securitypolicyviolation` listener.
- Reduced motion: emulated `prefers-reduced-motion: reduce`, then counted elements that still had an animation or transition longer than 20ms, and loaded each typing slide.
- Transcripts: I split all 12 source answers into 109 sentences and searched for each in the rendered `innerText` (GPT: also its drawer HTML). In reverse, I checked every quote/transcript string literal in each deck against the source (`full.mjs`, `para.mjs`), using a 4-gram near-match to catch paraphrases.
- Results for all four decks: **1 request at both widths (the deck file itself), 0 console messages, 0 exceptions, 0 animations/transitions under reduce.** Sizes from `wc -c`: Claude 57,520 · GPT 35,436 · Gemini 85,862 · Grok 57,469. There is no `src=`, `href=`, `@import` or `url(http…)` anywhere. The only `http://` string is Gemini's SVG namespace (`slidesGemini-v2.html:1398`). Every deck uses system font stacks only.

---

## slidesClaude-v2.html (14 slides, 745 lines)

**Blocks:** none found.

**Should-fix**
1. **Phone width breaks.** At 360 the page is 603px wide on every slide (713px on slide 14), and `innerWidth` reports 603. In the screenshot the headline is clipped and the 4th sprite (Gemini) is off-screen. `window.scrollTo(2000,0)` leaves `scrollX=0`, so that content can't be reached. The widest boxes are `HEADER.bar R=603` and `FOOTER.bar R=603`. Cause: `footer.bar` is a non-wrapping flex row (`:52-55`) holding 3 `white-space:nowrap` legend stamps plus 4 buttons (`:93`, `:247`). Fix: add `flex-wrap:wrap` to the bar, or hide the stamp legend below 640px.
2. **Paraphrase under a SELF-REPORT stamp** (slide 9, `:539-542` rendered by `:550`). "Off: keeps a reading open, speaks in a finished voice." is not in the source; src:25 reads "keeps a reading open and speaks in a finished voice". The same applies to "frame it, verify it, report" (src:25 is "'Frame it, verify it, then report'") and to GPT's "NT, and two honest blanks". Either quote the source exactly or stamp these lines OUR JOKE / editorial.

**Nit**
- The CSP (`:6`) is `default-src 'none'` plus inline script/style plus `img-src data:`. The probe was blocked: `connect-src` and `img-src` violations fired and `fetch` failed. It has no `base-uri`/`form-action`; GPT's CSP has both.

**Verified working:** All 14 slides walk. Home→1, Space→2, PgDn→3, PgUp→2, ←→1, End→14. A deep link to `#12` works, and so does the `hashchange` listener (`:734`). Tab order is hit-areas → Prev → Next → Notes → Keys, each with a 3px solid focus ring. On slide 5, clicking pane 2, pressing `1` and pressing `0` give focus `2`, then `0`, then cleared. Typing on slide 12: 1 of 8 lines done at load, all 8 after `S` or a click on the terminal, all 8 at once under reduce.
**Transcript fidelity: clean.** Every `q:` at `:287-304` is a verbatim substring, and every elision is marked `[...]`. Spot checks:
- `:288` Grok "I assigned a closed type without opening this repo, without reading sources/, and without a single tool call [...] That is a draft dressed as a decision." = src:22.
- `:293` Claude "My reasons didn't drive the answer. I matched your format exactly (four lines, one per letter, a confidence rating)…" = src:38.
- `:299` Gemini "So no, INTJ doesn't hold. That was the coding harness wearing a suit. Without it, I'm much closer to an ENTP…" = src:66.

---

## slidesGPT-v2.html (13 slides, 74 lines)

**Blocks:** none found.

**Should-fix**
1. **Source is minified.** Line 18 holds all the data (9,136 chars on one line) and lines 60-71 hold all the logic. That works at runtime, but it makes the fix rounds and any graft or diff error-prone. Unminify before round 2 if this deck is the bone or a graft donor.

**Nit**
- Slide 11 ("Three ways to organize…") has no terminal, so the typing treatment is only on slides 10 and 12. Check that this matches where Tony narrates.

**Verified working:** 13 slides walk. All keys pass, and Prev is `disabled` on slide 1, so Tab cycles Evidence → Overview → Next with a 4px ring. Space on a focused button triggers that button instead of advancing (`:70` guard). On slide 3, clicking the Claude transcript button opens a native `<dialog>` titled "Verbatim transcript". Arrow keys are inert while it is open, and Escape closes it. `E` opens "Full round 1 transcripts" and `O` opens the overview. Slide 12 typing: 133/165 chars at load, 165/165 after 5s, 165/165 at once under reduce. 360 width: 0 overflow on all 13 slides.
**CSP** (`:6`) is the strictest of the four: `default-src 'none'; connect-src 'none'; base-uri 'none'; form-action 'none'`, plus inline and `img-src data:`. The probe was blocked.
**Transcript fidelity: 109/109 source sentences render verbatim** (drawer HTML from `full(a,r)`, entities decoded). Locators point at the first line of each answer, e.g. Claude R1 → `src:29`, Grok R1 → `src:14`. Spot checks:
- Grok R2 "I sanded four matching sentences so each one proved its letter…" = src:21.
- Gemini R2 "…dressed it up like a résumé—smoothly hiding…" keeps the accent and the em-dash (src:57).
- GPT R3 "So I wouldn't keep INTJ intact. NT survives…" = src:83.

---

## slidesGemini-v2.html (11 slides, 2,110 lines)

**Blocks**
1. **A rendered self-report quote was reworded** (slide 6, `:1221`). It renders as a `<blockquote>` (`:1533`) under "SELF-REPORT · R3 (NO CODE)": `"INTJ was the coding harness wearing a suit. Without it, I'm much closer to an ENTP - pattern-obsessed, quick to pivot, and way more interested in riffing with the room."`
   - The source (src:66) says "**That** was the coding harness wearing a suit."
   - The quote drops "than imposing order on it." without an ellipsis.
   - It replaces "—" with " - ".
   - This violates Tony's spec ("transcript verbatim").

**Should-fix**
1. **"Read verbatim transcript" panels are not verbatim.** They were ASCII-fied: `•`→`-` and `—`→` - ` (`:1172`, `:1208`, `:1280`), and "résumé"→"resume" (`:1215`). Claude's R1 (`:1244`) skips "I'm surest about T and J…", and `:1251` silently drops "(four lines, one per letter, a confidence rating)" from src:38. The source says "typos kept" (src:3), so copy the strings byte for byte, or relabel the panel "excerpt".
2. **The drift table is clipped at 360** (slide 7). `TABLE.drift` measures `sw=506` inside a `cw=320` wrapper with `overflow-x:visible`, so the whole `MAIN.stage` scrolls sideways (`sw=526`) and the R2/R3 columns are cut off in the screenshot. Wrap the table in `overflow-x:auto` or stack it as cards. The slide 11 `TABLE.ledger` overflows by 1px (`R=361`).
3. **Pressing `N` re-renders the slide** (`:2084` → `render()` → `replaceChildren`). On slide 4 I opened a verbatim `<details>` (open=1), pressed N, and it was closed again (open=0). The same call restarts the typing animation.
4. **Paraphrase under the SELF-REPORT header** (slide 6): "J and I evaporate without a compiler or quiet repo; N survives completely, T softens toward F." (`:1220` summary, rendered at `:1534`). Stamp it as editorial.

**Nit**
- A `<details>` is nested inside a `<button class="pane">` (`:1440-1450`). That is invalid HTML; it is guarded in JS (clicking the summary left pane focus unchanged).
- There is no typing skip (`S` or a click), and no `hashchange` listener, so `#s=N` only works on load.
- After the toggle is pressed, its label ("Showing: Harness OFF (R3)") no longer says how to switch back.

**Verified working:** 11 slides walk and all keys pass. Clicking a pane and pressing keys `1`-`4` set focus. Clicking the drift toggle flips the label from ON to OFF. Typing on slides 9 and 11: 1 of 4 lines at load, 4 of 4 after 6s, 4 of 4 at once under reduce. The CSP (`:6`) adds `font-src 'none'`, and the probe was blocked.

---

## slidesGrok-v2.html (12 slides, 1,059 lines)

**Blocks**
1. **The "Transcript words" panels present spliced or edited text as the transcript, under a locator** (rendered by `:846` from the `r*full` fields).
   - `:707` "A lighter version of T survives, though without hard checkers it drifts pretty close to F." Gemini never said this sentence; src:65 has the clauses "in how I like to organize an argument cleanly" and "to keep me honest," between those words.
   - `:704` "In Round 1 I silently lifted…" drops "just now," (src:61), and "résumé" becomes "resume".
   - `:684` silently drops "Confidence: mid. I'm surest about T and J." (src:33-34).
   - `:686` drops the parenthetical from src:38.
   - `:689` changes "So the F holds" to "The F holds" (src:41) and "because a self-report…" to "A self-report…" (src:45).
   - Use verbatim spans with `[…]` for every cut.

**Should-fix**
1. **No CSP at all** (`:1-8` has no meta CSP). The probe proved it: with no `securitypolicyviolation`, both `http://127.0.0.1:9/probe` and `/probe.png` reached `Network.requestWillBeSent`, compared with blocked violations on the other three decks. The deck itself makes 0 requests, so this is defense-in-depth, but it is the only deck without it. Copy GPT's CSP line.
2. **Phone width.** The page is 394px wide on slides 1-6 and 8-12, and 514px on slide 7 (where `P.kicker`, `H2` and `DIV` all reach `R=500`). The screenshot shows body text clipped at the right edge. The cause is the same as Claude's: the non-wrapping `footer.bar` (`:54-57`, `:462-469`).
3. **A `<details>` is nested inside `<button class="pane">`** (`:840-847`), which is invalid HTML. Clicking "Transcript words" on the Gemini pane opened it but also cleared the pane spotlight (hot went from `[gemini]` to `[]`), because the stage click handler (`:977`) doesn't skip `summary`.

**Nit**
- Debug walker `?walk=1` is shipped (`:1037-1054`).
- There is no `hashchange` listener, so `#/N` only works on load.
- The stamped `r1say` "INTJ. Confidence: mid." is verbatim only for Grok (src:14). For Claude, Gemini and GPT (`:683`, `:701`, `:719`) it is stitched together from the type line and the confidence line, and Gemini's source has no period (src:54).

**Verified working:** 12 slides walk. All keys pass, plus `O` (overview) and a click on the grid (→ 03/12). Tab reaches each `.pane` button and its `summary`. On slide 10 the hybrids switcher moves `.on` from button 1 to button 2. Dictation (slide 11) shows 9 of 24 lines at load, 24 of 24 after 2.5s, and 24 of 24 at once under reduce.

---

## Cross-deck: bone and grafts

**Bone: slidesClaude-v2.html.** It is the only deck that is verbatim-clean (all elisions marked `[...]`), fully readable source, and passes every interaction I exercised: hashchange, typing skip, pane focus and help. Its only real defect is one CSS rule (footer wrap at 360). Its slide-registry pattern (`add({id,title,notes,panes,typing,html})`, `:285-304` data with per-quote line locators) is the easiest base for three fix rounds. GPT is equally clean on fidelity and on 360, but its minified 74-line source is a poor base to extend. Grok is Tony's layout reference, but it has a transcript block and no CSP.

**Grafts (code-level):**
1. **From GPT:** the native `<dialog>` "full verbatim transcript" drawer (`full(a,r)`, all 12 answers, 109/109 verbatim) as the evidence layer behind every excerpt. Also its CSP line (`connect-src`/`base-uri`/`form-action 'none'`).
2. **From Grok:** the `O` overview grid with jump buttons, and the slide-10 hybrid switcher. Both worked on the first click. Do not graft its `r*full` strings.
3. **From Gemini:** the drift-table harness ON/OFF toggle (slide 7), only after the `:1221` quote is restored and the table gets an `overflow-x:auto` wrapper. Also `font-src 'none'`.
4. **All:** put `flex-wrap:wrap` on the footer bar, and add a `hashchange` listener in every deck that lacks one.
