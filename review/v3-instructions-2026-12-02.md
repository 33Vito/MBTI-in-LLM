# ITEM17-V3 — Tony's blueprint + builder brief (Chief -> claude & gpt/codex panes)

Task id: item 17. Date: 2026-12-02. Reference files (open them, they are the spec): review/slidesGPT-v2.html, review/slidesClaude-v2.html, sources/three-round-transcripts-2026-12-02.md.

Tony's direction (condensed from his own item-17 answer, e289):
- **Bone**: GPT-v2's slides 1-6 layout is his favorite - keep that skeleton for the opening section.
- **NO pixel-art icons**: use the real brand logos (Grok slash, Claude starburst, Gemini 4-point star, OpenAI knot) drawn SHARP in inline SVG for recognizability. Animation: learn from Claude-v2 - give the logos/characters a little motion so they feel alive.
- **Round labels from Claude-v2 slide 4**: "Self-report" / "Confess" / "Harness-off".
- **MBTI letter split-flap flip animation from Claude-v2 slides 5-7**: steal it.
- **NEW slide 7**: one line per agent explaining why INTJ didn't hold - pulled as VERBATIM golden quotes from the transcript file (with file:line locators), e.g. each pane's sharpest self-confession.
- **From slide 8 onward**: content follows Claude-v2 from its slide 10 onward (delegation mechanism, Tony dev-experience slots, orchestration paradigms, closing banner + ledger). GPT-v2 slide 7 onward is NOT used.
- English only (zero CJK), casual + humorous, three-channel honesty unchanged (SOURCED / SELF-REPORT with [...] for elisions / OUR JOKE stamped), verbatim drawers GENERATED from the transcript file not retyped, CSP default-src 'none', fully self-contained single file.

Deliverables (builders):
- claude pane -> review/slidesClaude-v3.html ONLY
- codex pane -> review/slidesGPT-v3.html ONLY
No git, no touching other files, no touching the still-open browser tabs. Tony's reflection slots stay [OPEN SLOT].

Done-means: file opens offline at 1440x900 AND 360px with zero overflow (report MEASURED innerWidth/innerHeight of your test viewport - a lesson from this round), keyboard walk complete, verbatim script-check passes, CJK=0, external refs=0, sha256+bytes reported to Chief Home (chat ceaecb91-ba56-41b1-8a13-2f7a09365a65, via orca orchestration, --body-file).

Review pool (do NOT recruit others; Chief dispatches them when both v3 files land): Gemini pane = bug hunter (technical/verbatim/overflow hunt, writes review/v3-bugs.md only). Grok pane = copy/wit reviewer (humor, irony, sharper picks among the confession golden lines; suggestions only, writes review/v3-wit.md only). Builders apply fixes, up to 3 review rounds total, then Chief summarizes for Tony's 定稿 call.
