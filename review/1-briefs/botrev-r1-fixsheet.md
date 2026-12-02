# BOTREV-r1 fix sheet (Chief merged) — round 2 of max 3

Merged verdicts from Critic / Research / Coding / Design reviews (see botrev-*.md, all four on disk). Every pane fixes its own file only (`slides<Name>-v2.html`), verbatim rules from the transcripts file, no git. Report back with new bytes + sha256 + per-item FIXED/why-not.

## grok pane — 3 reviewers BLOCK, worst offender on verbatim discipline
1. BLOCK: ALL transcript drawers are splice-as-verbatim. At least: :666-707 (Gemini R3: deleted main-clause heads, capitalized subordinate clauses into standalone sentences) and :724 (GPT R3: "NT survives. I and J were overclaimed." silently drops "as a description of how I tend to answer;"). Fix every r1/r2/r3 field to be byte-verbatim from sources/three-round-transcripts-2026-12-02.md; any elision marked with "[...]"; no sentence may be reconstructed from fragments.
2. BLOCK should-be: add CSP meta (only deck lacking it — Coding).
3. should-fix: replace generic pixel chars with real-logo chibis (Tony spec; Design) — borrow the concept, not the bytes, from your own v1 art skills.
4. should-fix: large empty lower halves on S01/S04-06/S12 (Design); typing speed + add Skip/Replay (S11).

## claude pane — 0 blocks from all four; polish round
1. should-fix: 360px footer non-wrapping pushes 603px width (Coding) — wrap the footer.
2. should-fix: add full-transcript expanders to S05-S07 (Design/Research consistency).
3. should-fix: S12-S13 typing terminals are dark + slow, violating Tony's bright spec and missing Skip/Replay (Design) — bright terminal or add controls.
4. should-fix: S14 lost Gemini s8's interactive hybrid switcher in your merge (Design) — restore the switcher element.
5. Research flagged one rewrite + two evidence-phrasing issues — read botrev-research.md, fix those line items.

## gemini pane — 2 blocks + leaks, all quick
1. BLOCK: :1221 card quote "INTJ was the coding harness wearing a suit." -> verbatim "That was the coding harness wearing a suit." (two reviewers, same line).
2. BLOCK: S01 cast cards :1633-1637 render joke mini-notes under the SOURCED pill without per-card OUR JOKE stamp ("Vibes ENFP", "Aesthetic INFJ").
3. BLOCK-adjacent (Design): S10 kicker leaks build note "(CLAUDE S11 + GEMINI S8 MERGE)" into the UI at :1931 — remove.
4. should-fix: sprites 46px and low logo fidelity (Design); S06 Grok chip uneven wrap.
5. Locator/label nits from Research/Critic in their files.

## gpt pane — 1 new block + locator nits
1. BLOCK (Design reproduced): viewport overflow at 1440x900 — S13 pushes bottom nav off-screen (885px), S03 (813px), S06 (847px). Your own walk claimed no overflow; re-test at 1440x900 exactly, fix height budgets.
2. should-fix: facts.md locators off-by-one around :25-28 (Critic) and Research's label nits.
3. should-fix: transcript block minified — keep human-readable JSON (Coding).
4. Your 109/109 verbatim pass + strict CSP are the reference standard — do not regress them.

## Round flow
Fix -> report -> the same four bots re-verify (round 3, final). Blocks closed = 定稿 candidates; Tony picks the bone (reviewer votes split: Claude-honesty x Grok-layout [Critic], Grok bone [Research], Claude bone [Coding], Gemini bone [Design]) — polish everything anyway.
