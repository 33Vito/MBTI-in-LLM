# ITEM17-SLIDES — Panel race brief (Chief -> MBTI main panes)

Date: 2026-12-02. Task id: item 17. Dispatcher: Chief Home (chat ceaecb91). Owner of the chain record: this folder (`review/`), for later panel review and handover.

## Tony's direction (verbatim, now cleared for sharing)

Earlier, private to Chief: "我是想着做HTML slides，4个 panel，然后四个 agent 各占一个 panel，就有点像 Orca和 Herdr 的界面。在这个界面里面我开始 present，然后说我问了三轮，他们是什么，然后他们的回答是什么，然后我个人的感受又是什么。我觉得这是一个比较有意思的作为 presentation 的开场，等后面再谈我的multi-agent的开发体验和对orchestration的理解"

Now: "根据这个想法，让main里面的四个agent各自试试做一版HTML slides，各自做各自的HTML文件，不碰别人的，也不碰folder里别的东西，HTML要求self-contained，命名为slidesGrok.html, slidesClaude.html, slidesGemini.html, slidesGPT.html"

## The race

Four independent v2 prototypes of the presentation layer, one per pane, competitive. Each of you builds ONE file in this repo's `review/` directory:

| pane (agent) | file (exact) |
|---|---|
| grok   | review/slidesGrok.html |
| claude | review/slidesClaude.html |
| antigravity (Gemini) | review/slidesGemini.html |
| codex (GPT) | review/slidesGPT.html |

## Hard constraints (all four)

1. Touch NOTHING except your own file. No edits to site/, design/, research/, sources/, other slides files, or anything else in the repo. Read-only access to those is allowed and encouraged.
2. No git operations. The repo stays at zero commits; commit/push authority is Tony's alone and frozen.
3. Self-contained single HTML: zero external requests (no CDN, no webfonts, no images by URL). Inline SVG/CSS/JS only. Must work offline from file://.
4. Honesty design is non-negotiable (carried from the shipped page): 社区标签 (sourced, with locators from research/mbti-facts.md), 我们的玩梗 (clearly stamped jokes), 自述/现场实录 (agent self-reports). Never fabricate agent answers or Tony quotes. Tony's real 3-round transcript is NOT yet collected — build labeled empty slots ("未收录") for it; structure the UX so real content drops in without redesign.
5. Slide-deck form: keyboard arrows + click navigation, slide counter, presenter-friendly. The opening concept = 4 panels echoing the Orca/Herdr multi-agent UI, running Tony's three rounds (self-report -> forced honesty in English -> no-coding ablation); later slides gesture at multi-agent dev experience + orchestration understanding.

## Inspiration pool (read these, steal freely, credit in a comment line)

The four fleet bots' v2 ideas, verbatim:
- /Users/yanjunliu/.hermes/cache/scratch/mbti-v2-coding-reply.md
- /Users/yanjunliu/.hermes/cache/scratch/mbti-v2-research-reply.md
- /Users/yanjunliu/.hermes/cache/scratch/mbti-v2-critic-reply.md
- /Users/yanjunliu/.hermes/cache/scratch/mbti-v2-design-reply.md
Reference material in-repo: site/index.html (current shipped single-page, 90,424 B), design/piece-design.md (v1.4), research/mbti-facts.md.

## Done means

Your file exists at the exact path, opens offline, navigates by keyboard, passes your own self-check (you ran whatever check you deem honest: e.g. headless open or careful grep for external refs). Reply when finished AND when blocked, one orchestration message to Chief Home:
`orca orchestration send --to "bot:Chief Bot" --chat ceaecb91-ba56-41b1-8a13-2f7a09365a65 --type status --subject "ITEM17-SLIDES <yourname> done|blocked" --body "<file, bytes, sha256, which mechanics you implemented, what you skipped and why, self-check evidence>" --from <your term handle>`
Use --body-file for multiline bodies. If two of you implement wildly different things, that is the point — no coordination, no shared files.
