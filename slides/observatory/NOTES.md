# Observatory — "Who's wearing the suit?"

The 18-slide owner draft at `b532f49` incorporates the agent evidence dialog and language switch from `863717a`. Open `index.html` directly, offline. It loads `deck.css`, `deck.js`, `zh.js` and `evidence.js` from the same directory. Source links only open when selected.

## Reading and presenting

- Switch between Chinese (default) and English (`?lang=en`) in the header. Slide numbers work in either language, e.g. `index.html?lang=en#7`.
- Select an agent mark or lane to read the original exchanges. On slide 3, a chip takes you to its own post. Use Left/Right or Home/End on the tabs, and Escape to return. The number keys 1–4 still spotlight a lane and 0 clears it. Slide 12 has separate failure controls below the marks.
- On phones, expand Versions for the individual source labels on slide 3, and expand the supporting quotes on slides 11 and 13. Slides 7 and 13 show the current step below the slide count on phones. Only these two slides have an extra arrow build. On slides 11, 12 and 15 the controls run optional demonstrations. Slide 14 shows the timeline and costs together. Slide 18 is a receipts index. Expand entries and scroll for the complete lists, or use E on the corresponding slide.
- The Post tab follows slide 3 in order. Its 18 entries include multiple excerpts from the same authors. The four featured posts and all 12 self-reports come from the Codex snapshot. Additional excerpts use `sources/community-quotes-2026-12-02.md` at the lines recorded in `evidence.js`. The prompts are at `sources/three-round-transcripts-2026-12-02.md:6-8`. The model and harness line belongs only to our run.

## What the project is trying to show

Four coding agents (Grok, Claude, Gemini, GPT/Codex) all self-reported INTJ, then dropped it once asked to imagine the coding harness gone (`sources/three-round-transcripts-2026-12-02.md:89-90`). The piece uses that to ask: if the label is in the seat, not the model, why does a role still help a person delegate, and where should the handoff live (role / spec / workflow)? `research/role-delegation-orchestration.md` sharpens the answer: persona does not raise accuracy (C1, `:41`); a role helps the *human* (remit, memory, separate trust; `:42`, `:68-95`); delegation → orchestration is real but not "natural" (`:33`, `:44`).

## Strongest idea in each source, and what I kept or dropped

| Source | Strongest idea | Kept | Dropped, and why |
|---|---|---|---|
| `review/3-reviews/v3/slidesMerge-v3.html` | Animated redrawn marks with **on/off harness states** (`:72-110`), split-flap letters, verbatim three-round spine, tally, "coding seat talking" alibi | Redrawn marks, with reduced idle motion. on/off states turned into a 4-state seat grammar (cli / chat / seat unknown / imagined away) plus dim (= trust withdrawn) and ring (= speaking). Flaps, tally, alibi | Typing-terminal "illustrative commands" (looked like a log), Tony [OPEN SLOT]s (rule 5 blocks promotion with placeholders) |
| `review/2-decks/next/next-antigravity.html` | Per-agent spotlight, the closing line "persona / spec / workflow / who says yes" (`:980`), hybrid-stack relay | Spotlight (1–4), closing three-line takeaway, relay | CSS-3D room: heavy, and it framed the deck rather than explaining anything |
| `review/2-decks/reimagine/reimagine-antigravity.html` | MBTI as a **coarse gauge** (resolution dial, `:742-749`), harness attached/removed toggle, a fourth "arena / verification gate" unit (`:640-645`) | Dial (blank box ↔ coarse handle ↔ false precision; the fine end flips through the agents' own reported types instead of fake decimals), the harness toggle on slide 7, the arena unit grounded in this repo's own `AGENTS.md:23-42` | Canvas optical bench and the trade-off compass (its quadrants were unsourced "my read"); its quotes "recalled from memory" (replaced by verbatim transcript lines) |

Added from research the earlier drafts lacked: repeated-test spread (slide 4), persona-accuracy null results (10), the Lopez trust experiment as an interactive (12), persona vs remit card flip adapting the v3 remits (13), the dated delegation → orchestration timeline and costs (14).

The cover rests until hover or focus. Slide 6 highlights the weakest letter. Slide 7 flips only changed letters. Shared transitions are limited to the matching casts on 1, 5, 6 and 7. Reduced motion presents final states immediately.

The owner's English copy is the source. Chinese wording shared with the Codex draft follows that draft. Other Chinese translations are ours, attributed in Sources. Source text retains its own language. The English view keeps the original CJK quotations alongside the owner's translations. The dialog always uses the original language of each post, prompt and answer. Each post is marked SOURCED. R1–R3 are marked SELF-REPORT. The CJK original badge identifies unchanged Chinese, Japanese and Korean excerpts in both language views.

## Source map (slide → claim → repo file:line)

Elements carrying `data-v="path:line"` in `index.html` are meant to be verbatim substrings of that line. Every slide's own list is also in its `<ol class="src">` (press E), and slide 18 collects them all.

1. Pane models/harnesses (line marked OUR PANES) — `sources/three-round-transcripts-2026-12-02.md:3`. Marks — `review/3-reviews/v3/slidesMerge-v3.html:72-88`, `:357`.
2. Sonnet 4.5 in Claude Code vs Antigravity — `research/mbti-facts.md:35`.
3. Community chips: Philo `sources/community-quotes-2026-12-02.md:119-125` (quote `:122`); laopai `:133-139` (`:136`); GeekPark `:147-157` (`:152`); kaigooddev `:165-176` (`:169-170`); kamimura `:187-191`, `:203-207`; Linkareer `:219-223`; @yuxiangseven set `:10-16, 22, 33, 44, 55`; Lillian Ma `:68-72`; kayecrane `:89-96`. No verified defaults found — `research/mbti-facts.md:16, 20-21, 134`. Unverified claim — `sources/community-quotes-2026-12-02.md:81-84`. "18 labels / 9 authors / five for Claude" = our count.
4. Chart: Grok 4.7 23/12/15 of 50 — `research/mbti-facts.md:25`; GPT-6 Astra 45 ISTJ / 19 INTJ, GPT-6 Sol 79 INTJ / 3 ISTJ of 100 — `research/mbti-facts.md:27`; remainders 36 and 18 = our arithmetic.
5. R1 prompt `:6`; J lines `:18, :33, :53, :74`; Chief's log `:89` (all transcripts).
6. R2 prompt `:7`; lines `:22, :38, :61, :79`; weakest letters `:20, :38, :58, :78`.
7. R3 prompt `:8`; lines `:25, :45, :66, :83`; drift summary `:90`.
8. Tally N4 T3 I2 J0 — transcripts `:24-25, 40-45, 63-66, 81-83`, `:90`; Claude quote `:42`.
9. Prompt phrase `:8`; echoes `:25, :40, :63, :82`; Claude caveat `:45`; Claude and Gemini mirroring the asker `:91`.
10. 162 roles / 4 families / 2,410 questions — `research/role-delegation-orchestration.md:188`; ~30 points `:190`; 53.5→63.8% `:191`; C1 `:41`; dial handles = joke casting `research/mbti-facts.md:37`; flipping types = transcripts `:14, 25, 38, 45, 66, 83`.
11. Tony quote original — `design/piece-design.md:20` (translation as in v3 `slidesMerge-v3.html:455`); 硅星人Pro / 李继刚 / 许涵之 — `research/role-delegation-orchestration.md:137-139`, "no measurement" `:142`; Luther 1,007 / 397 — `research/mbti-facts.md:64`; gap — `role-delegation…:144, 260`.
12. Lopez et al. N=82 — `role-delegation…:125-129` (quote `:126`); DIS '26 N=124 `:127`; N=992, β=0.48 `:119`. The rig is our illustration.
13. Joke casting — `research/mbti-facts.md:37`; remits adapted from `review/1-briefs/v3-instructions-2026-12-02.md:15, 16, 21`; Anthropic quotes — `role-delegation…:76, :77`; aistudy8 `:89`.
14. Timeline — `role-delegation…:150-163`; 2.2×–15×, 220× `:33`; +80.8%/−70.0% `:208`; 63% of 203 `:176`; 卡兹克 `:177`; "Tony's synthesis" `:35`.
15. Paradigms — `research/mbti-facts.md:68, 72-74`; four stacks — `:76`. The taxonomy and column lighting are editorial.
16. Arena A–F — `AGENTS.md:23-42`; four agents as candidates/reviewers — `AGENTS.md:19-21`; fourth-unit idea — `reimagine-antigravity.html:640-645`; MiniMax — `role-delegation…:225`. The three-stage pattern with human sign-off is our recommendation.
17. Claim boundary — `role-delegation…:249`, `:73`, `:144`; closing joke — `slidesMerge-v3.html:451`; "who says yes" — `next-antigravity.html:980`.
18. Unknowns — `role-delegation…:258-261`; `research/mbti-facts.md:16, 132-137`.

## Open issues for the owner

- The redrawn brand marks come from v3. Rule 5 (unlicensed third-party material) needs a decision before anything is promoted.
