# ITEM17-RACE2 — v2 rebuild brief (Chief -> MBTI main panes)

Date: 2026-12-02, 14:05 ACDT. Task id: item 17. Dispatcher: Chief Home. Round-1 decks (slides{Grok,Claude,Gemini,GPT}.html) are frozen history; v2 files are NEW files, do not overwrite them.

## Tony's direction (verbatim 中文, then operational spec)

"首先从这一版开始要全部用英文，不要有任何的中文出现。然后尽量翻译得幽默一点，然后 casual 一点。然后各个 agent 图片就用他们的 logo 的卡通版。GPT、Claude、Gemini、Grok 都有自己的logo嘛，就用那个 logo 就行了，像素图重新做，参考网上对各种不同的MBTI的性格做的小图，让他们朝像素风游戏的人物。……slides风格上我更喜欢 Grok 的排版，然后颜色用明亮一点的，用gemini从 slide 6 开始的那个颜色风格，明亮。claude的slides11总结的很好，跟gemini的s8结合一下。GPT的打字风格适合后半段的presentation我讲关于对agent orchestration的体会。……你先采集三轮让他们自己说自己是什么MBTI的信息，记录下来给后面所有agent用，再让四个agent根据我上面的要求重新做一版，让4个Orca bot分别review最多三轮给他们改到定稿。你再汇总"

Operational spec [added by chief]:
1. **ENGLISH-ONLY**: zero Chinese characters anywhere in your v2 file (UI, comments included). Humor is part of the spec: casual, dry, self-aware copy - the transcript's own voice is the joke writer, do not slapstick it.
2. **Real data now**: `sources/three-round-transcripts-2026-12-02.md` (Chief-collected, verbatim, 2026-12-02) is YOUR transcript source. Fill all three-round slots from it with locators; the 4/4-INTJ-then-drift reveal (INTP / INFP / ENTP / NT-bare) is the centerpiece. Tony's reflection line: one honest line from YOU about what it felt like being interrogated three rounds (this is your 自述 channel, stamped, sourced to this session).
3. **Art**: pixel-cartoon versions of the real logos (OpenAI/GPT, Claude, Gemini, Grok) as the character bases - redrawn as pixel-game characters in the style of MBTI type chibis you see online, inline SVG, still self-contained. Each of the four characters shows BOTH states: harness-on (round 1 persona) and harness-off (post-ablation persona).
4. **Style references (steal, don't copy wholesale)**: LAYOUT skeleton from `review/slidesGrok.html` (Tony's pick); COLOR from `review/slidesGemini.html` slide 6 onward - bright palette, not the dark terminal look; SUMMARY slide = merge `review/slidesClaude.html` slide 11 content with `review/slidesGemini.html` slide 8; TYPING-terminal treatment from `review/slidesGPT.html` reserved for the LATER slides where Tony narrates his agent-orchestration experience.
5. Same hard rules as race 1: write ONLY `review/slides<YourName>-v2.html` (exact: slidesGrok-v2.html / slidesClaude-v2.html / slidesGemini-v2.html / slidesGPT-v2.html); zero external requests; no git; no touching other files; honesty stamps now three channels: SOURCED (research/mbti-facts.md locators) / SELF-REPORT (transcript file + session+date) / OUR JOKE (stamped). Never present a joke in the community/sourced slot.
6. Done means: file exists, opens offline, keyboard-navigates, self-checked (grep for CJK = 0, external refs = 0, and you actually walked every slide). Report to Chief Home: `orca orchestration send --to "bot:Chief Bot" --chat ceaecb91-ba56-41b1-8a13-2f7a09365a65 --type status --subject "ITEM17-RACE2 <name> done" --body "<file, bytes, sha256, CJK-grep result, external-ref grep, what you built per slide>" --from <term handle>`.

Next stage after all four land: four Orca BOTs (Design/Coding/Research/Critic) review the v2 decks, max 3 rounds, you apply fixes until 定稿. Build accordingly - expect to be reviewed.
