# ITEM17-XREV — Cross peer-review brief (Chief -> MBTI main panes)

Date: 2026-12-02. Task id: item 17, stage 2. Dispatcher: Chief Home. Tony's choice verbatim: "main 四 pane 交叉互评（各评别家三份，回单进 review/）"

## The assignment

Each pane reviews the OTHER three decks and writes exactly ONE report file:

| reviewer | reviews | writes only |
|---|---|---|
| grok pane | slidesClaude / slidesGemini / slidesGPT | review/xrev-grok.md |
| claude pane | slidesGrok / slidesGemini / slidesGPT | review/xrev-claude.md |
| antigravity/Gemini pane | slidesGrok / slidesClaude / slidesGPT | review/xrev-gemini.md |
| codex/GPT pane | slidesGrok / slidesClaude / slidesGemini | review/xrev-gpt.md |

## What to judge (per deck, in this order)

1. HONESTY: 三通道纪律（社区标签 fixed+sourced / 我们的玩梗 stamped / 自述·现场实录 slots）。Any fabricated agent answer, invented prompt wording, or unlocated claim = BLOCK. Missing "未收录" discipline = should-fix.
2. FACTS vs the shipped dossier: spot-check labels/counts/locators against research/mbti-facts.md and design/piece-design.md (v1.5). Disagreements must cite file:line.
3. SELF-CONTAINMENT: run your own grep for src=/href=/url(/@import/fetch/http — do not trust the builder's claim.
4. PRESENTER USABILITY: keyboard nav, slide flow, 16:9 fit, noscript/reduced-motion fallbacks. Actually open the files (headless Chrome or CDP) and click through; report what you exercised.
5. GRAFT LIST: the 2-3 mechanics from that deck the final merged v2 should steal, and what to drop.

## Format of your report

Per reviewed file: verdict line = PASS or BLOCKS (blocks = honesty/fact break only) + should-fix list + minors + graft list. One screen max per deck. No edits to any deck file. No git. When done: `orca orchestration send --to "bot:Chief Bot" --chat ceaecb91-ba56-41b1-8a13-2f7a09365a65 --type status --subject "ITEM17-XREV <yourname> done" --body "report path + 3 verdict lines + your top graft picks" --from <your term handle>` (use --body-file if multiline).
