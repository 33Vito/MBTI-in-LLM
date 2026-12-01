# Piece Design Specification — MBTI-in-LLM (`MBTI-T2`)

- **Artifact ID:** `design/piece-design.md` (`MBTI-T2`, v1.4, 2026-12-02 — addresses Critic Round 1 `msg_2021620945a1` [superseding `msg_f4f9ece19498`]: Tony quote placeholder + §0 confirmation ask, §4.2 thesis/Luther fence split, Open Q2 retarget to §4.2/§4.3, mispointed locator fixes)
- **Owner:** Design Bot (owns `design/`)
- **Upstream Dossier:** `research/mbti-facts.md` (`MBTI-T1`, checked 2026-12-02) and `sources/critic-x-notes-2026-12-02.md` (`MBTI-X1`, collected 2026-12-02)
- **Delivery Target:** Single-file HTML (`index.html`, zero external build or network dependency required; Coding Bot owns implementation; per Chief Bot handoff `msg_9f4d83fc3d1c`, reversible)
- **Language Policy:** File structure and engineering specs in English; published UI and editorial copy in Simplified Chinese, identifiers/URLs/versions verbatim (`AGENTS.md:58-59`).
- **Evidence Convention:** Every factual statement carries a `[checked: ...]` locator traced to T1/X1, or `[unverified]`. Humor that goes beyond verified community sources is explicitly marked `我们的玩梗` (our joke), never fact (`AGENTS.md:46-50`).

---

## 0. Open Questions for `@Chief Bot` / Tony

All items below carry a recommended default so Coding Bot is not blocked if unanswered before implementation:

1. **Title & subtitle lock:** Confirm whether the piece's top title should lean playful-editorial (**推荐默认：`给 AI 贴 MBTI 之后：从像素工位图鉴到三种多智能体编排`**) or punchier/shorter (**备选：`AI 也有工位性格？四个模型壳子、拟人化与编排范式`**).
2. **Essay prose ownership (Parts 2 & 3):** This spec provides the complete section outline, Chinese headings, one-line theses, pull-quote slots, and Part 3 diagram copy. Confirm whether Coding Bot drafts full Chinese body paragraphs from this outline + T1/X1 dossiers, or whether a dedicated editorial pass lands first. *(Recommended default: Coding Bot renders full body prose tightly constrained to §4.2/§4.3's theses and T1/X1 locators, then Critic Bot verifies.)*
3. **Interactive source drawer depth:** Should each character card include a collapsed `<details>` evidence drawer citing the exact T1 sample counts & counterexamples (e.g., AgentTune Astra vs. Sol split, `@MaraCakeHotSale` ENFJ counterexample)? *(Recommended default: **Yes** — keeps the card face crisp and funny while making the factual baseline inspectable in one click.)*
4. **Confirm Tony's Grok-bot quote + OK to use (BLOCKS verbatim publication):** Candidate quote text *(PENDING TONY CONFIRMATION — snapshot exists in Chief Bot's local scratch `~/.hermes/cache/scratch/my-session-100.json`, not independently reproducible via live `orca agent read` / search for other agents)*:
   > `「我个人用了Grok Bot后发现自己可以更容易想到哪些事情可以交给AI做，相比只有一个全能的AI的时候那种无从下手的感觉」`
   Please confirm (a) this wording is accurate and OK to publish verbatim in Part 2.2, and (b) optionally whether Tony wants a concrete example of one of his own Grok Bot roles (e.g., from his 2026-10-24 setup notes) added beside it. *(Recommended default until Tony confirms: render the placeholder `[缺 Tony 亲历引语 — 待 Tony 本人确认]` in Part 2.2 rather than publishing the unconfirmed quote.)*

---

## 1. Strategic Framing & Visual Differentiation

Online discourse has already published plain model-to-MBTI tables (`@yuxiangseven`, 2026-11-30) and nostalgia QQ-style agent personality cards (`@JasonChen51`, 2026-11-30) [checked: `sources/critic-x-notes-2026-12-02.md:53-69`, 2026-12-02]. Re-publishing four static MBTI badges would retread existing memes.

**Our visual & editorial differentiator:**
1. **Split the character in two:** Every card visibly separates **模型底色 (Model Temperament)** from **壳子装备 (Harness Gear)** — illustrating on sight that felt "personality" is heavily shaped by operating context (Moné Note [checked: `research/mbti-facts.md:35`, 2026-12-02]) and harness lock-in (`@Yuchenj_UW` [checked: `sources/critic-x-notes-2026-12-02.md:98-105`, 2026-12-02]).
2. **Make epistemological honesty part of the aesthetic:** Cards look like tactile pixel-RPG workstation inventory cards, stamped with two distinct label types — a crisp rectangular **实测 / 社区标签** badge vs. a tilted dashed **我们的玩梗** sticker — so readers immediately feel the wit *and* trust the facts.
3. **Earn the tonal shift:** Part 1 opens with saturated, chunky pixel-card energy (2×2 grid); Part 2 narrows into a calm, warm-paper editorial essay explaining *why* that cartoon framing unlocks delegation; Part 3 expands into a clean architectural comparison diagram showing *when* named agents beat specs or workflows — and where humans still have to say yes.

---

## 2. Four Character Cards (Opener Spec)

### 2.0 Opener Deck Caption (Published Simplified Chinese Copy — Visible Above Cards)

Per X1 constraint (1) (`sources/critic-x-notes-2026-12-02.md:53-78`, `msg_e1f771d5c256`), render this visible deck caption directly under the hero title so readers know immediately that MBTI-on-models is circulating community fan-casting, not our invention or a factory default:

> `注：给主流模型贴 MBTI 早已是社区里流传的二创热梗（连「Grok Bot 出厂 ENFJ」都有截图段子）。下面四张工位卡不装「独家定性」——实测标签标明来源强弱，纯属我们接茬的标为「我们的玩梗」，并把「模型底色」和「壳子装备」拆开呈现。` [checked: `sources/critic-x-notes-2026-12-02.md:53-78`; `research/mbti-facts.md:16-23`, 2026-12-02]

### 2.1 Card Copy Arena Record (Pipeline Steps A–E)

Per `AGENTS.md:25-39` and MBTI-T2 requirement 4, card one-liners and microcopy went through a two-candidate arena before hand-grafting.

#### Frame Rubric (defined before fan-out)
1. **Factual Baseline Integrity (Pass/Fail Gate — 30%):** Humor ≥ baseline accuracy. Zero invented capabilities, zero unverified default MBTI claims (e.g., never claiming Grok Bot defaults to ENTP or Antigravity has community MBTI reports), explicit separation of model vs. harness.
2. **Instant Recognition (25%):** A Chinese developer/AI reader smiles within 3 seconds because the line captures a real, lived quirk rather than generic horoscope filler.
3. **Sympathetic Wit (20%):** Inspired by Shadow16 [checked: `research/mbti-facts.md:45`], pairs the quirk with affection for why you still put them on your team.
4. **Card-Ready Rhythm (15%):** Tight microcopy (nickname ≤ 10 Chinese chars, one-liner ≤ 32 chars, badges ≤ 14 chars) that fits a 2×2 desktop / 1-col mobile card cleanly.
5. **Bridge to Part 2 (10%):** Primes the thesis that role boundaries + harnesses make delegation easier than a blank omnipotent chat.

#### Fan-Out Summary (Candidates saw T1/X1 facts only, not the rubric)
- **Candidate A (RPG Character Sheet / 职场工位图鉴 voice):**
  - Nicknames: `人设现配的排班组长` / `脚不沾地的点子王` / `审美洁癖架构师` / `只认接口的冷面工兵`.
  - Standout lines: Gemini pun `脚不沾地` (double meaning on *Antigravity* + carelessness); Claude `偶尔收尾不如开头体面`; Codex `闲聊能把天聊死，把接口和验收标准拍桌上，就能安静严谨干完。`
  - Rejected alternatives noted: rejected Grok "出厂 ENFJ 妈系管家" (weak X meme), rejected Gemini "旧 CLI 全面退场" (enterprise/paid API continues), rejected Claude "烂尾王" (too harsh), rejected Codex "哑巴焊工" (mean + ignores Sol/ChatGPT INTJ split).
- **Candidate B (Observant Tech Columnist / 毒舌老友 voice):**
  - Nicknames: `自选人格的嘴炮搭子` / `嘴甜手滑的灵感精` / `有骨气的精致审美控` / `死磕接口的寡言工匠`.
  - Standout lines: Grok `测人格像爱抬杠的辩手，拉进工位却肯照你剧本记事、跑例行、摇队友。`; Gemini `测试单写霸总，一聊就飙八百字热心脑洞`; Codex `把ISTJ演到骨子里` + `水话仅7极省流`.
  - Rejected alternatives noted: rejected forcing Grok Bot into a coding-tool comparison (coding is Grok Build), rejected hiding ENFP as community consensus, rejected "精致主义烂尾大师".

#### Cross-Judge & Pick/Graft Decision
| Criterion | Candidate A | Candidate B | Winner & Notes |
| --- | --- | --- | --- |
| 1. Factual Baseline (30%) | Pass (9/10) | Pass (9/10) | Tie — both caught Grok Build split, enterprise Gemini CLI retention, Astra/Sol split. Both put ENFP ahead of INTJ on Gemini's primary badge; fixed in synthesis. |
| 2. Instant Recognition (25%) | 9/10 | 9/10 | Tie — A wins on nicknames (`脚不沾地的点子王`, `只认接口的冷面工兵`); B wins on Grok's contrast arc & Gemini's "问卷霸总 vs 聊天话痨". |
| 3. Sympathetic Wit (20%) | 8.5/10 | 9/10 | B slightly warmer; A's `偶尔收尾不如开头体面` is sharpest single joke. |
| 4. Card Rhythm (15%) | 9.5/10 | 8/10 | A much tighter for pixel card layouts; B's strength/weak-spot lines overflow budget. |
| 5. Bridge to Part 2 (10%) | 8/10 | 9.5/10 | B's Grok one-liner directly foreshadows Part 2's delegation thesis. |

- **Base Picked:** **Candidate A** (superior card rhythm, iconic workstation-RPG epithets, tighter visual density).
- **Hand-Grafted from Candidate B:** (1) Grok's "chat debater vs. in-seat teammate" one-liner arc; (2) Gemini's "问卷高冷 INTJ vs 开口八百字" contrast; (3) Codex's "水词仅 7" punchline.
- **Editorial Fix Applied to Both:** On Gemini, restore T1's strongest community label (**INTJ**, 3 sources) as the official MBTI badge and place **ENFP** strictly inside the tilted `我们的玩梗` sticker so the hierarchy of fact vs. joke is unmistakable.

---

### 2.2 Card 1 — Grok + Grok Bot

- **Card Nickname (Chinese):** `人设现配的排班组长`
- **Featured MBTI Label (from T1):** **`ENTP`** — Strength tag: `社区标签 · Chat 3源 / Bot 默认 0 源`
  - *Factual grounding:* Chat ENTP appears in 3 distinct sources (two affiliated author impressions + two independent prompted reports, one ENTP-A); AgentTune's Grok 4.7 fresh chat returned 23/50 INTJ, 12/50 ISTJ, 15/50 tied; **Grok Bot and Grok Build TUI defaults have 0 verified sources** [checked: `research/mbti-facts.md:20, 25`, 2026-12-02].
  - *Counterexample & joke boundary:* A Tokyo Hackathon user *assigned* ENTP, ENFP, ISTJ, and ESTP roles to Grok Bots (1 weak creator example each) [checked: `research/mbti-facts.md:20, 31`], and one X screenshot joked Grok Bot's factory default is `ENFJ` (1 weak source, circulating meme) [checked: `sources/critic-x-notes-2026-12-02.md:71-78`].
- **Playful Stamp (`我们的玩梗`):** `我们的玩梗：人设靠你现贴牌`
- **Joke Premise (Final Chinese One-Liner):**
  > `单聊像爱抬杠的辩手，拉进工位却肯照剧本记事、跑例行、摇队友。`
  *(Sympathetic reading: sharp tongue in chat, surprisingly dutiful dispatcher once given a seat and a remit.)*
- **Visible Traits (Separate Badges):**
  - **模型底色 (`Grok`):** `嘴碎爱接茬 · 冷测偏理性` *(Chat ENTP impression vs. AgentTune fresh-chat INTJ/ISTJ split)* [checked: `research/mbti-facts.md:20, 25`]
  - **壳子装备 (`Grok Bot`):** `常驻工位 · 角色记忆与派单` *(Grok Bot handles knowledge work with bot-level memory/routines & cross-bot handoff; coding lives in the separate Grok Build TUI)* [checked: `research/mbti-facts.md:31, 55, 60`]
- **Strength / Weak Spot Footer (Mind2Act pattern):**
  - **长板：** `记人设跑例行，还会跨组摇人` [checked: `research/mbti-facts.md:55, 60, 72`]
  - **短板：** `出厂性格成谜，写码另切 Build` [checked: `research/mbti-facts.md:20, 31`]
- **Collapsible Evidence Drawer Copy (`证据与反例`):**
  > 社区 3 组来源把 Grok Chat 标为 ENTP，但 Grok Bot 默认性格尚无实测样本（X 上甚至流传过「出厂 ENFJ」的截图段子）；东京黑客松案例里，ENTP/ISTJ 等人设是作者按岗位主动分配的。另：2026-11-30 官方命名中，知识工作由 Grok Bot 承担，编码另属 Grok Build TUI。 [checked: `research/mbti-facts.md:20, 25, 31`; `sources/critic-x-notes-2026-12-02.md:71-78`]

---

### 2.3 Card 2 — Gemini + Antigravity

- **Card Nickname (Chinese):** `脚不沾地的点子王`
- **Featured MBTI Label (from T1):** **`INTJ`** — Strength tag: `社区标签 · Chat 3源 / Antigravity 0 源`
  - *Factual grounding:* Chat or unspecified Gemini INTJ appears in 3 distinct sources (けー, Reddit OP, Huang's Gemini 3.1 Pro test); ENTJ appears in 2 independent reports across Reddit & AI Studio (Gemini 2.5 Pro screenshot); ENTP (1 weak + `@yuxiangseven` X table) and INFJ (1 weak) also appear; **Antigravity and Gemini CLI have 0 verified community MBTI reports** [checked: `research/mbti-facts.md:21`; `sources/critic-x-notes-2026-12-02.md:53-60`, 2026-12-02].
- **Playful Stamp (`我们的玩梗`):** `我们的玩梗：体感 ENFP` *(Explicitly marked as our joke per T1 editorial casting [unverified]; contrasts questionnaire INTJ with live conversational vibe)* [checked: `research/mbti-facts.md:37`]
- **Joke Premise (Final Chinese One-Liner):**
  > `问卷测出高冷 INTJ，一开口狂飙八百字脑洞；点子管够，落地偶尔飘。`
  *(Sympathetic reading: warmest brainstormer in the room — just give it guardrails before shipping.)*
- **Visible Traits (Separate Badges):**
  - **模型底色 (`Gemini`):** `创意话痨 · 表达92主见35` *(AA-PersonalityBench 2026-12-01: Gemini 4 Neon expressiveness 92, informativeness 88, conviction 35, slop 70, ~800 words vs. 446 median [checked: `sources/critic-x-notes-2026-12-02.md:84-85`]; Khazix praised communication/creativity, knocked carelessness [checked: `research/mbti-facts.md:34`])*
  - **壳子装备 (`Antigravity`):** `接棒个人 CLI · 口碑尚在磨合` *(Google announced Antigravity CLI 2026-05-19, transitioning individual/free/Pro/Ultra Gemini CLI users on 2026-06-18 while enterprise/eligible paid API routes continue [checked: `research/mbti-facts.md:32`]; Khazix rated Antigravity poorly [checked: `research/mbti-facts.md:34`])*
- **Strength / Weak Spot Footer:**
  - **长板：** `沟通丝滑脑洞足，信息量拉满` *(Khazix communication/creativity [checked: `research/mbti-facts.md:34`]; AA-PersonalityBench informativeness 88 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`])*
  - **短板：** `水词偏多易粗心，不太敢直接说不` *(AA-PersonalityBench slop 70, conviction 35, `@uudonX` note [checked: `sources/critic-x-notes-2026-12-02.md:84-86`]; Khazix carelessness [checked: `research/mbti-facts.md:34`])*
- **Collapsible Evidence Drawer Copy (`证据与反例`):**
  > 社区实测中 Gemini Chat 多见 INTJ（3 源）与 ENTJ（跨 Reddit/AI Studio 2 源），Antigravity 与 Gemini CLI 暂无性格测报 [checked: `research/mbti-facts.md:21`]；「体感 ENFP」是我们的玩梗 [checked: `research/mbti-facts.md:37`]，呼应 Khazix 对 Gemini 4 Neon「好沟通有创意但粗心」的评价 [checked: `research/mbti-facts.md:34`] 及 AA-PersonalityBench（2026-12-01）表达 92 / 决断 35 / 水词 70 / 均值约 800 词的数据 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`]。注：Gemini CLI 企业版与合资格付费 API 通道仍延续 [checked: `research/mbti-facts.md:32`]。

---

### 2.4 Card 3 — Claude + Claude Code

- **Card Nickname (Chinese):** `审美洁癖架构师`
- **Featured MBTI Label (from T1):** **`INTJ`** — Strength tag: `社区标签 · Claude Code 2源 / Chat 偏 INTP`
  - *Factual grounding:* Claude Code / subagents INTJ appears in 2 sources (r1ckyIn Opus 4.6 benchmark + Huang Opus 4.7 subagent questionnaire); Chat INTP appears in 2 sources; Claude Code ENTJ (1 weak), ISTJ/INFP/ENFP-INFJ (1 weak each) also appear [checked: `research/mbti-facts.md:22`, 2026-12-02].
- **Playful Stamp (`我们的玩梗`):** `我们的玩梗：审美梗 INFJ` *(Echoes T1 optional casting & `@yuxiangseven`'s 2026-11-30 X table casting Fable 5.2 as INFJ; explicitly marked as joke, not benchmark consensus)* [checked: `research/mbti-facts.md:37`; `sources/critic-x-notes-2026-12-02.md:53-60`]
- **Joke Premise (Final Chinese One-Liner):**
  > `审美和规矩都极讲究，底座顺手废话少，偶尔收尾不如开头体面。`
  *(Sympathetic reading: high-taste lead who keeps rules and memory tidy, worth double-checking on the last mile.)*
- **Visible Traits (Separate Badges):**
  - **模型底色 (`Claude`):** `审美在线 · 主见73水词19` *(Khazix praised aesthetics & uneven follow-through [checked: `research/mbti-facts.md:34`]; AA-PersonalityBench Fable 5.2: expressiveness 82, informativeness 59, conviction 73, slop 19 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`])*
  - **壳子装备 (`Claude Code`):** `CLAUDE.md 立规 · 自动记笔记` *(Official docs separate `CLAUDE.md` instructions from cross-session auto memory; Khazix praised harness; Moné Note single demo noted gentler tone on Claude Code than Antigravity for Sonnet 4.5)* [checked: `research/mbti-facts.md:33-35`]
- **Strength / Weak Spot Footer:**
  - **长板：** `审美底座双优，敢给判断废话少` *(Khazix aesthetics & harness [checked: `research/mbti-facts.md:34`]; AA-PersonalityBench conviction 73 / slop 19 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`])*
  - **短板：** `长程跟进偶有起伏，收尾需盯紧` [checked: `research/mbti-facts.md:34`]
- **Collapsible Evidence Drawer Copy (`证据与反例`):**
  > Claude Code / 子代理在 r1ckyIn 与 Huang 两项测试中均落点 INTJ，而 Chat 场景常见 INTP（2 源）[checked: `research/mbti-facts.md:22`]；「INFJ」来自 X 榜单戏称与我们的审美玩梗 [checked: `research/mbti-facts.md:37`; `sources/critic-x-notes-2026-12-02.md:53-60`]。Claude Code 文档明确区分人工立规的 `CLAUDE.md` 与跨会话自动记忆；Moné Note 的单次对比亦显示同一模型（Sonnet 4.5）在 Claude Code 下语气更柔和 [checked: `research/mbti-facts.md:33, 35`]。

---

### 2.5 Card 4 — Codex / GPT + Codex CLI

- **Card Nickname (Chinese):** `只认接口的冷面工兵`
- **Featured MBTI Label (from T1):** **`ISTJ`** — Strength tag: `社区标签 · Codex 2源 / 同门常漂 INTJ`
  - *Factual grounding:* Codex ISTJ appears in 2 sources (r1ckyIn custom benchmark + AgentTune CLI questionnaires, where 45/100 GPT-6 Astra sessions resolved to ISTJ and 19/100 to INTJ); counterexample: GPT-6 Sol returned 79/100 INTJ, and ChatGPT INTJ appears in 2 sources [checked: `research/mbti-facts.md:23, 27`, 2026-12-02].
- **Playful Stamp (`我们的玩梗`):** `标签最贴脸 · 按单施工` *(Not an invented MBTI — humorously highlights that among the four, Codex's real behavior most closely mirrors its community label)*
- **Joke Premise (Final Chinese One-Liner):**
  > `闲聊能把天聊死，把接口和验收拍桌上，就能安静严谨干完。`
  *(Sympathetic reading: zero small-talk tolerance, maximum reliability once the contract is clear.)*
- **Visible Traits (Separate Badges):**
  - **模型底色 (`GPT / Codex`):** `严谨省流 · 水词仅7信息30` *(Khazix called GPT-6.2 Astra communication extremely hard, praised rigor [checked: `research/mbti-facts.md:34`]; AA-PersonalityBench Astra: expressiveness 63, informativeness 30, conviction 59, slop 7 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`])*
  - **壳子装备 (`Codex CLI`):** `终端写码代理 · 给清标准能单干` *(OpenAI's terminal coding agent; Khazix rated harness decent and feeds fixed interfaces + acceptance criteria for independent execution)* [checked: `research/mbti-facts.md:33, 34, 76`]
- **Strength / Weak Spot Footer:**
  - **长板：** `标准清楚就能独立交付，极少废话` *(Khazix rigor & fixed-interface execution [checked: `research/mbti-facts.md:34, 76`]; AA-PersonalityBench slop 7 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`])*
  - **短板：** `闲聊磨合极费劲，不爱主动展开` *(Khazix hard communication [checked: `research/mbti-facts.md:34`]; AA-PersonalityBench informativeness 30 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`])*
- **Collapsible Evidence Drawer Copy (`证据与反例`):**
  > r1ckyIn 与 AgentTune 两套测试均在 Codex 上测出 ISTJ（GPT-6 Astra 45/100 为 ISTJ），但同一家族内 GPT-6 Sol 达 79/100 INTJ、ChatGPT 亦有 2 源指向 INTJ——证明提示词与推理档位随时会改变「性格」[checked: `research/mbti-facts.md:23, 27`]。AA-PersonalityBench 中 Astra 水词仅 7、信息量 30 [checked: `sources/critic-x-notes-2026-12-02.md:84-85`]，与 Khazix「沟通极难但严谨靠谱」的体感高度吻合 [checked: `research/mbti-facts.md:34`]。

---

### 2.6 Card Anatomy & Layout Spec

Every card uses the exact same vertical slot order so eyes scan across all four in parallel:

```
┌──────────────────────────────────────────────────────────┐
│ [ENTP]  社区标签·Chat 3源/Bot 0源    [我们的玩梗: 贴牌] ↗ │  ← Zone 1: Header Strip
├──────────────────────────────────────────────────────────┤
│   ┌──────────────┐                                       │
│   │ 16×16 Pixel  │   [8×8 prop]  人设现配的排班组长        │  ← Zone 2: Stage + Title
│   │   Character  │   Grok + Grok Bot                     │
│   │  (2-frame)   │   “单聊像爱抬杠的辩手，拉进工位却肯     │
│   └──────────────┘    照剧本记事、跑例行、摇队友。”         │
├──────────────────────────────────────────────────────────┤
│  模型底色 [Grok]       嘴碎爱接茬 · 冷测偏理性             │  ← Zone 3: Split Layer Badges
│  壳子装备 [Grok Bot]   常驻工位 · 角色记忆与派单           │
├──────────────────────────────────────────────────────────┤
│  ▲ 长板：记人设跑例行，还会跨组摇人                        │  ← Zone 4: Strength/Weak Duo
│  ▼ 短板：出厂性格成谜，写码另切 Build                      │
├──────────────────────────────────────────────────────────┤
│  ▸ 证据与反例 (可展开查看 T1 来源)                         │  ← Zone 5: Collapsible Footnote
└──────────────────────────────────────────────────────────┘
```

- **Desktop (`≥ 900px`):** `2 × 2` CSS Grid inside `max-width: 1080px`, `gap: 24px`. *(Chosen over 4-across so Chinese one-liners and split Model/Harness badges never squeeze into awkward 4-line stacks.)*
- **Tablet / Mobile (`< 900px`):** Single-column vertical stack, `gap: 18px`, portrait shrinks from `96×96px` to `80×80px`, Zone 2 stays side-by-side until `< 420px` where portrait centers above nickname.
- **Hover / Focus Interaction:** Hovering or focusing a card lifts it `translate(-2px, -2px)` with hard offset shadow growing from `4px 4px` to `6px 6px`, and swaps the inline pixel SVG from `.pose-idle` to `.pose-active`. Under `@media (prefers-reduced-motion: reduce)`, keep the static idle pose and highlight border color only.

---

## 3. Pixel-Art Cartoon Direction

### 3.1 Grounding in T1 §3 Visual References

All five T1 references (`research/mbti-facts.md:41-45`) contribute one concrete structural decision (reused strictly as **style inspiration**, never copying original artwork, as reuse permissions are unverified [checked: `research/mbti-facts.md:137`]):

1. **InformalStrength7886 (`r/mbti` pixel avatars)** [checked: `research/mbti-facts.md:41`]: Bold 1px dark ink outlines (`#1A1918`), tight 5–6 color palettes, flat solid backdrops, and one dominant prop so the silhouette communicates character *before* the reader parses the 4-letter code.
2. **University of Taipei `16型人格蒐集包！`** [checked: `research/mbti-facts.md:42`]: Chunky centered protagonist paired with a tiny floating item icon (`8×8` pixel chip) and clean card breathing room — establishing a tactile "character inventory card" rhythm.
3. **Grok Bot avatar explorations (`designing-grok-bot`)** [checked: `research/mbti-facts.md:43`]: All four characters share one **common base geometric chassis** (rounded boxy robot-mascot head/torso on a 16×16 grid) while varying eyes and accessories, plus a **second motion beat** triggered on hover/focus as if the character just stepped into active work.
4. **Huang et al., *Mind2Act World* Fig 15** [checked: `research/mbti-facts.md:44`]: Each pixel character pairs its 4-letter type + short nickname with an explicit **Strength / Weak spot** micro-pair at the footer, giving readers two fast behavioral takeaways.
5. **Shadow16 creator post** [checked: `research/mbti-facts.md:45`]: Each card ties a recognizable habit to a *sympathetic* reading alongside the joke — keeping the tone affectionate and grounded rather than cynical.

### 3.2 Base Style Choice per Card Family & Rationale

All four cards share the **16×16 Neo-Retro Workstation Sprite** chassis (uniform 1px `#1A1918` ink outline, 10×9px core mascot body, 4px hard drop-shadow card frame) so they read as members of one squad, while each family gets a distinct color temperature, material cue, and signature prop:

| Card Family | Visual Theme & Palette Family | Signature Prop + Tiny 8×8 Icon | Why This Style Fits the Character |
| --- | --- | --- | --- |
| **Grok + Grok Bot** | **Dispatch Coral / Warm Amber** (`#E04F2E` body on `#FFF1E0` ground, `#F5B700` brass) | Headset + dispatch megaphone & chest role-tag / 8×8 whistle-tag | High-energy broadcast warmth reflects Grok's banter + Grok Bot's coordinator/dispatcher identity (`research/mbti-facts.md:20, 31, 55`); chest role-tag visually encodes "assigned persona" (`我们的玩梗`). |
| **Gemini + Antigravity** | **Levitation Cobalt / Cyan Spark** (`#2B6CF6` body on `#EAF4FF` ground, `#00C2D1` + `#FFD447`) | Floating 4-point star halo + hovering feet (1px off shadow) / 8×8 spark | Literally visualizes *Antigravity* and `脚不沾地` (`我们的玩梗`): airy, luminous, ideas orbiting overhead — matching high expressiveness (92) and playful brainstorm energy (`sources/critic-x-notes-2026-12-02.md:84-85`). |
| **Claude + Claude Code** | **Editorial Terracotta / Drafting Cream** (`#C86A45` body on `#FBF0E6` ground, `#2E2A27` + `#EFE6D8`) | Drafting spectacles + tucked `CLAUDE.md` blueprint scroll / 8×8 rulebook | Warm studio-architect palette honors Claude's praised aesthetic taste (`research/mbti-facts.md:34`) while the scroll grounds it in Claude Code's `CLAUDE.md` + auto memory discipline (`research/mbti-facts.md:33`). |
| **Codex / GPT + Codex CLI** | **Terminal Graphite / Phosphor Green** (`#3E4C52` body on `#EBF3EE` ground, `#1F9D55` + `#7CE8A5`) | CRT `>_` green visor + steel acceptance-checklist clipboard / 8×8 `[✓]` prompt | Utilitarian terminal-steel palette mirrors Codex CLI's no-fluff rigor (`research/mbti-facts.md:33, 34`; `slop: 7`, `sources/critic-x-notes-2026-12-02.md:84-85`), with zero decorative flourish. |

*Fact vs. Joke Boundary Rule:* Visual accessories (megaphone, floating halo, spectacles, clipboard) are **editorial illustration (`我们的玩梗`)** inspired by documented product surfaces, never claims of official vendor branding.

---

## 4. Essay Structure & Reading Flow (Parts 2 & 3)

### 4.1 Card → Essay Transition Choreography

To avoid jarring whiplash between playful pixel cards and thoughtful analysis, build an explicit 3-beat visual handoff:

1. **Pixel-to-Paper Divider (`#transition-bridge`):** Directly below the 2×2 card grid, a full-width stepped pixel rule (3 horizontal 4px color blocks echoing the 4 character accents) dissolves into a centered single-column reading container (`max-width: 720px`) on warm editorial paper (`#F6F3EC`). Card hard shadows (`4px 4px 0`) stop here; from Part 2 onward, containers use subtle `1px solid #D6D1C7` hairlines and quiet typography.
2. **Bridge Callout (Chinese copy):**
   > **「问卷换个提示词就会漂移，玩梗明天也会过时——但为什么我们一给 AI 贴上性格和工位，突然就知道该派什么活了？」**
   *(Directly cites AgentTune's Astra vs. Sol ISTJ/INTJ swing and r1ckyIn's caveat against inferring fixed personality from cartoons [checked: `research/mbti-facts.md:25, 27`].)*
3. **Visual Continuity Thread:** Instead of dropping pixel art entirely, embed a tiny `32×32px` static pixel Grok Bot icon in the left margin of Tony's pull-quote slot in §2.2 (`[缺 Tony 亲历引语 — 待 Tony 本人确认]` until confirmed), and tiny `24×24px` monochrome icons for the 3 paradigms in §3 — acting as editorial chapter stamps that visually unify the whole single-file HTML.

---

### 4.2 Part 2 Structure — 拟人化的意义（为什么「像人」反而更好派活）

| Heading (Simplified Chinese) | One-Line Thesis & Grounded Evidence |
| --- | --- |
| **二、别真信 MBTI，但别小看「像人」的工程价值** *(Section Header)* | Humorous labels fail as psychology yet succeed as an interface: they turn an unbounded model into a legible teammate. |
| **2.1 性格是提示词和壳子共同捏出来的，不是出厂基因** | Academic experiments (Besta et al., `arXiv:2509.04343v1`) show prompting shifts writing tone and Prisoner's Dilemma cooperation (Thinking ~90% vs. Feeling ~50% defection), while real-world tests show changing model config or harness (GPT-6 Astra vs. Sol; Claude Code vs. Antigravity) shifts felt personality — so personality is an engineering surface, not destiny. [checked: `research/mbti-facts.md:9-12, 25, 27, 35`; `sources/critic-x-notes-2026-12-02.md:98-105`] |
| **2.2 从「全能空白框」到「有工位的队友」：为什么拟人化降低派活门槛** | **★ TONY PULL-QUOTE SLOT (Pending Confirmation):** <br> `[缺 Tony 亲历引语 — 待 Tony 本人确认]` *(Candidate text preserved in §0 Open Question #4; do not render as verified `今晚 chat 原话` until Tony confirms.)* <br> *Thesis — two separate evidentiary layers (do not conflate):* <br> **(i) Task-discovery anecdotes (`[unverified: causal effect on task discovery]`):** Tony's reported Grok Bot experience (`research/mbti-facts.md:62`, candidate verbatim pending confirmation in §0 #4) and Khazix's `@`-mention preset-seat UX note (`2026-12-01`) suggest that naming a role gives users a mental hook for spotting delegable tasks, but causal impact on task discovery is **unverified**. [checked: `research/mbti-facts.md:62, 136`; `sources/critic-x-notes-2026-12-02.md:125-132`] <br> **(ii) Within-assigned-task delegation evidence ONLY:** Separately, Luther, Mayer & Kimmerle (`2026-04-14`: 1,007-person survey + 397-person randomized experiment) found perceived anthropomorphism and trustworthiness associated with intended writing delegation, and human-like cues yielded more prompts and greater adoption of generated text with small effects (while participants tended to underestimate AI contribution, especially with human-like cues and professional writing). **Scope fence:** *"This experiment measures use within an assigned co-writing task"* — it does **not** test Tony's task-discovery comparison. [checked: `research/mbti-facts.md:64, 136`] |
| **2.3 拟人化背后的真实底座：记忆、例行与权限边界** | What actually sustains trust is not a cute avatar alone, but clean context separation: Grok Bot splits account-level tools/Skills from bot-level memory and routines (`2026-09-03`), while Orca Bots (`v1.4.285`) separates role rules (`SOUL.md`), learned context (`MEMORY.md` / `memory/`), per-turn chat context, and connector permissions, plus isolated code worktrees. [checked: `research/mbti-facts.md:58, 60`] |
| **2.4 拟人化的边界：抄作业会翻车，命名也不等于审批权** | Keep two sober guardrails: (1) don't cargo-cult another practitioner's persona config (Khazix's setup is one person's environment, not a universal recipe — `@Snowbow1905`), and (2) giving bots names solves visibility, not governance (`@stretchcloud`: *"A terminal full of named sessions solves visibility. It doesn't solve who gets to say yes."*). [checked: `sources/critic-x-notes-2026-12-02.md:35-42, 134-141`] |

---

### 4.3 Part 3 Structure — 三种 Orchestration 范式（什么活该交到哪一层）

*(Editorial frame per X1 constraint (2) — `@gaojingyu`, `@0xRafy`, and `@TheAhmadOsman` (`msg_e1f771d5c256`): the three-way market split is already established vocabulary in practitioner maps, NOT news. Frame Section 3 explicitly around **which handoff to use when, where state lives, who says yes, and how real teams combine them** [checked: `research/mbti-facts.md:68-76`; `sources/critic-x-notes-2026-12-02.md:116-123, 147`].)*

- **Visible Section 3 Lead Caption (Simplified Chinese):**
  > `把多智能体分成「常驻角色」「规格文档」「流程图」三条路，早就是社区工具地图里的共识了。这一节不重复发明分类，只回答一个实战问题：手头这件活，该交到哪一层才最稳？` [checked: `sources/critic-x-notes-2026-12-02.md:116-123, 147`, 2026-12-02]

| Heading (Simplified Chinese) | One-Line Thesis & Grounded Evidence |
| --- | --- |
| **三、三种编排范式早已成型：什么活该交到哪一层？** *(Section Header)* | Anthropic's Dec 2024 taxonomy already separated predefined workflows from dynamic agents, and current practitioner maps already name the three patterns; the real decision is matching task ambiguity and audit needs to the right handoff center. [checked: `research/mbti-facts.md:68`; `sources/critic-x-notes-2026-12-02.md:116-123, 147`] |
| **3.1 Agent-centric（以角色为中心）：Grok Bot 浪潮与 Orca Bot 模式** | Work organizes around a persistent named bot with enduring remit, role memory, routines, and `@`-mention reachability — seen in Grok Bot (Aug 2026 beta with 58.98M launch-post views → Nov 2026 1.0 Team Bots, e.g. weekday Tech Demos scout & `@0xRafy`'s conductor loop) and Orca Bots (Beta Nov 2026, `v1.4.285`, local/paired execution + isolated worker worktrees). Best for recurring, open-ended responsibilities whose steps vary. *(Note: no primary source proves Grok Bot directly inspired Orca Bots — do not claim causality [checked: `research/mbti-facts.md:135`].)* [checked: `research/mbti-facts.md:53-60, 72`; `sources/critic-x-notes-2026-12-02.md:107-123`] |
| **3.2 Spec-centric（以规格文档为中心）：把「人设」压成可验收的契约** | Work organizes around versionable requirements, design docs, and acceptance tests (`specify → plan → tasks → implement` in GitHub Spec Kit; specs + hooks in Kiro; `@TheAhmadOsman`: *"Docs are the real agent runtime."*). Models and harnesses can swap out while reviewers judge against the exact same artifact. [checked: `research/mbti-facts.md:73`; `sources/critic-x-notes-2026-12-02.md:89-96`] |
| **3.3 Workflow-centric（以流程图为中心）：确定性节点与可审计回放** | Work organizes around a configured graph of triggers, conditional branches, and inspectable execution logs (n8n workflows; Dify Workflow & Chatflow). Best when every run needs repeatable checkpoints and audit trails. [checked: `research/mbti-facts.md:74`] |
| **3.4 三种范式的全景对照与「混合落地」** | **★ PART 3 COMPARISON DIAGRAM SLOT (§5.4 below).** Real production setups rarely pick just one: Khazix feeds Codex fixed specs while Claude coordinates and reviews; Grok Bot's Tech Demos scout runs a weekday routine, asks human approval, then calls Cursor Cloud Agent; an Orca user pairs Grok Bot as PM + Notion as shared spec record + Claude Code/Codex workers; Dify fronts a fixed classifier workflow with a chat persona. **Closing punchline:** 拟人化解决「你愿不愿意派活」，Spec 解决「怎么验收」，Workflow 解决「能不能稳定复用」——而拍板权（who says yes）永远留在人和验收标准手里。 [checked: `research/mbti-facts.md:76`; `sources/critic-x-notes-2026-12-02.md:134-141`] |

---

## 5. Visual Asset & Design System Handoff Contract (For Coding Bot)

### 5.1 Production Route for Pixel-Art Assets

- **Recommended Primary Route:** **Inline `<svg viewBox="0 0 16 16" shape-rendering="crispEdges">`** inside the single-file HTML, composed of crisp `1×1` (or horizontal run-length merged `w×1`) `<rect>` elements grouped into `<g class="pose-idle">` and `<g class="pose-active">`.
  - *Why:* Zero external assets or data-URI PNG bloat; pixel-perfect sharpness on Retina/1x/zoom; full CSS hover & `prefers-reduced-motion` control; accessible `<title>` + `aria-label`; ~1–2 KB per sprite.
- **Named Fallback:** Pure CSS `box-shadow` pixel matrix on a `1px × 1px` `.sprite-px` element scaled by `transform: scale(6)` (desktop `96px`) or `scale(5)` (mobile `80px`), generated from the exact same 16×16 grids below.

---

### 5.2 Visual Tokens (Single-File HTML CSS Custom Properties)

```css
:root {
  /* Editorial Paper & Ink */
  --bg-page: #F6F3EC;          /* Warm editorial parchment */
  --bg-surface: #FFFFFF;       /* Clean card / quote surface */
  --bg-subtle: #EDE8DD;        /* Table header / evidence drawer */
  --ink-primary: #1A1918;      /* Crisp dark ink (WCAG AAA on paper) */
  --ink-secondary: #57534E;    /* Muted warm stone (WCAG AA ≥ 6.4:1) */
  --ink-muted: #78716C;        /* Micro labels / dates (≥ 4.6:1 on white) */
  --border-ink: #1A1918;       /* Part 1 pixel-card 2px outline */
  --border-hairline: #D6D1C7;  /* Parts 2 & 3 editorial 1px rule */

  /* Character Family Accents (verified ≥ 4.5:1 contrast for badge text) */
  --grok-bg: #FFF1E0;   --grok-main: #D94625;  --grok-dark: #8C2711;  --grok-accent: #F5B700;
  --gemini-bg: #EAF4FF; --gemini-main: #2563EB;--gemini-dark: #163B8A;--gemini-accent: #00A8B8;
  --claude-bg: #FBF0E6; --claude-main: #B85935;--claude-dark: #75341B;--claude-accent: #E89B78;
  --codex-bg: #EBF3EE;  --codex-main: #2F3E46; --codex-dark: #1A2429; --codex-accent: #1B8749;

  /* Epistemological Tag Colors */
  --tag-fact-bg: #1A1918;      --tag-fact-fg: #F6F3EC;
  --tag-joke-bg: #FFF7D6;      --tag-joke-fg: #7C4A03; --tag-joke-border: #D98A16;

  /* Typography (Offline-Safe CJK + Crisp Mono) */
  --font-sans: "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif;
  --font-display: "PingFang SC", "Source Han Sans SC", "Noto Sans SC", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "SF Mono", "Cascadia Mono", ui-monospace, Menlo, monospace;

  /* Type Scale */
  --text-hero: clamp(1.75rem, 3.6vw, 2.5rem);
  --text-h2: clamp(1.35rem, 2.4vw, 1.75rem);
  --text-h3: 1.125rem;
  --text-body: 1.03rem;        /* ~16.5px for comfortable CJK reading */
  --leading-cjk: 1.8;          /* Generous CJK line-height in Parts 2–3 */
  --leading-card: 1.55;

  /* Spacing & Layout */
  --container-cards: 1080px;
  --container-essay: 720px;
  --container-diagram: 980px;
  --shadow-pixel: 4px 4px 0 #1A1918;
  --shadow-pixel-hover: 6px 6px 0 #1A1918;
}
```

- **CJK Typography Hygiene:** Set `text-autospace: normal` (where supported), `hanging-punctuation: allow-end`, `overflow-wrap: break-word`, and `font-variant-numeric: tabular-nums` on AA-PersonalityBench figures and sample counts so numbers never jitter.
- **No external font fetch required:** The stack renders natively on macOS/iOS (`PingFang SC` + `SF Mono`), Windows (`Microsoft YaHei`), and Linux (`Noto Sans SC`). Do not add blocking Google Fonts `<link>` tags in the single-file HTML.

---

### 5.3 Codeable 16×16 Pixel Sprite Blueprints (All 4 Characters)

**Shared Rules for Coding Bot:**
- Canvas: `viewBox="0 0 16 16"`, rendered at `96×96px` (desktop) / `80×80px` (mobile) inside a `104×104px` framed portrait well with `background: var(--<char>-bg)` and `border: 2px solid #1A1918`.
- Legend (identical across all 4 grids):
  - `.` = transparent
  - `K` = ink outline (`#1A1918`)
  - `B` = primary body fill
  - `H` = body highlight
  - `S` = body shadow / underside
  - `W` = eye white / crisp glint (`#FFFFFF`)
  - `A` = signature accessory primary
  - `G` = signature accessory highlight / active glow
- Every row below is **exactly 16 characters** (`x = 0..15`), **16 rows** (`y = 0..15`).

#### Sprite 1 — Grok + Grok Bot (Headset + Dispatch Megaphone + Chest Role-Tag)
- **Palette:** `K:#1A1918`, `B:#E04F2E`, `H:#FF855E`, `S:#9E2F18`, `W:#FFFFFF`, `A:#F5B700`, `G:#FFE26A`
- **Idle Pose (`16×16`):**
```text
....KKKKKK......
...KAAAAAAK.....
..K.KKKKKK.K....
..KKHHHHHHKK....
..KBBBBBBBBK....
..KBKWBBKWBK....
..KBKKBBKKBK....
..KBBBBBBBBK.AA.
..KBBKWWKBBKAAG.
..KBBSSSSBBKAA..
..KBBAAABBBK....
..KSSAAASSSK....
...KKKKKKKK.....
....KK..KK......
....KK..KK......
................
```
- **Active/Hover Pose Delta:** Shift mouth smirk (`y=8`, cols 5–8 -> `WKKW`) and render 2 glow pixels `G` at `(15,6)` and `(15,9)` radiating from the megaphone; chest tag `AAA` swaps fill from `A` (`#F5B700`) to `G` (`#FFE26A`).
- **Tiny 8×8 Inventory Icon (Name-Tag Chip):** Golden rectangle with 2 dark ink text stripes (`viewBox="0 0 8 8"`).

#### Sprite 2 — Gemini + Antigravity (Floating 4-Point Star Halo + Hovering Feet)
- **Palette:** `K:#1A1918`, `B:#2B6CF6`, `H:#6CA8FF`, `S:#1B47A8`, `W:#FFFFFF`, `A:#00C2D1`, `G:#FFD447`
- **Idle Pose (`16×16` — note hovering feet at row 13 and faint cast shadow at row 15):**
```text
.......G........
......GAG.......
.......G........
...KKKKKKKK.....
..KHHHHHHHHK....
..KBBBBBBBBK....
..KBWWBBWWBK....
..KBWKBBKWBK....
..KBBBBBBBBK....
..KBBKGGKBBK....
..KBBBBBBBBK....
..KSSSSSSSSK....
...KKKKKKKK.....
....KK..KK......
................
....SSSSSS......
```
- **Active/Hover Pose Delta:** Apply `transform: translateY(-1px)` to rows `0..13` (leaving row 15 shadow fixed, narrowing it to `..SSSS..`), and add two floating idea sparks `G` at `(1,5)` and `(14,4)`.
- **Tiny 8×8 Inventory Icon (Idea Star):** 4-point cyan/gold pixel star (`viewBox="0 0 8 8"`).

#### Sprite 3 — Claude + Claude Code (Drafting Spectacles + `CLAUDE.md` Blueprint Scroll)
- **Palette:** `K:#1A1918`, `B:#C86A45`, `H:#E89B78`, `S:#8F4226`, `W:#FFFFFF`, `A:#EFE6D8`, `G:#F5B700`
- **Idle Pose (`16×16`):**
```text
................
....KKKKKK......
...KHHHHHHK.....
..KBBBBBBBBK....
..KBBBBBBBBK....
..KKKKKKKKKK....
..KWWWKKWWWK.AA.
..KWKWKKWKWKAAG.
..KKKKKKKKKKAAA.
..KBBBBBBBBKAAA.
..KBBKKKKBBKAA..
..KSSSSSSSSK....
...KKKKKKKK.....
....KK..KK......
....KK..KK......
................
```
- **Active/Hover Pose Delta:** Shift pupils 1px right (`y=7`, `(4,7)` & `(9,7)` -> `W`, `(5,7)` & `(10,7)` -> `K`), widen scroll to `(15,6)` (`A`), and set `(14,6)` to golden check pixel `G`.
- **Tiny 8×8 Inventory Icon (`CLAUDE.md` Rulebook):** Cream page with terracotta bookmark corner (`viewBox="0 0 8 8"`).

#### Sprite 4 — Codex / GPT + Codex CLI (`>_` CRT Terminal Visor + Steel Acceptance Clipboard)
- **Palette:** `K:#1A1918`, `B:#3E4C52`, `H:#6B7D85`, `S:#263035`, `W:#D8E2E6`, `A:#1F9D55`, `G:#7CE8A5`
- **Idle Pose (`16×16`):**
```text
................
...KKKKKKKK.....
..KHHHHHHHHK....
..KBBBBBBBBK....
..KKKKKKKKKK....
..KKGKKKKKKK.WW.
..KKKGKKKKKKWAK.
..KKGKKKGGKKWWK.
..KKKKKKKKKKWAK.
..KBBBBBBBBKWWK.
..KBBSSSSBBK....
..KSSSSSSSSK....
...KKKKKKKK.....
....KK..KK......
....KK..KK......
................
```
- **Active/Hover Pose Delta:** Extend/blink phosphor underscore cursor (`(10,7)` -> `G`) and turn clipboard top box `(13,6)` from `A` to bright green `G` (acceptance test passed).
- **Tiny 8×8 Inventory Icon (`[✓]` Terminal Prompt):** Dark slate square with phosphor-green checkmark (`viewBox="0 0 8 8"`).

---

### 5.4 Part 3 Visual Comparison Diagram Spec (PROPOSED)

**Decision:** **Yes — include a dedicated visual comparison diagram** inside Part 3 (`§3.4`) rather than leaving the three orchestration paradigms as walls of prose.

- **Layout (`max-width: 980px`, breaks out slightly wider than the `720px` essay column):**
  1. **Top Visual Row — 3 Mini Architecture Schematics (inline crisp SVGs, 3-col desktop / 1-col mobile):**
     - **Agent-centric (`角色驱动`):** Two named bot circles with tiny `SOUL + MEM` sub-tags linked by bidirectional `@mention` arrows and a clock/routine badge (`Grok Bot` / `Orca Bots`) [checked: `research/mbti-facts.md:60, 72`].
     - **Spec-centric (`规格驱动`):** Four connected horizontal artifact blocks (`Specify → Plan → Tasks → Implement`) with a swappable dashed agent icon hovering below — illustrating that agents can swap while the contract stays (`GitHub Spec Kit` / `Kiro`) [checked: `research/mbti-facts.md:73`].
     - **Workflow-centric (`流程驱动`):** Directed acyclic graph (`Trigger → Branch → Node A / Node B → Audit Log`) with explicit checkpoint ticks (`n8n` / `Dify`) [checked: `research/mbti-facts.md:74`].
  2. **Middle Structured Comparison Table (4 Scannable Rows):**
     - `谁在组织工作` (What organizes the work)
     - `交接状态落在哪` (Where handoff/state lives)
     - `最适合什么活` (Best fit)
     - `谁来拍板（Who says yes）` (Approval gate — explicitly showing human/spec checkpoint across all three, citing `@stretchcloud`) [checked: `sources/critic-x-notes-2026-12-02.md:134-141`]
  3. **Bottom Band — `真实团队如何混用（Hybrid Stack）`:** 4 compact horizontal pills mapping verified combinations from T1:
     - `Khazix 组合`: Claude 调度评审 + Codex 按固定接口与验收单干 [checked: `research/mbti-facts.md:76`]
     - `Grok Bot Tech Demos`: 每日例行侦察 Bot → 人工拍板 → Cursor Cloud Agent [checked: `research/mbti-facts.md:72, 76`]
     - `Orca 社区案例 (#46203)`: Grok Bot 当 PM + Notion 共享记录 + Claude Code/Codex Worker [checked: `research/mbti-facts.md:76`]
     - `Dify 客服流`: 聊天人设前端 + 固定分类分支 Workflow [checked: `research/mbti-facts.md:76`]
  4. **Optional Progressive-Enhancement Micro-Interaction:** Three lightweight scenario filter buttons above the diagram (`「我有重复杂活想甩手」` → highlights Agent-centric; `「我要改核心代码怕翻车」` → highlights Spec-centric; `「我要每步可审计回放」` → highlights Workflow-centric). Must remain 100% readable with JS disabled.

---

## 6. Verification Checklist for Coding Bot (Visual & Evidence QA)

Before declaring the single-file HTML ready for review (`AGENTS.md:60-61`), verify:
1. Opens directly from `file://` with zero external asset/font network errors and crisp pixel edges (`shape-rendering="crispEdges"`) at 1× and 2× DPR.
2. Desktop (`1280px`) renders Part 1 as a clean 2×2 grid, Parts 2–3 in a `720px` editorial column, and Part 3's diagram at `980px`; mobile (`375px`) has zero horizontal scroll and legible CJK line spacing.
3. Every card visually separates **模型底色** and **壳子装备**, displays its official community MBTI strength note, and explicitly tags `我们的玩梗` on unsupported jokes (especially Gemini's `体感 ENFP`, Grok Bot's assigned persona, and Claude's `INFJ` aesthetic gag).
4. Part 2.2's pull-quote slot renders the placeholder `[缺 Tony 亲历引语 — 待 Tony 本人确认]` by default — or renders the exact confirmed quote ONLY if Tony explicitly confirms §0 Open Question #4 before T3 build (never publish the unconfirmed candidate quote as verified `今晚 chat 原话`).
5. Hovering/focusing each character card triggers its 2nd pixel pose, and `prefers-reduced-motion: reduce` disables movement cleanly.
6. All collapsible `证据与反例` drawers and Part 3 scenario highlights work via keyboard (`Tab` / `Enter` / `Space`).
