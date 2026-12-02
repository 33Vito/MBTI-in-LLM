# ITEM17-XREV — Cross Peer-Review Report (Gemini / Antigravity Pane)

Reviewer: `antigravity` (Gemini pane) · Date: 2026-12-02 · Grounding: `research/mbti-facts.md` (checked 2026-12-02), `design/piece-design.md` (v1.5).
Verification method: independent `grep -nE 'src=|href=|url\(|@import|fetch\(|https?://'` + line-by-line dossier audit + headless Google Chrome CDP (`1280×720` 16:9 viewport, `file://`, keyboard nav + interactive click-through + console exception & overflow checks).

---

## 1. `review/slidesGrok.html` (40,949 B · 12 slides) — **VERDICT: PASS**

- **Honesty:** Clean 3-channel separation (`stamp-fact` rectangular / `stamp-joke` tilted yellow / `stamp-lab` teal). Zero fabricated answers, prompts, or Tony feelings (`prompt: null` → `"原问题未收录"`, `slidesGrok.html:667-670`; all 12 transcript & feeling slots → `"未收录"`). Tony's Grok Bot quote (`slidesGrok.html:830-831`) matches `design/piece-design.md:20` verbatim with locator.
- **Facts vs dossier:** All community labels, counts, counterexamples (AgentTune Grok 4.7 23/50 INTJ & Astra 45/100 ISTJ vs Sol 79/100 INTJ, Moné Note, Luther et al., Orca v1.4.265/v1.4.285, Spec Kit/Kiro/n8n/Dify, `[unverified]` causal tags) align with `research/mbti-facts.md:20-27, 53-76, 135-136`.
- **Self-containment:** `0` grep matches. Offline `file://` clean.
- **Presenter usability (CDP 1280×720):** Exercised `ArrowRight`/`ArrowLeft`/`Home`/`End` across all 12 slides, `1–4` pane focus (`grok` focused), `N` notes bar, `?` help modal. Zero JS exceptions, zero 16:9 overflow. Has `prefers-reduced-motion` (`:406`) and `<noscript>` (`:455`).
- **Should-fix:**
  1. Add `<meta http-equiv="Content-Security-Policy">` to enforce zero-network at runtime.
  2. Move `TRANSCRIPT` (`:462`) from a closure `var` to a `<script type="application/json">` block so external checkers/scripts can parse and validate it cleanly.
  3. On Round 2 (`:628-629`), show the English original first with CN translation secondary/collapsible instead of putting English below CN.
  4. Add a slide overview grid (`O`/`G`) for non-linear Q&A jumps.
- **Minors:** Opening 3 slides before the 4-pane stage feel slightly text-heavy for a live talk opener.
- **Graft list:**
  - *Steal:* Bottom `你 ›` composer bar separating `原问题未收录` from `结构（简报归纳，不是逐字稿）` (`:670-677`); `1–4` single-pane focus zoom with contextual `aside` evidence (`:641-643`); drift table explicitly excluding joke letters from diff math (`:787-823`).
  - *Drop:* Text-only panes without pixel sprites (harder to read across a room) and the 3-slide pre-stage preamble.

---

## 2. `review/slidesClaude.html` (45,911 B · 12 slides) — **VERDICT: PASS**

- **Honesty:** Strongest structural enforcement: `valid(x)` render-time honesty gate (`slidesClaude.html:349, 416`) refuses to display any transcript/quote missing a `locator` (renders `缺出处`). Zero fabricated answers or Tony quotes; all 3-round & feeling slots show `未收录`. Slide 10's self-report (`:329-334`) speaks strictly for `claude` with locator and marks the other 3 panes `未收录`.
- **Facts vs dossier:** Community counts/locators (`:264-290`, `:515-516`, `:541-544`) match `research/mbti-facts.md:20-23, 27, 62, 64, 68, 72-76` and `design/piece-design.md:20`.
- **Self-containment:** `0` grep matches. Offline `file://` clean.
- **Presenter usability (CDP 1280×720):** Exercised `1600×900` scaled stage (`:648`), `ArrowRight`/`ArrowLeft`/`Home`/`End` (35 progressive steps), `1–4` pane zoom (`zoomed=true`), `O` overview grid, `N` notes overlay, `T` timer. Zero JS exceptions, zero 16:9 overflow. Has `prefers-reduced-motion` (`:197`) and `<noscript>` (`:225`).
- **Should-fix:**
  1. Wrap `history.replaceState` (`:588`) in `try/catch` (strict `file://` contexts can throw `SecurityError`).
  2. Add `<meta http-equiv="Content-Security-Policy">` header.
  3. Add a separate English-original + collapsible CN translation slot in `answerBlock()` (`:413-418`) for Round 2.
  4. Tighten Slide 9 (`:515`) to state Luther et al.'s scope fence ("within an assigned co-writing task", `research/mbti-facts.md:64`).
- **Minors:** Grok pane says `"壳子：未登记"` (`:264`) while others name their harness (`Grok Bot` is named in `design/piece-design.md §2.2`); Round 2/3 caveat badge reuses `.st-joke` class with inline override (`:464`); 6-step builds on empty `未收录` round slides could use a "skip slide" key (`Shift+→`).
- **Graft list:**
  - *Steal:* `valid(x)` render-time locator gate (`:349, 416`); `1600×900` scaled stage + Orca-style left `WORKSPACES / PANES / HUMAN` sidebar with live LEDs (`:209-220, 648`); Slide 10 meta-slide ("这份 slides 本身就是四个工位同时写的", `:520-533`) + built-in `T` presenter timer.
  - *Drop:* Mandatory 6-step click-through on empty `未收录` round slides before transcripts exist.

---

## 3. `review/slidesGPT.html` (27,653 B · 9 slides) — **VERDICT: PASS**

- **Honesty:** Very disciplined. Zero fabricated answers, prompts, or Tony impressions (`轮次主题概述 · 原问题：未收录`, `slidesGPT.html:24, 27, 30`; Slide 6 & 8 slots `未收录`). Render gate (`:68`: `r && r.answer && r.source && r.date`) requires source + date and separates `translation` from `answer`. Tony's quote (`:39`) matches `design/piece-design.md:20` with locator and marks the delegation chain `[unverified]`.
- **Facts vs dossier:** Community baselines and `<dialog id="evidence">` notes (`:54, 61-67, 74`) align with `research/mbti-facts.md:20-23, 66-76`.
- **Self-containment:** `2` grep matches (`:67, 74`), both plain-text URLs escaped into `<pre>` inside the offline `<dialog>` — zero network calls, backed by the strictest CSP of the four (`default-src 'none'; ... connect-src 'none'; font-src 'none'; base-uri 'none'; form-action 'none'`, `:6`).
- **Presenter usability (CDP 1280×720):** Exercised `ArrowRight`/`ArrowLeft`/`Home`/`End` across all 9 slides, `N` notes, `B` blackout screen, `<dialog id="evidence">` modal. Zero exceptions on body key events. Has `prefers-reduced-motion` (`:13`), `<noscript>` (`:51`), touch swipe (`:77`), and `@media print` (`:14`).
- **Should-fix:**
  1. **16:9 overflow on Slide 5 (`05 / 09`):** `scrollHeight - clientHeight = 25px` at `1280×720` — tighten table margins (`:12` `.matrix` `margin: 4vh 0 2vh`) so it fits cleanly without scrolling.
  2. Restoring the 4 character `我们的玩梗` stickers on the panes: currently `我们的玩梗` appears only once in the whole deck (`:33`), weakening the comedic contrast between baseline and joke.
  3. Guard `e.target.closest(...)` (`:76`) with `e.target instanceof Element` and wrap `history.replaceState` (`:71`) in `try/catch`.
- **Minors:** `slidesGPT.html:74` prints `docs.n8n.io/build/understand-workflows/` (missing `.md` suffix in `research/mbti-facts.md:110`); minified 81-line formatting hurts hand-editing/diffing; no overview grid (`O`/`G`) or single-pane zoom.
- **Graft list:**
  - *Steal:* Strict CSP (`:6`) + `@media print` PDF export (`:14`); `B` blackout screen (`:50, 76`) + native `<dialog id="evidence">` modal (`:74`); Slide 6's 3-question Tony reflection scaffold (`:36`) and Slide 8's `分工 / 上下文 / 验收` dev-experience skeleton (`:42`).
  - *Drop:* Minified single-line CSS/JS formatting and the austere removal of character sprites/stickers.
