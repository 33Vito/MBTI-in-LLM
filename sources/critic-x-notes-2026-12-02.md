# Critic X notes — agent MBTI and orchestration

Task: MBTI-X1. Collected 2026-12-02. Owner: @Chief Bot. Not a critic review round.

## Access

Used Grok native X tools (`x_thread_fetch`, `x_keyword_search`, `x_semantic_search`). Those returned posts, replies, and quotes.

Failed paths (not used as substitutes; native X already succeeded):

- `agent-reach doctor`: twitter channel `not_added`.
- `agent-reach twitter search "agent MBTI"`: `NEED_LOGIN` — OpenCLI has no x.com `ct0` cookie; public-web/exa returned `INSUFFICIENT_CONTENT`. Elapsed 62972 ms.
- `twitter` CLI: ImportError in `curl_cffi` (`symbol not found: _CFArrayAppendValue`). `TWITTER_AUTH_TOKEN` / `TWITTER_CT0` unset.

## Entries

### 1. Khazix: models as a team with 性格

- URL: https://x.com/Khazix0918/status/2124680457623425334
- Handle: @Khazix0918 (数字生命卡兹克)
- Date: 2026-11-23
- Summary: Gemini is easy to talk to and sloppy; Claude has the best harness and taste; GPT is rigorous and unreadable; future work is management — put each “person” in the right seat. Claude stands in the middle, Gemini advises, Codex/GPT executes and reviews.
- Why it helps: This is the viral source the piece is reacting to. Cite the management-seat claim, not a four-letter type. He never uses MBTI.
- [checked: https://x.com/Khazix0918/status/2124680457623425334 + 2026-11-23, checked 2026-12-02]

### 2. Reply: five-model roster already exists

- URL: https://x.com/supezen/status/2124680915658129445
- Handle: @supezen (ZEN)
- Date: 2026-11-23
- Summary: Immediate reply to Khazix with a diagram: Claude, Codex, Grok, Gemini, DeepSeek each own a job and “协同”. Replies ask why Grok is the dispatcher.
- Why it helps: Role-casting as a cartoon org chart is already in the thread. Do not invent a five-box roster as original. The “why Grok as dispatcher?” question is the live debate.
- [checked: https://x.com/supezen/status/2124680915658129445 + 2026-11-23, checked 2026-12-02]

### 3. Quote: do not cargo-cult Khazix’s CLAUDE.md

- URL: https://x.com/Snowbow1905/status/2127393409447195123
- Handle: @Snowbow1905 (Nival Reyes)
- Date: 2026-11-30
- Summary: Keep the ask-list, “改全与核实”, and second opinion. Drop M4/jump-host scripts, auto-merge-to-prod, and three divergent rule files. Convert the rest by asking six questions of the actual user.
- Why it helps: Strongest counterexample to treating the article as a template. The piece should quote Khazix as one person’s env, not as a recipe.
- [checked: https://x.com/Snowbow1905/status/2127393409447195123 + 2026-11-30, checked 2026-12-02]

### 4. Quote: Feishu as the control room, not model chat windows

- URL: https://x.com/JustJingLuo/status/2126361121531781510
- Handle: @JustJingLuo (罗小拽)
- Date: 2026-11-27
- Summary: Reads Khazix as “I only see Feishu cards.” Concludes many agents need a control room. Without Claude: Antigravity leads, Codex guards process/safety, AWS Quick runs errands. Casts Codex as a “自私的势利鬼”.
- Why it helps: Workflow-centric reading of an agent-centric article. Personality jokes here are job jokes (lead / guard / runner), not MBTI.
- [checked: https://x.com/JustJingLuo/status/2126361121531781510 + 2026-11-27, checked 2026-12-02]

### 5. MBTI table for current frontier models

- URL: https://x.com/yuxiangseven/status/2127228626915483754
- Handle: @yuxiangseven (鱼香)
- Date: 2026-11-30
- Summary: GPT-6.2 Astra/Sol = INTJ; Claude Fable 5.2 = INFJ; Gemini 4 Neon = ENTP; Grok 4.7 = ENTP; Qwen = ISTJ; MiniMax = ENFP; plus a full 15-model list.
- Why it helps: This exact joke already exists. Re-publishing GPT-INTJ / Claude-INFJ / Gemini-ENTP / Grok-ENTP as the piece’s own casting is re-treading. If the opener uses types, credit that the internet already did it, or pick a different joke.
- [checked: https://x.com/yuxiangseven/status/2127228626915483754 + 2026-11-30, checked 2026-12-02]

### 6. Productized MBTI on each agent

- URL: https://x.com/JasonChen51/status/2127247667906715763
- Handle: @JasonChen51 (花伦)
- Date: 2026-11-30
- Summary: QQ-2007 workbench: each friend is an agent (Claude, Gemini, Codex, DeepSeek); each bot has a constellation, MBTI, and a signature.
- Why it helps: MBTI-on-agents is already a UI gag, not only a blog metaphor. Using 16-type badges as the product’s main joke competes with something that already shipped as nostalgia QQ.
- [checked: https://x.com/JasonChen51/status/2127247667906715763 + 2026-11-30, checked 2026-12-02]

### 7. Counterexample: Grok Bot factory default ENFJ

- URL: https://x.com/MaraCakeHotSale/status/2118010561497596121
- Handle: @MaraCakeHotSale (MaraCake)
- Date: 2026-11-04
- Summary: Screenshot claim: “Grok Bot出厂设定的MBTI是ENFJ.” Replies treat it as high EQ / 情绪价值, not ENTP critic.
- Why it helps: Direct clash with an ENTP-critic default for Grok Bot. If the piece casts Grok as ENTP, it must say that is assigned role, not factory personality. One user screenshot is weak evidence of a real default; it is strong evidence the ENFJ joke is already in circulation.
- [checked: https://x.com/MaraCakeHotSale/status/2118010561497596121 + 2026-11-04, checked 2026-12-02]

### 8. Measured “personality” without MBTI

- URL: https://x.com/ArtificialAnlys/status/2127769424635568295
- Handle: @ArtificialAnlys (Artificial Analysis)
- Date: 2026-12-01
- Summary: AA-PersonalityBench: Gemini 4 Neon expressiveness 92 / informativeness 88 / conviction 35 / slop 70 vs Claude Fable 5.2 82 / 59 / 73 / 19 vs GPT-6.2 Astra 63 / 30 / 59 / 7. Neon writes ~800 words; median 446. Follow-up: https://artificialanalysis.ai/evaluations/aa-personalitybench
- Why it helps: Independent, dated numbers that match Khazix’s “Neon talks, Astra is terse, Claude will call it.” Better to cite this than a four-letter type when claiming style differences. Chinese readers already mapped it: Neon will not say “don’t merge” without being pushed (@uudonX, 2026-12-01).
- [checked: https://x.com/ArtificialAnlys/status/2127769424635568295 + 2026-12-01, checked 2026-12-02]

### 9. Spec-centric counter: docs are the runtime

- URL: https://x.com/TheAhmadOsman/status/2088002724378120411
- Handle: @TheAhmadOsman (Ahmad)
- Date: 2026-08-13
- Summary: For Codex CLI, Claude Code, OpenCode, Droid: modularity, DDD, painfully explicit specs, excessive docs. “If your docs don’t answer Where / What / How / Why, the agent will guess.” Reply: “Docs are the real agent runtime.”
- Why it helps: Clean statement of spec-centric orchestration. Personality labels do not substitute for Where/What/How/Why. Cite against any claim that naming ENTP/ISTJ is enough to staff a team.
- [checked: https://x.com/TheAhmadOsman/status/2088002724378120411 + 2026-08-13, checked 2026-12-02]

### 10. Spiky models, locked harnesses

- URL: https://x.com/Yuchenj_UW/status/2042653034774475108
- Handle: @Yuchenj_UW (Yuchen Jin)
- Date: 2026-04-10
- Summary: Opus better at frontend + agentic workflows; GPT better at backend. Claude Code and Codex are locked to their own models, so people jump terminals. Cross-model collaboration in one context is the unlock.
- Why it helps: The “性格” people feel is often harness lock-in, not a stable type. Supports Khazix’s seat-assignment and argues the product problem is routing, not MBTI.
- [checked: https://x.com/Yuchenj_UW/status/2042653034774475108 + 2026-04-10, checked 2026-12-02]

### 11. Agent-centric: Grok Bot manages agents

- URL: https://x.com/0xRafy/status/2096363200522453174
- Handle: @0xRafy
- Date: 2026-09-05
- Summary: “Most people use Grok Bot as an agent. The real power starts when Grok Bot manages the agents.” Orchestrator loop: decompose → route → parallel → track → synthesize.
- Why it helps: Canonical agent-centric slogan for the Grok Bot wave. Pair with Khazix’s later @-mention jobs post. Do not treat “one chat that does everything” as the Grok Bot pitch; the pitch on X is conductor.
- [checked: https://x.com/0xRafy/status/2096363200522453174 + 2026-09-05, checked 2026-12-02]

### 12. Market already names Orca as two products

- URL: https://x.com/gaojingyu/status/2127801537330286827
- Handle: @gaojingyu (高静宇 | AI 落地)
- Date: 2026-12-01
- Summary: Agent Workspace map: T3/Paseo = session switcher; Orca/Conductor = parallel worktrees; R3 Code/Orca Bots = persistent bots, memory, cron; OpenAgents = shared room; Paperclip = org chart and budget.
- Why it helps: The piece’s three paradigms are already how a Chinese PM taxonomizes the market, and Orca is named on both the worktree axis and the persistent-bot axis. Cite this if claiming the split is original.
- [checked: https://x.com/gaojingyu/status/2127801537330286827 + 2026-12-01, checked 2026-12-02]

### 13. Khazix follow-up: preset jobs + @ is the UX

- URL: https://x.com/Khazix0918/status/2127583175929123025
- Handle: @Khazix0918 (数字生命卡兹克)
- Date: 2026-12-01
- Summary: After surveying products, preset roles plus @-mention is the most ordinary-user-intuitive way to dispatch agents. Two to three days in, he stopped opening vendor desktop apps.
- Why it helps: His own product bet after the article: agent-centric UX (named seats you @), not spec files and not a DAG. Ties the 性格 essay to a shipping interaction.
- [checked: https://x.com/Khazix0918/status/2127583175929123025 + 2026-12-01, checked 2026-12-02]

### 14. Parallel panes do not decide who says yes

- URL: https://x.com/stretchcloud/status/2127085681432232279
- Handle: @stretchcloud (Prasenjit Sarkar)
- Date: 2026-11-29
- Summary: Builders wire Grok to OpenCode, Claude Code, and Codex in a multiplexer (herdr). Throughput looks like a team. Strain: two agents on one file, or a destructive command with nobody watching. “A terminal full of named sessions solves visibility. It doesn’t solve who gets to say yes.”
- Why it helps: Sharp limit on agent-centric and workflow-centric setups. Named personalities do not create an approval gate. The piece should keep “who says yes” as a human/spec artifact.
- [checked: https://x.com/stretchcloud/status/2127085681432232279 + 2026-11-29, checked 2026-12-02]

## Picks

1. **@Snowbow1905 (entry 3).** Treat Khazix as a case study. Keep ask-list and 改全与核实; do not paste auto-merge, M4, or three rule files. Changes the piece from “here is the recipe” to “here is what transfers.”
2. **@yuxiangseven + @MaraCakeHotSale (entries 5 and 7).** The GPT-INTJ / Claude-INFJ / Gemini-ENTP / Grok-ENTP roster is already a 2026-11-30 listicle; Grok Bot-as-ENFJ is already a 2026-11-04 screenshot joke. If the opener uses MBTI, mark it as circulating fan-casting, and do not present ENTP-critic as Grok Bot’s default.
3. **@gaojingyu (entry 12), with @0xRafy (entry 11) and @TheAhmadOsman (entry 9).** The three-paradigm frame is already public: persistent named bots (Grok Bot / Orca Bots), worktree multiplexers (Orca / Conductor), and spec/docs as the runtime (Claude Code / Codex). The piece should argue which handoff to use when, not announce the split as news.

## Also seen, not entered

- @keane42443 (2026-11-23) on Orbital: same session, pick model/harness. Useful as a product, thin as an argument.
- @Khazix0918 GEMINI.md one-liner (2026-11-27): reporting “性格” is a prompt line, not a type.
- @ArjitJaiswal7 (2026-10-18): “Grok Bot is actually the way I want to work with agents.” Preference, no mechanism.
- @chrismaconi (2026-11-24): Grok Bots should orchestrate Claude/Codex/Antigravity, not code. Repeats entry 11.
- @JustAC4t (2026-11-30): Grok Bot as conductor over Claude + Codex swarms. Long, promotional, same claim as 11.
- @MelissaChen (2026-03-27): national-stereotype “spiritual” personalities. Funny, already overused, skip.
- Keyword `MBTI (agent|Claude|Grok)` Latest is dominated by Grok typing human users, not agents.
