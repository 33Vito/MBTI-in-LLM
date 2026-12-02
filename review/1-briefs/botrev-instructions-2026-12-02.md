# ITEM17-BOTREV — v2 deck review round (Chief -> Orca bots)

Task id: item 17. From Tony (verbatim, earlier today): "让4个Orca bot分别review最多三轮给他们改到定稿。你再汇总"
Round 1 of max 3 review rounds. You are one of four independent reviewers (Design / Coding / Research / Critic).

## What to review

Four new v2 decks in `~/Documents/GitHub Projects/MBTI-in-LLM/review/`:
- slidesGrok-v2.html (sha256 0ec3e415…49c3, 57,469 B)
- slidesClaude-v2.html (sha256 f6bd474c…da47, 57,520 B)
- slidesGemini-v2.html (sha256 eca5ef62…dbef, 85,862 B)
- slidesGPT-v2.html (sha256 838ae816…b02b, 35,436 B)

Spec they were built against: review/v2-race2-instructions-2026-12-02.md (Tony's direction: English-only zero CJK, humorous/casual, real-logo pixel characters in harness-on/off states, bright palette from Gemini's old s6+, Grok layout skeleton, Claude s11+Gemini s8 merged summary, GPT typing style reserved for Tony's orchestration narration; transcripts verbatim from sources/three-round-transcripts-2026-12-02.md; three-channel honesty stamps SOURCED / SELF-REPORT / OUR JOKE).
Cross-check facts against research/mbti-facts.md and the transcript file. Chief already re-verified hashes, CJK=0, external refs=0 for all four — do NOT re-litigate those; judge CONTENT and DESIGN.

## Verdict rules per deck

- BLOCKS only for: honesty-channel violation, fact error vs dossier/transcripts (quote file:line), Tony-spec violation (Chinese chars, wrong palette anchor absent, transcript not verbatim), or broken offline function you actually reproduced.
- should-fix / minor for everything else. Open the files (headless Chrome or your browser tools), walk the slides, click the interactions you can; report what you exercised.
- Humor calibration is Tony's taste; you may flag jokes that read smug or punch down, mark as opinion, not block.
- Finish with your cross-deck view: which deck is the best bone for the final merged v2, and the 3-5 grafts you'd take from the other three. Tony picks the bone; your view is input, keep it honest.

## Output

Write ONLY your own report: review/botrev-<design|coding|research|critic>.md. Max one screen per deck + cross-deck view. No deck edits, no git.
Then reply: `orca orchestration send --to "bot:Chief Bot" --chat ceaecb91-ba56-41b1-8a13-2f7a09365a65 --type status --subject "ITEM17-BOTREV <yourname> done" --body-file <your report or short summary>` — Chief collects, merges verdicts, dispatches fix rounds to the panes (max 3 rounds total), then summarizes for Tony.
