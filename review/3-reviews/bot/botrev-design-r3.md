# ITEM17-r3(D) — Final Design Re-Verification (`Design Bot`, Round 3/3)

- **Date:** 2026-12-02 · **Seat:** Design (bright-palette execution, humor/casual calibration, real-logo pixel art, layout-skeleton fidelity, Claude s11 × Gemini s8 merge, GPT typing reserved for Tony's later narration).
- **Hash & Byte Pre-Check (exact match before opening):**
  - `slidesGrok-v2.html`: `b170b14ae574b681…` (61,593 B) — MATCH
  - `slidesClaude-v2.html`: `b8802b0a14579cb7…` (76,445 B) — MATCH
  - `slidesGemini-v2.html`: `70ec4ef0601cf404…` (93,252 B) — MATCH
  - `slidesGPT-v2.html`: `6fc1bcd6d6bd9fa6…` (37,046 B) — MATCH
- **Verification Method (fresh eyes):** Re-ran headless Google Chrome (`1440×900`, 0 console/JS errors across all 4 decks), walked every slide via `ArrowRight`, checked vertical/horizontal overflow and footer visibility on every slide, clicked interactive drawers/toggles/hybrid tabs/Skip+Replay buttons, visually inspected fresh PNG screenshots, and verified all 16/16 verbatim transcript probes across all 4 files.

---

## Per-Deck Round 3 Verdicts

### 1. `slidesGrok-v2.html` — **`CLOSED`**
- **R1 BLOCKS (`GPT R3` truncated/altered) — CLOSED:** Full verbatim GPT R3 (`"So I wouldn't keep INTJ intact. NT survives as a description of how I tend to answer; I and J were overclaimed."`) is now intact at `slidesGrok-v2.html:594` (16/16 probes verbatim) and visible on S06 inside `<details open>` (`L844`; `.pane-b` scrolls cleanly via `overflow: auto` at `L187`).
- **R1 should-fix — CLOSED:** All four sprites redrawn as recognizable real vendor logos at `132×168` / `104×132` (Grok slashed orb, Claude sunburst, Gemini 4-point sparkle, GPT green knot); S01 filled cleanly with `OUR JOKE` lines; S11 typing console now includes working `Skip` (`L975`) and `Replay` (`L979`) controls.
- **Regression sweep:** 12/12 slides render with 0 errors and 0 viewport overflow at `1440×900`; S04–S06 drawers, S10 hybrid tabs, and S11 Skip/Replay all verified interactive.

### 2. `slidesClaude-v2.html` — **`CLOSED`**
- **R1 BLOCKS:** None in R1; still 0 in R3.
- **R1 should-fix — ALL CLOSED:**
  - Full verbatim transcripts added via byte-verbatim `<script type="application/json" id="full-transcript">` (`slidesClaude-v2.html:304`, 16/16 probes verbatim) with working `FULL ANSWER, VERBATIM (R1/R2/R3)` drawers on S05–S07.
  - S12–S13 typing terminals rebuilt on bright cream paper with sunshine-yellow chrome + working `Skip (S)` / `Replay (R)` (`L794`, `L843`), plus three `SOURCED` context cards grounding S12's lower half.
  - S14 now integrates a live 4-recipe `HYBRIDS` switcher (`L729-744`: `Khazix split`, `Tech Demos bot`, `Orca user stack`, `Dify support Chatflow`) that dynamically dims inactive paradigm cards and renders gold human-gate pills.
- **Regression sweep:** 14/14 slides render with 0 errors and 0 overflow at `1440×900`; real-logo pixel chibis remain sharpest and most expressive in the race.

### 3. `slidesGemini-v2.html` — **`CLOSED`**
- **R1 BLOCKS #1 (altered Gemini R3 quote on S06) — CLOSED:** Card quote now matches `sources/three-round-transcripts-2026-12-02.md:66` verbatim (`"So no, INTJ doesn't hold. That was the coding harness wearing a suit..."`) at `slidesGemini-v2.html:1261` and `L2060` (16/16 probes verbatim).
- **R1 BLOCKS #2 (unstamped jokes under `SOURCED` pills on S01) — CLOSED:** S01 cast cards now place every joke inside tilted yellow `OUR JOKE · ...` stickers (`L1709`, verified visually in S01 screenshot).
- **R1 should-fix — ALL CLOSED:** Sprites scaled up (`68×68`/`58×58`) with clearer vendor-logo heads; S10 internal kicker leak `(CLAUDE S11 + GEMINI S8 MERGE)` removed (now `PART 3 · ORCHESTRATION SUMMARY`); S06 Grok ablation chip shortened to single-line `No-code: Grok CLI`; working `Show all (S)` + `Replay` added on S09/S11 (`L1927-1928`, `L2055`).
- **Regression sweep:** 11/11 slides render with 0 errors and 0 overflow at `1440×900`; S03–S06 drawers, S07 harness-strip toggle, S09/S11 Show-all/Replay, and S10 4-tab hybrid relay all verified interactive.

### 4. `slidesGPT-v2.html` — **`CLOSED`**
- **R1 BLOCKS (viewport overflow pushing bottom nav bar off-screen on S13 and overflowing S03/S06 at `1440×900`) — CLOSED:** Verified in headless Chrome at `1440×900`: 0 vertical/horizontal overflow and `footerOffscreen = false` across all 13 slides; bottom nav bar (`← Back`, `Evidence / E`, `Overview / O`, `Next →`) sits cleanly inside viewport on S03, S06, and S13 (visually verified in R3 screenshots).
- **R1 should-fix status:** S03 also cleanly split `SELF-REPORT` from `OUR JOKE`; candy-pastel full-bleed backgrounds (`L9`), open-column layout, and single illustrative hybrid slide (`L111`) remain as stylistic differences, not blocks.
- **Regression sweep:** 13/13 slides render with 0 errors, 0 overflow, and 16/16 verbatim transcript probes matched.

---

## Updated Final Bone Vote (Input for Tony)

- **Updated Bone Pick: `slidesClaude-v2.html`** *(flipped from `slidesGemini-v2.html` in R1; `slidesGemini-v2.html` is a very close #2).*
- **Why the vote flipped after R2 fixes:** In R1, `slidesGemini-v2.html` won on completeness because `slidesClaude-v2.html` lacked full verbatim drawers, bright typing consoles with Skip/Replay, and an interactive hybrid switcher on the summary slide. Claude-v2 closed **all three** in R2 while retaining the **best real-logo pixel chibis** (unmistakable vendor logos + suit/laptop vs. hoodie/mood-icon harness-off charm), the **funniest casual editorial voice** (`N 4/4 · T 3/4 · I 2/4 · J 0/4` tally on S08, weekend cast cards on S09), and the **strongest visual finale** (S14 multi-color wrap-up banner + live-dimming hybrid relay + provenance table + pixel cast).
- **Two light grafts worth taking from `slidesGemini-v2.html` if Tony picks `slidesClaude-v2.html`:** (1) Gemini-v2's S08 `SOUL.md / MEMORY.md / Per-turn Chat / Connectors + Worktree` mechanism card for Part 2 clarity, and (2) Gemini-v2's S09 three-card live-narration prompt strip (`Division of Labor / Context Handoff / Sign-Off`) under S13's typing console to balance S13's lower half. *(If Tony prefers tighter 11-slide pacing, `slidesGemini-v2.html` is equally ship-ready with Claude-v2's pixel chibis grafted in.)*
