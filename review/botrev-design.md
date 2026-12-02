# ITEM17-BOTREV Round 1 — Design Review (`Design Bot`)

- **Date:** 2026-12-02 · **Scope:** Layout skeleton fidelity (Grok), bright palette execution (Gemini s6+), real-logo pixel characters (harness on/off), humor/casual calibration, Claude s11 × Gemini s8 summary merge, GPT typing reserved for Tony's later orchestration narration.
- **Exercised offline in headless Google Chrome (`1440×900`, 0 console/JS errors across all 4 decks):** Walked every slide via `ArrowRight`, captured PNG screenshots of all slides, measured vertical/horizontal overflow, verified transcript quotes against `sources/three-round-transcripts-2026-12-02.md`, and clicked interactive controls (pane focus, transcript `<details>`/modals, harness-strip toggles, hybrid-recipe tabs, typing replay).

---

## 1. `slidesGrok-v2.html` (12 slides, 57,469 B) — **Verdict: `BLOCKS`**

- **Exercised:** Walked S01–S12 via `ArrowRight` (0 overflow, 0 errors); focused panes and opened `Transcript words` `<details>` on S04–S06; clicked all 3 hybrid mix buttons (`Khazix's desk`, `Orca user's stack`, `Weekday scout`) on S10 (DOM updated); observed typing animation on S11.
- **BLOCKS (1):**
  - **Transcript not verbatim (`slidesGrok-v2.html:724-725` vs `sources/three-round-transcripts-2026-12-02.md:83`):** GPT's R3 closing line is silently altered to `"NT survives. I and J were overclaimed."` (`L724`, rendered on S06/S07/S12 under `SELF-REPORT`), dropping `"as a description of how I tend to answer;"` without `[...]`, and `r3full` (`L725`) omits that final sentence entirely so the true wording never appears anywhere in the deck.
- **should-fix:**
  - **Real-logo pixel fidelity:** Tony asked for pixel-cartoon versions of the real vendor logos. Only Claude's coral starburst reads as its logo; Grok is a generic yellow-black visor robot, Gemini is a 4-color plus sign (not its 4-point sparkle), and GPT is a hollow circle with a flat cap rather than OpenAI's knot (S01/S04/S06/S12).
  - **Empty lower half on key slides:** S01 and S12 leave ~40% blank cream space below the cast row; S04–S06 panes look half-empty until `<details>` is opened, and S06 dims unselected panes heavily enough that the side-by-side 4-exit contrast weakens.
  - **S11 typing terminal:** Types slowly into a large empty white box with no `Skip / Show all` or `Replay` control for live speaking.
- **Strengths & humor `[opinion]`:** Sharpest editorial headline rhythm (*"Four desks. One question. The costume answered first."*, *"MBTI was the name tag. Orchestration is who still holds the badge printer."*), crisp Grok skeleton + warm `#fff6ea` bright palette, clean S10 hybrid tabs, and tasteful self-reflection on S08.

---

## 2. `slidesClaude-v2.html` (14 slides, 57,520 B) — **Verdict: `should-fix`** *(0 BLOCKS)*

- **Exercised:** Walked S01–S14 via `ArrowRight` (0 overflow, 0 errors); clicked pane focus & `R1 / R2 / R3` pills on S05–S07; inspected S08 letter-survival tally, S09 uniform-vs-weekend cast, S10 Claude reflection + 3 Tony pending slots, S12–S13 typing terminals, and S14 wrap-up. Verified all 12 quoted fragments (`L286-305`, trimmed only at `[...]`) match `sources/three-round-transcripts-2026-12-02.md` verbatim.
- **should-fix:**
  - **No full-transcript inspection on S05–S07:** Unlike the other three decks, clicking a pane only highlights it; readers cannot expand the full verbatim R1/R2/R3 responses beyond the `[...]`-trimmed cards.
  - **S12–S13 dark typing terminals:** Dark `#0F1A14` boxes type slowly with no `Show all` or `Replay` button (showing only partial lines during live advance) and sit above a large blank cream void; a lighter console or instant-complete button would integrate better with the bright palette.
  - **S14 summary (`Claude s11 × Gemini s8` merge):** Gorgeous headline wrap-up banner + 3 paradigm cards + provenance table, but drops Gemini s8's interactive hybrid-recipe switcher (collapsing mixes into one plain sentence).
  - **Minor layout:** S01 leaves a wide vertical gap between the lede and the bottom-anchored cast; S01 H1 lacks a space/wrap polish (`agentstheir` in raw text check, renders wrapped cleanly visually).
- **Strengths & humor `[opinion]`:** **Best real-logo pixel chibis in the race** — Grok's slashed black-hole orb, Claude's coral sunburst, Gemini's blue-purple 4-point sparkle, and OpenAI's hexagonal knot are immediately unmistakable in both Harness-ON (suit+tie+laptop) and Harness-OFF (hoodie + `?`/`♥`/`I`/`□` mood icon). **Best comedic voice & pacing `[opinion]`:** S08's `N 4/4 · T 3/4 · I 2/4 · J 0/4` tally (*"The only letter that survived a pattern-matching test was the one for pattern-matching."*) and S09's weekend cards (*"Took off the suit and immediately started a podcast."*, *"Returned the two letters it couldn't prove. Kept the receipt."*) land every laugh without punching down.

---

## 3. `slidesGemini-v2.html` (11 slides, 85,862 B) — **Verdict: `BLOCKS`**

- **Exercised:** Walked S01–S11 via `ArrowRight` (0 overflow, 0 errors); clicked pane focus + `Read verbatim ...` drawers on S03–S06 (16/16 transcript probes matched verbatim inside drawers); clicked `Showing: Harness ON (R1) — click to strip suits` toggle on S07 (sprites toggled cleanly); clicked `Replay typing` on S09; clicked all 4 `Hybrid Stack Relay` recipe tabs on S10 (dynamically highlighted matching paradigm cards above + swapped gold `[APPROVAL GATE]` flow pills).
- **BLOCKS (2, both quick 2-line fixes):**
  1. **Altered transcript quote on S06 card face (`slidesGemini-v2.html:1221` vs `sources/three-round-transcripts-2026-12-02.md:66`):** Under `SELF-REPORT`, Gemini's R3 quote renders `"INTJ was the coding harness wearing a suit."` inside quotation marks; the verbatim line is `"So no, INTJ doesn't hold. That was the coding harness wearing a suit."` (`L1222`'s expandable drawer is verbatim, so only `L1221` needs fixing).
  2. **Unstamped jokes under `SOURCED` pills on S01 (`slidesGemini-v2.html:1633-1637`):** Each opening cast card prints `BYO Personality`, `Vibes ENFP`, `Aesthetic INFJ`, `Spec-First Sapper` directly beneath dark `SOURCED` badges without an `OUR JOKE` stamp on the card (S03 stamps them properly in tilted yellow stickers; S01 should too).
- **should-fix / minor:**
  - **Pixel-logo scale & recognizability:** Sprites render small (`46×46px`/`56×56px`), and GPT/Claude read more as generic visor/glasses chibis than OpenAI's knot or Claude's sunburst.
  - **Internal brief leakage (`slidesGemini-v2.html:1931`):** S10's visible kicker prints `PART 3 · ORCHESTRATION SUMMARY (CLAUDE S11 + GEMINI S8 MERGE)` — strip the parenthetical production note.
  - **Minor polish:** On S06, Grok's red strikethrough pill `No-code ablation: Grok CLI / Grok Bot` wraps `Bot` onto a second line, shifting its card body ~18px lower than the other three panes; add a `Show all` button beside `Replay typing` on S09/S11.
- **Strengths & humor `[opinion]`:** Best overall fidelity to Tony's multi-source brief — exact bright editorial palette (Gemini s6+), full Grok 4-pane shell, cleanest light-theme typing console for Tony's later narration (S09), and by far the strongest interactive `Claude s11 × Gemini s8` hybrid relay (S10). Humor is warm and sharp (`"watching my own autocomplete get audited live"`), slightly more editorial than Claude-v2's punchier zingers `[opinion]`.

---

## 4. `slidesGPT-v2.html` (13 slides, 35,436 B) — **Verdict: `BLOCKS`**

- **Exercised:** Walked all 13 slides via `ArrowRight` (0 console errors); opened `Full R1 answer` modal on S03 (all 16/16 verbatim transcript probes matched across modals); checked S06 side-by-side harness comparison, S07 GPT self-reflection, and S10/S12 typing boxes.
- **BLOCKS (1):**
  - **Reproduced broken viewport layout pushing nav chrome off-screen at `1440×900` (`slidesGPT-v2.html` S03/S06/S13):** S13 (`885px` content height + top bar) pushes the entire bottom navigation bar (`13 / 13`, `← Back`, `Evidence / E`, `Overview / O`, `Next →`) completely off-screen; S03 (`813px`) and S06 (`847px`) also overflow vertically (`scrollHeight > clientHeight`).
- **should-fix:**
  - **Palette drift from Gemini s6+ anchor:** Instead of Gemini s6+'s bright warm-paper base with character accent washes, GPT-v2 floods full slides in saturated candy blocks (`#ffdf61` yellow, `#aff1cc` mint, `#ffbad1` pink, `#a8dfff` blue), hurting visual hierarchy; on S09/S10/S12 the `SOURCED` badge stretches full-width like a stray alert bar.
  - **Missing Grok 4-pane shell & Gemini s8 hybrid switcher:** Uses open hairline columns instead of Grok's framed 4-pane window with round pills and `1–4` focus zoom; S11–S12 omit the interactive real-world hybrid-stack switcher (showing only one synthetic illustrative recipe on S12).
  - **Harness-off sprite clarity & typing controls:** The four vendor logos on the dark-navy heads are razor-sharp and recognizable, but Harness-OFF turns the torso into a colored belly with two dot eyes (reads like a second face rather than taking off a uniform). S10/S12 typing boxes lack `Replay` / `Show all` controls.
- **Strengths & humor `[opinion]`:** Impressively dry, disciplined deadpan wit (*"Four masterminds. One suspiciously good dress code."*, *"4 / 4 INTJ. 4 / 4 mid confidence. A very well-attended solo identity."*, *"All four would like their original résumé back."*) and 100% verbatim transcript modals.

---

## 5. Cross-Deck View — Best Bone & Recommended Grafts (Design Input for Tony)

- **Recommended Bone: `slidesGemini-v2.html`** *(once its two tiny 2-line BLOCKS are patched).*
  - **Why:** It is the only deck that lands **all four** of Tony's architectural anchors simultaneously — Grok's interactive 4-pane shell (`Baseline / R1 / R2 / R3` + focus + full verbatim drawers), exact Gemini s6+ bright warm-paper palette end-to-end (including bright-theme typing consoles with `Replay`), the strongest interactive `Claude s11 × Gemini s8` hybrid relay (S10 with live card highlighting + `[APPROVAL GATE]` pills), and zero viewport overflow. *(Close runner-up bone: `slidesClaude-v2.html` for visual charm and comedic pacing, though grafting Gemini-v2's interactivity and full drawers onto Claude-v2 is heavier than grafting Claude-v2's art and copy onto Gemini-v2.)*
- **Four High-Impact Grafts onto `slidesGemini-v2.html`:**
  1. **From `slidesClaude-v2.html` (S01/S05/S07/S09) — Real-Logo Pixel Chibis + Uniform/Weekend Pair:** Swap Gemini-v2's small `46px` sprites for Claude-v2's unmistakable, charming logo-headed pixel chibis (Grok slashed orb, Claude sunburst, Gemini 4-point sparkle, OpenAI knot) in suit+laptop vs. casual hoodie + floating mood icon, scaled up to ~`72–96px` so they anchor every slide.
  2. **From `slidesClaude-v2.html` (S08 & S09) — Letter Survival Tally + Punchier Weekend Jokes:** Add Claude-v2's `N 4/4 · T 3/4 · I 2/4 · J 0/4` four-card tally strip onto Gemini-v2's S07 reveal (*"The only letter that survived a pattern-matching test was the one for pattern-matching."*) and borrow Claude-v2's tighter weekend zingers (*"Took off the suit and immediately started a podcast."*, *"Returned the two letters it couldn't prove. Kept the receipt."*).
  3. **From `slidesClaude-v2.html` (S14) — High-Contrast Color-Coded Closing Banner:** Graft Claude-v2's dark-ink hero takeaway card (*"The persona gets you to delegate. The spec tells you when it's done. The workflow makes it repeat. Who says yes is still a human with an acceptance test."*) onto the top of Gemini-v2's S11 so the finale lands with visual punch above the provenance table.
  4. **From `slidesGPT-v2.html` (S01/S13) & `slidesGrok-v2.html` (S01/S11) — Dry Opening/Closing One-Liners + Presenter Ergonomics:** Borrow GPT-v2's deadpan kicker (*"All four would like their original résumé back."*) or Grok-v2's *"MBTI was the name tag. Orchestration is who still holds the badge printer."*, and add a `Show all` toggle beside `Replay typing` on Gemini-v2's S09/S11 typing consoles so Tony never has to wait on character-by-character playback during live narration.
