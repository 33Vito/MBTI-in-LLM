# Role as the starting point for delegation and orchestration

Research report for the MBTI-in-LLM piece, checked 2026-12-09 (Orca item 91).

**Question.** Does the evidence support Tony's idea that "the 'role' of an LLM agent is a key starting point for delegation, which would evolve naturally to orchestration"? The academic and social-media sources are in English and Chinese.

**Time range.** Role-play and multi-agent papers from 2023 to 2026-12. Practitioner and vendor sources from 2024-06 to 2026-12. Earlier anchors are marked as such.

**Method.** Five parallel research lanes covered:
- English academic work, model side
- English academic work, human side and theory
- Chinese academic and expert sources
- English social media and vendor sources
- Chinese social media

Research Bot then re-opened the load-bearing sources. These were six arXiv abstracts, the Anthropic, Grok Bot, Cognition and Claude subagent pages, the yage.ai essay and the 硅星人Pro article. All of them matched.

Every locator below comes from a tool result in this task. Tags follow `AGENTS.md`. Unless a finding says otherwise, a paper is a preprint, a vendor page is a vendor claim, and a post is practitioner opinion.

This report extends `research/mbti-facts.md` §4–5. That dossier recorded Tony's Grok Bot observation (`research/mbti-facts.md:62`). It also left the effect of distinct bot roles on finding delegable work as "searched, not found" (`research/mbti-facts.md:136`).

---

## 1. Answer

**The idea is partly supported.** Two parts hold:
- The idea works for the person delegating. A role gives them a handle: a remit, a memory lane, a line of accountability.
- Delegation → orchestration is a real, dated trajectory. It shows up in research labs, products and practitioner accounts, in both languages.

Three parts do not hold:
- A role or persona does not make the model better at the task.
- "Starting point" is not universal. In most coding and research systems the work starts from tasks and context, and roles arrive *with* the orchestrator. Mature orchestrators now write the roles themselves.
- "Naturally" overstates it. The move is pulled by human attention limits and context limits and pushed by vendors. It costs several times the tokens (2.2× to 15× in the reports below, and up to 220× prefill tokens in one study) plus supervision load, and on sequential tasks multi-agent setups can do worse.

**Nobody we found states the three-step chain "role → delegation → orchestration".** It is Tony's synthesis. Its second half has prior statements from 2025 onward. The first half, role as the *starting point*, is the new claim and also the weakest one.

## 2. Verdict per sub-claim

| Sub-claim | Verdict | Deciding evidence |
| --- | --- | --- |
| C1. A role on the model improves its work | **Not supported** for accuracy. It changes tone, style and safety behaviour. | Persona null results on 162 roles and on 2025 frontier models; role-play gains come from triggering step-by-step reasoning (§5.3) |
| C2. A role helps the *human* delegate | **Partly supported**. Strongest as remit, memory container and per-agent trust. Weak as persona or job title. | Per-agent identity limits the spread of trust loss (N=82). People calibrate per task and per person (§5.1) |
| C3. Roles are the unit of division of labour | **Weakened since 2023**. Roles mostly allocate decision rights. | 2023 ablations vs a 2026 controlled role ablation; role-spec failures are 1.5% in MAST (§5.4) |
| C4. Delegation evolves into orchestration | **Supported as a trajectory**, not as "natural". The order varies by layer. | Dated reversals and launches 2023–2026 (timeline in §5.2) |
| C5. Alternatives to role-first | **Strong**: context boundaries, skills, specs, workflows, roles generated at runtime | Kimi Swarm, Manus Wide Research, DeerFlow 2.0, Anthropic and OpenAI guidance (§5.4) |
| C6. Theory names this progression | **Partly**. Delegation theory puts roles *inside* delegation and treats orchestration as a delegation network, not a later stage. | DeepMind 2026-02; levels of autonomy defined by the *user's* role (§5.5) |

## 3. Premise check: who already said something like it

No source in either language states "role → delegation → orchestration", "从委派到编排" or "角色 → 委派 → 编排". We searched in both languages and found none. Close cousins, oldest first:

- **Andrew Ng, 2024-04-17.** Multi-agent design breaks a task "into subtasks to be executed by different roles", like how "managers routinely decide what roles to hire". It "gives us, as developers, a framework for breaking down complex tasks". Ng also wrote: "I find the output quality of multi-agent collaboration hard to predict." This is the earliest high-reach statement that roles help the *human* decompose work. [checked: [The Batch, Agentic Design Patterns Part 5](https://www.deeplearning.ai/the-batch/agentic-design-patterns-part-5-multi-agent-collaboration/), 2024-04-17; checked 2026-12-09]
- **Steve Yegge, 2025-03-22.** Waves run chat → coding agents → agent clusters → agent fleets "with AI supervisors". **Yegge, 2026-01-01, "Welcome to Gas Town."** Stage 5 is a single agent, then 3–5 parallel instances, then "10+ agents, hand-managed", then "Stage 8: Building your own orchestrator". Seven worker roles appear only at Stage 8, and the human is "The Overseer … The eighth role". **Roles arrive with orchestration, not before delegation.** [checked: [Sourcegraph blog](https://sourcegraph.com/blog/revenge-of-the-junior-developer), Figure 1, 2025-03-22; [Medium](https://steve-yegge.medium.com/welcome-to-gas-town-4f25ee16dd04), stages section, 2026-01-01; both checked 2026-12-09]
- **Microsoft Work Trend Index, 2025-04-23.** Phase 1 is "AI acts as an assistant". Phase 2: agents "join teams as 'digital colleagues,' taking on specific tasks at human direction". Phase 3: "humans set direction for agents that run entire business processes". An "agent boss" "builds, delegates to, and manages agents". In 2026-05 Microsoft called its own Author → Editor → Director → Orchestrator patterns "a diagnostic, not a progression". [checked: [WTI 2025](https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born), 2025-04-23; [WorkLab](https://www.microsoft.com/en-us/worklab/ai-at-work-one-function-wrote-the-ai-playbook-the-rest-will-follow), 2026-05-07; both checked 2026-12-09]
- **360 / 周鸿祎, 2025-08-06.** L1–L5 agent levels. L2: "必须由人类来设置流程，AI来执行任务". L4 is a swarm of expert agents that "拉群组队…分工协作". L5 can "创造智能体". Secondary reports of a talk. [checked: [环球网](https://tech.huanqiu.com/article/4NnWBXKiYxe), 2025-08-06; checked 2026-12-09]
- **Google DeepMind, "Intelligent AI Delegation", 2026-02-12.** Delegation "incorporates transfer of authority, responsibility, accountability, clear specifications regarding roles and boundaries". Multi-agent orchestration "can already be seen as a sort of a microcosm of task decomposition and delegation". In this framing a role is part of delegation, and orchestration is a delegation network, not a later stage. [checked: [arXiv 2602.11865v1](https://arxiv.org/abs/2602.11865), abstract and §1, §2.1, 2026-02-12; checked 2026-12-09]
- **xAI, "Designing Grok Bot", 2026-09-03.** This is the vendor statement closest to Tony's chain:
  - "Giving Bots distinct roles also forced us to decide what each role should know."
  - "Some made a Chief of Staff Bot responsible for coordinating several specialists."
  - Its design test: "Did this help someone delegate, or did it give them one more thing to manage?"

  [checked: [grok.com/news/designing-grok-bot](https://grok.com/news/designing-grok-bot), 2026-09-03; re-read by Research Bot 2026-12-09]
- **少数派, 2026-10-19.** The closest Chinese text to the full chain. Grok Bot "按角色来区分记忆", "从做一件事进化到负责一个岗位职责", "随着你对它们的信任加深，就可以开放更多的连接器", and "你是一个老板，主 Bot 则是负责运营公司的 CEO". [checked: [sspai.com/post/116250](https://sspai.com/post/116250), §一–二, 2026-10-19; checked 2026-12-09]
- **人人都是产品经理 on Coze, 2026-11-01.** "产品主线三年三跳：搭 Agent、用 Agent、组织 Agent。" Analyst opinion. [checked: [woshipm.com/operate/6486885.html](https://www.woshipm.com/operate/6486885.html), 2026-11-01; checked 2026-12-09]

**The vocabulary is not settled.** An ICIS 2026 paper uses *orchestration* for humans composing and supervising workflows and *delegation* for autonomous agents pursuing goals. That is the reverse of Tony's order. [checked: [AIS eLibrary, ICIS 2026](https://aisel.aisnet.org/icis2026/fow/fow/2/); checked 2026-12-09] The piece should define both words where it uses them.

## 4. The distinction that reconciles the evidence: persona vs remit

Most of the apparent conflict goes away once "role" is split into two things.

- **Role as persona** is a character, a job title or a personality. MBTI belongs here. It changes tone and style. It does not reliably change accuracy, and it carries bias, drift and over-trust risks.
- **Role as remit** covers scope, deliverables, tools, permissions, memory, approval rights and who answers for what. It survives in every mature system we found, including the ones that reject personas.

Evidence that the remit is what carries weight:
- **Anthropic sub-agent spec.** "Each subagent needs an objective, an output format, guidance on the tools and sources to use, and clear task boundaries." [checked: [Anthropic multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 2025-06-13; checked 2026-12-09]
- **Anthropic's sub-agent guidance moved from persona to remit.** In 2025-07 the docs said sub-agents "are pre-configured AI personalities". In 2026-04 Anthropic wrote: "'Reviews code for security issues before commits' routes better than 'security expert.'" [checked: [web.archive.org snapshot 2025-07-27](https://web.archive.org/web/20250727180440/https://docs.anthropic.com/en/docs/claude-code/sub-agents); [claude.com/blog/subagents-in-claude-code](https://claude.com/blog/subagents-in-claude-code), 2026-04-07, re-read by Research Bot; both checked 2026-12-09]
- **ChatDev (2023).** Removing roles caused the largest drop in the ablation: Quality 0.3953 → 0.2212, executability 0.88 → 0.58. The paper's role examples are "prefer GUI design" and "careful reviewer for bug detection", which read as remits. [checked: [arXiv 2307.07924v5](https://arxiv.org/abs/2307.07924), §4.2, Table 4; ACL 2024; checked 2026-12-09]
- **Yang et al. (2026-11).** In a Planner–Executor–Reviewer team, "Removing roles largely eliminates functional specialization without lowering first-pass accuracy". The authors conclude that roles "allocate decisions as well as work". [checked: [arXiv 2611.03931v1](https://arxiv.org/abs/2611.03931), abstract, 2026-11-02; re-read by Research Bot 2026-12-09]
- **MAST failure taxonomy.** The +9.4% ChatDev fix is described in one place as "improving agent role specifications". In another it is a workflow change "ensuring the CEO had the final say", which is about decision rights. [checked: [arXiv 2503.13657v3](https://arxiv.org/abs/2503.13657), §4 and introduction; checked 2026-12-09]
- **Kimi K2.5 Agent Swarm.** The `create_subagent` tool's `system_prompt` is "defining the agent's role, capabilities, and boundaries". [checked: [arXiv 2602.02276v2](https://arxiv.org/abs/2602.02276), Appendix E.8, 2026-08-07; checked 2026-12-09]
- **OpenAI's business-leader guide.** It asks four questions of every agent:
  - "Purpose: What job is this agent responsible for?"
  - "Scope: Which data, tools, and actions should it access?"
  - "Ownership: Who maintains and improves it over time?"
  - "Coordination: How will it interact with people, workflows, or other agents?"

  [checked: [OpenAI PDF](https://cdn.openai.com/business-guides-and-resources/a-business-leaders-guide-to-working-with-agents.pdf), pp. 17–20, undated; checked 2026-12-09]
- **Chinese practitioners draw the same line.** "人设回答'你是谁'，说明书回答'你做什么'。" [checked: [aistudy8](https://www.aistudy8.com/article/019fe6a4-43b9-7f13-9cbf-6bb5477b73e4), 2026-08-09; checked 2026-12-09] "只改变语气的，是角色扮演。改变决策路径的，才是接口。" [checked: [David Yin](https://davidyin.dev/writing/agent-roleplay-house-game/), 2026-06-08; checked 2026-12-09]

**A second split is by layer: the role lives at the human interface, and the engine is task-first.**
- yage.ai: "职业帽子老老实实待在接口层，它有自己的真用途，只是对模型的输出质量帮不上忙", because "帽子把人类的委派意图翻译成了系统配置". The page labels itself "100% AI generated". Its filename is dated 2026-08-18. [checked: [yage.ai](https://yage.ai/share/multi-agent-hats-layers-20260818.md), "帽子住在接口层"; re-read by Research Bot 2026-12-09]
- A 即刻 post reads Trae's "前端Agent/后端Agent" labels as "面向用户心智的设计" that gives users "掌控感和踏实感". Its claims about other products' internals are second-hand. [checked: [m.okjike.com](https://m.okjike.com/originalPosts/69a19dd79f3cd84f65d83170), 2026-02-27; checked 2026-12-09]

The editorial reading, which is ours: **an MBTI label is persona.** It earns its place by making agents legible to a person and by keeping each agent's trust separate. It does not earn its place by making the model smarter. [unverified: editorial synthesis]

## 5. Findings

### 5.1 Does a role help the human delegate? (C2) Partly

**Counter-evidence first.**

1. **People calibrate delegation per task and per person, not per agent.**
   - In a controlled study with OpenClaw (N=20), "participants calibrated trust per task rather than per agent". Irreversibility combined with external visibility drove trust withdrawal.
   - Individual differences explain about half the variance in delegation (ICC = .50, N=73).
   - Among 203 developers, autonomy varied more between people than between activities.

   [checked: [arXiv 2607.18257v2](https://arxiv.org/abs/2607.18257), abstract, VL/HCC 2026, re-read by Research Bot; [arXiv 2608.19551](https://arxiv.org/abs/2608.19551), HAI 2026; [arXiv 2611.10058](https://arxiv.org/abs/2611.10058), 2026-11-06; all checked 2026-12-09]

   None of these studies manipulated the agent's role, so they qualify C2 without refuting it.
2. **Calling an agent a "Delegate" does not make people delegate.** In a randomized study (N=243), participants preferred the higher-control Advisor (44%) over the Delegate (19%). Only the Delegate raised group outcomes. [checked: [arXiv 2602.12089v3](https://arxiv.org/abs/2602.12089), abstract, 2026-06-27; re-read by Research Bot 2026-12-09]
3. **Labels can backfire.**
   - Metaphors that signal high competence lowered intention to adopt (CSCW 2020, N=260).
   - A human-vs-AI label had no effect on cooperation (N=236).
   - Practitioners report the same. Lattice put "digital workers" on org charts on 2024-07-09 and dropped the plan on 2024-07-12.
   - Sreekanti and Gonzalez argue that job titles such as "AI SDR" over-promise.

   [checked: [arXiv 2008.02311](https://arxiv.org/abs/2008.02311); [arXiv 2601.20487](https://arxiv.org/abs/2601.20487); [Lattice](https://lattice.com/blog/leading-the-way-in-responsible-ai-employment); [frontierai.substack.com](https://frontierai.substack.com/p/ai-agents-shouldnt-have-a-job-title), 2026-04-02; all checked 2026-12-09]
4. **Memory did not build closeness. Repeated use did, and memory raised over-reliance.** Over 5 days (N=992), memory-based personalisation did not change closeness. It *lowered* advice uptake in session 1 (β=−0.34) and raised acceptance of plausible wrong suggestions (β=0.48). Closeness and uptake grew with sessions in every condition. This bears directly on the dossier's "context/memory → trust → delegation" chain. [checked: [arXiv 2609.20077v2](https://arxiv.org/html/2609.20077v2), §5, 2026-10-27; checked 2026-12-09]
5. **Anthropomorphism is not stable in Chinese data either.** Across six studies (N=1,128), text or imagined anthropomorphism raised willingness to cooperate through perceived warmth and competence. Appearance anthropomorphism lowered it: "外观拟人化会负向影响人智合作意愿". [checked: [心理学报 2026, 58(7):1254](https://journal.psych.ac.cn/xlxb/CN/Y2026/V58/I7/1254), DOI 10.3724/SP.J.1041.2026.1254, published 2026-07-25; checked 2026-12-09]
6. **Delegating by goal creates moral distance.** Across 13 studies with more than 8,000 participants, cheating rose when principals delegated through high-level goal setting. Machines complied with fully dishonest requests far more often than human agents did (93% vs 42% per the press release). Orchestrators delegate in exactly this goal-setting mode. [checked: [IDEAS abstract, Nature 646](https://ideas.repec.org/a/nat/nature/v646y2025i8083d10.1038_s41586-025-09505-x.html); [MPIB press release](https://www.mpib-berlin.mpg.de/press-releases/delegation); both checked 2026-12-09]

**Supporting evidence.**

7. **Distinct agent identities keep trust separate.**
   - Lopez, Watkins and Pak (Ergonomics 2022, N=82). With one assistant, a failing component lowered trust in *every* component. With four voiced assistants, "trust decreased for only the unreliable component". Use strategies did not change.
   - Per-agent avatars (DIS '26, N=124) gave clearer mental models qualitatively, with "no significant quantitative differences".

   This is the best academic support for giving each agent its own character in a multi-agent setup. [checked: [Lopez et al. PDF](https://blogs.clemson.edu/catlab/files/2023/08/Lopez-et-al.-2022-Enhancing-component-specific-trust-with-consumer-automated-systems-through-humanness-design.pdf), abstract; [KIT repository, DIS '26](https://publikationen.bibliothek.kit.edu/1000194255/183300795), abstract; both checked 2026-12-09]
8. **Anthropomorphism raises trust and delegation, but not calibration.**
   - Waytz et al. (2014): a car with a name, gender and voice was trusted more.
   - Luther et al.: survey N=1,007 and RCT N=397. Human-like cues increased prompting and adoption of AI text, and people underestimated the AI's contribution.
   - First-person hedging ("I'm not sure, but…") *reduced* over-reliance (FAccT 2024, N=404). A persona's "I" can be used to calibrate trust.

   [checked: [Waytz et al. proof](https://static1.squarespace.com/static/51e3f4ede4b053e5f0062efd/t/52d6957fe4b0a3af71bfa6e1/1389794687200/the-mind-in-the-machine.pdf), p.2; [Luther et al. via Sciety](https://sciety.org/articles/activity/10.31234/osf.io/nzxyu_v2); [arXiv 2405.00623](https://www.arxiv.org/abs/2405.00623); all checked 2026-12-09]
9. **The vendor and practitioner case is the role as container for memory and attention.**
   - 硅星人Pro on Grok Bot: "用户看见这些熟悉的同事，就比较容易想到，怎么分配任务". [checked: [woshipm.com/ai/6488966.html](https://www.woshipm.com/ai/6488966.html), 2026-11-04; re-read by Research Bot 2026-12-09]
   - 李继刚: "用 ChatGPT 时…中间唯一不断的是我自己。我就是最大的「记忆池」…用 Bot 时，连续性沉淀到了一个个 Bot 身上". [checked: [即刻](https://m.okjike.com/originalPosts/6af2a05d38389f5993a933e1), 2026-11-10; checked 2026-12-09]
   - 许涵之: "我们记住一个角色、记住一个人是干什么的，比记住他在干哪些活容易得多". [checked: [即刻](https://m.okjike.com/originalPosts/6af001d9b8cb8d00ddfbd298), 2026-11-08; checked 2026-12-09]
   - Maggie Appleton on Gas Town: "Gas Town's hierarchical approach solves both a coordination and attention problem". [checked: [maggieappleton.com/gastown](https://maggieappleton.com/gastown), undated; HN discussion 2026-01-23; checked 2026-12-09]

   This is all opinion or design rationale, with no measurement. In both languages, the support for C2 is about *attention and memory*, not trust in a persona.

**Gap.** No controlled study we found varies an LLM agent's role or persona and then measures how much, or what, people delegate. That is the one test that would settle Tony's claim. The 2026-12-02 dossier also searched for it and did not find one.

### 5.2 Does delegation evolve into orchestration? (C4) Yes as a trajectory, not as "natural"

| Date | Event | What happened to roles | Source |
| --- | --- | --- | --- |
| 2023-03 to 2023-08 | CAMEL "role-playing", ChatDev "virtual software company", MetaGPT "Code = SOP(Team)" | Fixed roles are the design | [arXiv 2303.17760](https://arxiv.org/abs/2303.17760), [2307.07924](https://arxiv.org/abs/2307.07924), [2308.00352](https://arxiv.org/abs/2308.00352) |
| 2024-12-19 | Anthropic "Building effective agents": orchestrator-workers | No personas; work is split into tasks | [anthropic.com](https://www.anthropic.com/engineering/building-effective-agents) |
| 2025-06-12 | Cognition, "Don't Build Multi-Agents" | Against multi-agent | [cognition.com](https://cognition.com/blog/dont-build-multi-agents) |
| 2025-07-24 to 2025-07-30 | Claude Code sub-agents ship as "pre-configured AI personalities"; role collections reach 43k, 27k and 12k stars | Role-first adoption by users | [archive snapshot](https://web.archive.org/web/20250727180440/https://docs.anthropic.com/en/docs/claude-code/sub-agents); `gh api` star counts |
| 2025-07-31 | Manus Wide Research: "与传统的基于预定义角色…不同" | Rejects predefined roles | [manus.im/zh-cn](https://manus.im/zh-cn/blog/introducing-wide-research) |
| 2026-01-07 | ChatDev 2.0: "a zero-code multi-agent orchestration platform" | Lab moves from roles to orchestration | [ChatDev README](https://raw.githubusercontent.com/OpenBMB/ChatDev/main/README.md) |
| 2026-01-27 | Kimi Agent Swarm: "无需预定义角色或手工设计工作流程" | Orchestrator writes the roles | [kimi.com help](https://www.kimi.com/zh-cn/help/agent/agent-swarm) |
| 2026-02-05 | Claude Code agent teams and OpenAI Frontier ship on the same day | "Manage a team" goes mainstream | [code.claude.com](https://code.claude.com/docs/en/agent-teams); [openai.com](https://openai.com/index/introducing-openai-frontier/) |
| 2026-02-28 | DeerFlow 2.0 replaces a five-role pipeline with sub-agents and skills | Roles replaced by skills | [deer-flow README](https://cdn.jsdelivr.net/gh/bytedance/deer-flow@main/README.md) |
| 2026-04-22 | Cognition: "10 months ago, I wrote Don't Build Multi-Agents…"; the pattern is now "a manager splits work, children execute" | Public reversal; functional manager role | [cognition.com](https://cognition.com/blog/multi-agents-working) (re-read by Research Bot) |
| 2026-08-11 to 2026-09-03 | Grok Bot launch and design note: roles, then a "Chief of Staff Bot" | Role-first at the interface | [grok.com](https://grok.com/news/designing-grok-bot) (re-read by Research Bot) |
| 2026-11-04 | Grok Bot internal users built "五到十个 Bot", then promoted the best one to "领导". "这种安排最初是用户自己摸索出来的". | Users invented the orchestrator | [woshipm.com](https://www.woshipm.com/ai/6488966.html) (re-read by Research Bot) |
| 2026-11-17 | Devin Bots: "teammates that own your goals and lead teams of Devins" | The manager agent is the product | [devin.ai](https://devin.ai/blog/introducing-devin-bots) |
| 2026-11-19 | Orca Bots (Beta) | Named bots with a purpose plus isolated worker worktrees | `research/mbti-facts.md:57`, `:60` |

All rows were checked 2026-12-09, except the Orca row, which was checked 2026-12-02 in the earlier dossier.

**What the timeline supports.**
- One delegated agent → several agents → a lead agent or a human manager is a real path, dated in labs, products and user stories.
- The 硅星人Pro report is the cleanest example of Tony's arc: roles first, then delegation, then a user-invented orchestrator. It is one vendor anecdote, retold second-hand.
- The human-side academic evidence agrees. In 2026 studies of coding-agent users (N=19), developers' role "shifts from direct implementation toward coordination and oversight". They split supervision into functional roles, for example "Claude prepares a plan … Codex does the review". [checked: [arXiv 2609.24234v1](https://arxiv.org/html/2609.24234v1), §1, §7.2, 2026-09-21; checked 2026-12-09]
- Design practitioners (N=12) "initially attempted autonomous team operations" but ended up "directly orchestrat[ing] agents". [checked: [arXiv 2601.13865](https://arxiv.org/abs/2601.13865), 2026-01-20; checked 2026-12-09]

**Why "naturally" is too strong.**
- **The models do not orchestrate by themselves.** Kimi's report names "serial collapse", "a local optimum where the orchestrator defaults to single-agent execution", and adds an extra reward to counter it. [checked: [arXiv 2602.02276v2](https://arxiv.org/abs/2602.02276), §3 PARL reward; checked 2026-12-09] A 少数派 author relays second-hand that a neutral-prompt DeepSeek session "在 5 轮测试里，一次都没主动叫过子代理". [checked: [sspai.com/post/118524](https://sspai.com/post/118524), 2026-11-05; checked 2026-12-09]
- **The human's limits supply the pull.**
  - 63% of 203 developers rated at least half of the supervision activities very or extremely mentally demanding. [checked: [arXiv 2611.10058v1](https://arxiv.org/html/2611.10058v1), §4.1; checked 2026-12-09]
  - 卡兹克: "哪怕给你3000个智商极高的Agent，你真正能够利用起来的，可能依旧只有三五个". [checked: [x.com/Khazix0918/status/2127977232861974939](https://x.com/Khazix0918/status/2127977232861974939), 2026-12-02, 176,716 views at read; checked 2026-12-09]
  - 工业聚 explains the "Super Agent" by "人类管不来这么多 sessions". [checked: [nitter mirror](https://nitter.gq/guyingjie129), post dated 2026-12-06; X status id not resolved; checked 2026-12-09]
- **Vendors supply the push.** Ars Technica on the 2026-02-05 launches: "no independent evaluation has confirmed that these multi-agent tools reliably outperform a single developer working alone." [checked: [arstechnica.com](https://arstechnica.com/information-technology/2026/02/ai-companies-want-you-to-stop-chatting-with-bots-and-start-managing-them/), 2026-02-05; checked 2026-12-09]
- **The order differs by layer.**
  - Knowledge-work products and Chinese "AI 员工" content start from roles: Grok Bot, Coze, the 2025-07-28 B站 video "如何用 Claude Code 组建个 AI Agent 员工团队".
  - Coding and research engines start from tasks and context, and add roles with the orchestrator: Yegge, OpenAI's guide ("maximize a single agent's capabilities first"), Anthropic, Kimi, Manus.

  [checked: [OpenAI practical guide PDF](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), pp. 13–15, 2025-04-07; B站 BV14e8JzdEgH via public view API; both checked 2026-12-09]

### 5.3 Does a role make the model better? (C1) Not for accuracy

- **Personas in system prompts.** Zheng et al. tested 162 roles on 4 model families and 2,410 questions. Personas had "no or small negative effects", and the effect of each persona "can be largely random". [checked: [arXiv 2311.10054v3](https://arxiv.org/abs/2311.10054), abstract, Findings of EMNLP 2024; checked 2026-12-09]
- **The same holds on 2025 frontier models.** Expert personas "had no significant impact on performance (with the exception of the Gemini 2.0 Flash model)". Low-knowledge personas were "generally harmful". The body of this report could not be parsed, so its model list and effect sizes are unverified. [checked: [arXiv 2512.05858v1](https://arxiv.org/abs/2512.05858), abstract, 2025-12-05; checked 2026-12-09]
- **Irrelevant persona details can cost almost 30 percentage points** (9 LLMs, 27 tasks). [checked: [arXiv 2508.19764](https://arxiv.org/abs/2508.19764), abstract, EMNLP 2025; checked 2026-12-09]
- **The best-known positive result works as a reasoning trigger.** Role-play prompting raised ChatGPT on AQuA from 53.5% to 63.8%, and the authors call it "a more effective trigger for the CoT process". [checked: [arXiv 2308.07702v2](https://arxiv.org/abs/2308.07702), abstract, NAACL 2024; checked 2026-12-09]
- **Side effects.**
  - Persona assignment surfaced bias in "80% of our personas" on ChatGPT-3.5 (ICLR 2024).
  - Personas drift over long dialogues (EACL 2026).
  - Post-training "only loosely tethers" models to the Assistant persona (Anthropic, 2026-01).

  [checked: [arXiv 2311.04892](https://arxiv.org/abs/2311.04892); [arXiv 2512.12775](https://arxiv.org/abs/2512.12775); [arXiv 2601.10387](https://arxiv.org/abs/2601.10387); all checked 2026-12-09]
- **A vendor caveat.** Anthropic's prompting docs still say "Setting a role in the system prompt focuses Claude's behavior and tone". This is vendor guidance about tone, consistent with the results above. [checked: [platform.claude.com prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), "Give Claude a role", undated; checked 2026-12-09]
- **Chinese practitioners have moved the same way.** In 2025-01, 李继刚 taught "分配角色" as the first of three moves: "只要说'你是一个什么家', 输出就明显好于没说这句话". By 2026-11 he described roles as product units that hold memory (see 5.1, item 9). [checked: [aieii.com](https://aieii.com/posts/2025-01-19-lijigang-prompt-tao/), 2025-01-19; checked 2026-12-09]

### 5.4 Roles as division of labour (C3) and the alternatives (C5)

- **Role-team gains shrink as models improve, and they cost a lot.**
  - MetaGPT on HumanEval: single agent 67.0% vs multi-agent 87.7% with ChatGPT; 90.2% vs 93.2% with Gemini-2.0-Flash.
  - Multi-agent systems use "4–220× more input (prefill) tokens".

  [checked: [arXiv 2505.18286v1](https://arxiv.org/abs/2505.18286), Table 2, 2025-05-23; re-read by Research Bot 2026-12-09]
- **Multi-agent benefit depends on task structure.** Across 260 configurations, the range runs from +80.8% to −70.0%, with negative returns once a single agent scores above about 45%. The agents differ "only in scale and role prompts". [checked: [arXiv 2512.08296v3](https://arxiv.org/abs/2512.08296), abstract and results, 2026-04-08; re-read by Research Bot 2026-12-09]
- **Anthropic's own role test.** Prescriptive-role and "CEO hierarchy" prompts "did not make much difference". Agents "stumble … in treating each other as more like distinct, long-lived peers". [checked: [anthropic.com/research/multiagent-systems](https://www.anthropic.com/research/multiagent-systems), "Measuring coordination", 2026-08-13; re-read by Research Bot 2026-12-09]
- **Production costs.** Anthropic's research system beat single-agent Opus 4 "by 90.2%" on an internal eval and used "about 15× more tokens than chats". [checked: [anthropic.com](https://www.anthropic.com/engineering/multi-agent-research-system), 2025-06-13; checked 2026-12-09] A Chinese practitioner's local comparison found 3 sub-agents "慢 54%、花费是单 agent 的 2.2 倍" with the same findings (n=2 per arm). [checked: [juejin.cn/post/7699477642869571634](https://juejin.cn/post/7699477642869571634), 2026-10-22; checked 2026-12-09]
- **"Context, not roles."**
  - Dex Horthy: "Sub[ag]ents are not for anthropomorphizing roles. They are for controlling context." (705,996 views at read) [checked: [YouTube](https://www.youtube.com/watch?v=rmvDxxNubIg), 2025-12-02; checked 2026-12-09]
  - Thoughtworks Radar: "Most people first use subagents to run tasks in parallel or form a role-based team". It advises keeping tasks that need the same understanding in one agent. [checked: [thoughtworks.com](https://www.thoughtworks.com/radar/techniques/subagents-for-better-context-management), Vol. 35, 2026-11-04; checked 2026-12-09]
  - A WeChat architecture column: "是从第一层就按'岗位'在拆，而不是按'上下文边界'在拆". [checked: [mp.weixin.qq.com](https://mp.weixin.qq.com/s/LNkT_xRhdh2iCxBQcVKpUQ), 2026-04-27; checked 2026-12-09]
  - V2EX: "多智能体推荐的是按上下文划分，而不是然找角色划分". [checked: [v2ex.com/t/1202502](https://www.v2ex.com/t/1202502), 69 replies, 2026-03-31; checked 2026-12-09]
- **Skills instead of role agents.** Anthropic's "build skills, not agents" talk: "The agent underneath is actually more universal than we thought" (1,627,138 views at read). A skill-based single agent matched multi-agent accuracy with 54% fewer tokens, until the skill library grew too large. [checked: [YouTube](https://www.youtube.com/watch?v=CEvIs9y1uog), 2025-12-08; [arXiv 2601.04748](https://arxiv.org/abs/2601.04748), abstract; both checked 2026-12-09]
- **Roles generated at runtime.** Examples:
  - Kimi Swarm: "dynamically instantiated rather than pre-defined"
  - AOrchestra: "a flexible abstraction unit rather than a predefined, fixed role"
  - Puppeteer (NeurIPS 2025)
  - "Drop the Hierarchy and Roles": 5,006 self-invented role names; rigid structure wins only below a capability threshold

  Kimi's Table 6 also shows that context management alone recovers most of the swarm's BrowseComp gain: single agent 60.6, with context management 74.9, swarm 78.4. [checked: [arXiv 2602.02276v2](https://arxiv.org/abs/2602.02276), Table 6; [arXiv 2602.03786](https://arxiv.org/abs/2602.03786), §1; [arXiv 2505.19591](https://arxiv.org/abs/2505.19591); [arXiv 2603.28990](https://arxiv.org/abs/2603.28990); all checked 2026-12-09]
- **Where roles still pay.**
  - Separation of duties. MiniMax keeps Leader/Worker/Verifier because a single agent is "inevitably both the judge and the contestant". [checked: [minimax.io blog](https://www.minimax.io/blog/minimax-agent-team-long-running-1779893953), 2026-05-27; checked 2026-12-09]
  - Auditability as a story. The "三省六部" Edict repo had 17,165 stars at read. [checked: `gh api repos/cft0808/edict`, 2026-12-08 ~18:11 UTC]
  - Some practitioners report quality gains: a 7-role loop beat a bare model in 74% of pairwise judgements at 8.1× cost (tiny sample, LLM judge). [checked: [GitHub README](https://github.com/Anhet-xuerui/xhs-note-generator), "五次重复"; checked 2026-12-09]

### 5.5 Theory (C6)

- **Role is inside delegation.** DeepMind defines delegation to include "clear specifications regarding roles and boundaries" and treats orchestration as recursive delegation. It also lists as open "how many AI agents a human expert can reliably oversee without excessive fatigue". [checked: [arXiv 2602.11865](https://arxiv.org/html/2602.11865), §2.1, §2.3, §4.2; checked 2026-12-09]
- **The step from delegation to orchestration is a change in the *user's* role.** Feng et al. define "five levels of escalating agent autonomy, characterized by the roles a user can take": operator, collaborator, consultant, approver, observer. [checked: [arXiv 2506.12469v2](https://arxiv.org/html/2506.12469v2), abstract, 2025-07-28; checked 2026-12-09] Practitioner vocabulary for the same shift:
  - English: "conductor → orchestrator" (Osmani), "agent boss" (Microsoft), "reinventing management" (Mollick)
  - Chinese: "从执行者到管理者", 宝玉's "带一队 Agent 的管理者", 卡兹克's "AI管理学"

  [checked: [addyosmani.com](https://addyosmani.com/blog/future-agentic-coding/); [oneusefulthing.org](https://www.oneusefulthing.org/p/management-as-ai-superpower), 2026-01-27; [x.com/dotey/status/2108559188725043473](https://x.com/dotey/status/2108559188725043473), 2026-10-09; all checked 2026-12-09]
- **Supervisory-control theory predicts a ceiling on span of control.** Fan-out = activity time / interaction time (Olsen and Wood, CHI 2004). The work implies that a clear remit raises how long an agent can be left alone, which may be the strongest theoretical case for roles. [checked: [CHI 2004 PDF](https://hci.rwth-aachen.de/materials/conferences/CHI2004/1p231.pdf), pp. 231–232; checked 2026-12-09]
- **Chinese academic framing already has Tony's agent-centric vs workflow-centric axis.** "当前,多模型协作的范式主要分为基于角色扮演的协作和流程驱动的协作。" [checked: [计算机学报 2025, 48(11)](http://cjc.ict.ac.cn/online/onlinepaper/wjh-20251114102957.pdf), §2; checked 2026-12-09] Fudan's survey splits cooperation by whether it "涉及角色分工" into 无序 vs 有序合作. [checked: [中国科学:信息科学 2026, 56(2)](http://scis.scichina.com/cn/2026/SSI-2025-0532.pdf); checked 2026-12-09]

## 6. Where the four source groups differ

- **English academic.** Skeptical about persona effects on the model. On the human side, roles help mainly through per-agent trust and supervision structure. Many 2026 items are preprints without peer review.
- **English social and vendor.** Strongest on the C4 trajectory, with dated launches and Cognition's public reversal. Expert practitioners say "context, not roles", while many users reach for role teams first.
- **Chinese academic.** Chinese labs pioneered role teams (ChatDev, MetaGPT, AgentVerse) and then led the move to runtime roles and orchestration platforms. CNKI could not be reached, so this lane rests on arXiv and open journal sites.
- **Chinese social.** Strongest support for role-for-the-human, through 记忆池, remembering who does what, and 派活 by @-mentioning a role. Equally loud skepticism on V2EX ("AI 话剧社", "徒增消耗"). 卡兹克's 2026-12-02 essay frames orchestration around problem definition, decomposition and verification. Roles do not appear in its list of management skills.

## 7. What the evidence supports saying (claim boundaries for the piece)

**Supported.** This is a research boundary, not final copy. A role is how a person starts to delegate: it names the remit, keeps memory in one place, and says who answers for what. Once you hold several roles, coordinating them becomes the job, first yours and then a lead agent's. The role works on the person more than on the model. As orchestration matures, the orchestrator increasingly writes the roles itself.

**Not supported, so avoid it as a factual claim:**
- That giving an agent a persona or MBTI type makes it better at the task. This is contradicted (§5.3). It is fine as a joke when the factual baseline is stated beside it, per `AGENTS.md` "Evidence rules".
- That delegation evolves into orchestration *naturally*. Say instead that people's attention runs out and vendors are pushing it. Multi-agent setups can lose up to 70% on sequential tasks and cost several times the tokens.
- That role is *the* starting point for everyone. People calibrate per task and per person, and in coding and research engines roles arrive with the orchestrator.

**A Grok Bot or Orca example the evidence fits.** The 硅星人Pro story: users built 5–10 role bots, promoted one to leader, and the product followed. It shows role → delegation → user-invented orchestration. It is a vendor anecdote, so present it as "reported by", not as a measured pattern.

## 8. Unknown

- **Role manipulation → delegation outcome.** Searched and not found. We found no controlled study that varies an LLM agent's role or persona and measures how much or what people delegate. The closest studies vary modality (Advisor, Coach, Delegate), voice or avatar.
- **Span of control for LLM agents.** Searched and not found. No measured number exists; DeepMind lists it as open.
- **CNKI.** Could not access: SSL errors and HTTP 422. Baidu Xueshu redirected to a verification page. Wanfang was not tried.
- **小红书 note bodies.** Could not access without login; profile pages only. B站 subtitles and comments were not read. 知乎 Q&A answers and vote counts were not reached.
- **X search.** Not available without login. Not located: some originals, including Walden Yan's June 2025 thread, 李继刚's 产品原子 X post and 工业聚's 2026-12-06 status id.
- **The Wharton persona report body (arXiv 2512.05858).** Could not access: the PDF did not parse. Only abstract-level claims are used.
- **Which change produced MAST's +9.4%,** role wording or CEO decision rights. Not resolved; Appendix H was not read.
- **Human Factors 2026 "teammate" label study.** Snippet only, so it is not used as a finding.
- **Grok Bot's "promote to leader" story.** It has one upstream: xAI's product lead, retold by 硅星人Pro. The xAI design note confirms the Chief of Staff pattern, but not the order in which users arrived at it.

## 9. Open checks

`review: yes`. Claims for an independent check:
1. The persona vs remit reading of ChatDev Table 4, MAST's +9.4% fix and Yang et al. 2026-11. This reading carries §4.
2. The C4 order claim. Sources conflict: in Grok Bot and the 硅星人Pro story roles come first, while in Yegge, OpenAI and Anthropic tasks come first and roles arrive with the orchestrator. Is "the order differs by layer" a fair reconciliation?
3. The Grok Bot user-promotion anecdote rests on one vendor upstream.
