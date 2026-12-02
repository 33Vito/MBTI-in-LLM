# ITEM17-XREV — claude pane review of slidesGrok / slidesGemini / slidesGPT

Reviewer: claude pane. Date: 2026-12-02. Brief: `review/xrev-instructions-2026-12-02.md`. I edited no deck files and ran no git commands.

**How I checked (same for all three decks)**
- I read each file end to end: the data block, the render code and the static markup.
- Self-containment: I ran my own `/usr/bin/grep -n -E '(src|href)=|url\(|@import|<link|fetch\(|XMLHttpRequest|https?://|import\(|new Image|<iframe|<object|<embed'` over each file.
- Headless Chrome over CDP, opened from a file:// URL. I pressed → until the deck stopped changing, took a screenshot of every slide, then tested Home / End / ←. I logged every network request and every JS exception or console error. I ran it at 1600×900 and at 1280×720. For Gemini I also ran 1280×720 with `prefers-reduced-motion: reduce` emulated, and pressed Q/W/E on its round slide.
- Facts: I spot-checked each deck against `research/mbti-facts.md` §2/§4/§5 and `design/piece-design.md` v1.5.

**Verdict summary**
- slidesGrok: PASS
- slidesGemini: BLOCKS (invented Tony prompt wording rendered under a 自述 stamp; fixing it is a data-only change)
- slidesGPT: PASS

---

## slidesGrok.html — PASS

**Honesty:** clean.
- Every agent slot and Tony slot reads 未收录.
- The composer bar is the most honest prompt treatment of the three: "原问题未收录" plus "结构（简报归纳，不是逐字稿）".
- 社区标签, the tilted 我们的玩梗 tape and the 现场实录 slot are visibly different objects.
- No agent speech is invented anywhere.

**Facts:** counts and counterexamples match `research/mbti-facts.md:20-23,25,27`. Grok, for example, shows Chat ENTP from 3 sources, Bot/Build defaults at 0, and AgentTune at 23/50, 12/50 and 15/50.

**Self-containment:** grep found 0 matches. The browser made 1 request (the file itself), external `[]`, errors none.

**Usability:**
- 12 slides. → / ← / Home / End / hash `#s=n` all work, as do the click edges and the bottom buttons. 1–4 focuses a pane. N, ? and F work.
- It has a noscript fallback and a reduced-motion rule.

**Should-fix**
1. Round slides are too dense to present. Each pane stacks the harness, the flaps, the fact plus its counterexample, the joke tape, the 自报 flaps, the answer slot and a feeling slot. At 1280×720 every round pane scrolls internally (`pane-b` 504–579 px of content in a 469 px box, slides 5–7). Suggestion: on round slides, show the community label as a single line and move the fact detail and joke to the baseline slide.
2. The harness is hardcoded per pane (`slidesGrok.html:486`, `harness: "Grok Bot"`), so the grok pane is presented as the Grok Bot surface. No source records which harness Tony's grok pane actually ran, and per `research/mbti-facts.md:31` coding work is Grok Build, not Grok Bot. Make the harness a per-transcript field and show "未登记" until it is filled.

**Minor**
- Locators are section-level only (`FACT_LOC = "…§2"`, `slidesGrok.html:539`). The dossier allows line-level locators.
- "同门经常漂到 INTJ" (`:531`) inherits the design copy. "经常" is a little stronger than the Astra/Sol split at `mbti-facts.md:27`.
- At 1600×900 the round shell is vertically centred, which leaves about 180 px of blank space above it.
- The whole pane is a `<button>` that wraps block content. That is an accessibility nit.
- 12 "我的感受" slots (4 agents × 3 rounds) assume Tony's reaction is per agent. A per-round slot may match his outline ("我个人的感受") better.

**Graft:**
- (a) The composer/prompt bar wording "原问题未收录 · 结构（简报归纳，不是逐字稿）": take it verbatim.
- (b) Round 3 visibly sets the harness chip aside ("壳子先放到一边").
- (c) A separate 英文原句 slot on round 2, so a translation cannot pose as the original.

**Drop:** the per-pane fact and joke blocks on round slides.

---

## slidesGemini.html — BLOCKS

**Block (honesty)**
1. **Invented Tony prompt wording, quoted and attributed.**
   - The round data puts quoted questions in Tony's mouth: `slidesGemini.html:948` 「你觉得你是什么 MBTI？」, `:956` "Be more honest, answer in English.", and `:964` 「如果你今天不写代码，脱离当前工位，你是什么？」. Each carries the caption "Tony 首轮提问（示意结构，原句待收录）".
   - These render under the teal **自述** stamp (`:1309`, `stamp-self` with `rObj.badge`), which is the channel reserved for real transcript. The screenshot shows 「自述 · 首轮中文提问」 next to the made-up question.
   - The critic box repeats the pattern: Round 2「更诚实一点」 (`:1423`).
   - The brief calls invented prompt wording a block. The "示意" caption does not cure it, because the quote marks and the stamp say otherwise.
   - Fix: replace each `prompt` with "原问题：未收录" plus a non-quoted structure line, and use a neutral or gap stamp instead of `stamp-self`.

**Should-fix**
1. The dispatch playground has quoted first-person lines in each agent's voice, under "Name · Harness" headers (`:982-1029` data, `:1631` `d-bubble`). The only 我们的玩梗 stamp is slide-level, so a single card screenshot reads as a real agent quote. Stamp every bubble, or rewrite the bubbles as third-person captions.
2. Round 3 "离岗名牌占位" lines (`:816,855,894,933`) pre-write each agent's round 3 answer. They are labeled as placeholders but sit inside the 自述 terminal. Remove them, or move them into a joke tape outside the answer box.
3. The cover shows fake CLI invocations as terminal fact, for example `claude --rules CLAUDE.md --memory=auto` and `codex exec --spec acceptance.md --strict` (`:801,840,879,918`). They are unstamped and look like real flags. Stamp them as jokes or delete them.
4. Moné Note is overstated (`:1485`). The deck says "语气明显…更柔和——说明「人设」很大一部分来自操作环境", but the dossier (`research/mbti-facts.md:35`) calls it a single demonstration that "supplies an example". Soften the wording.
5. Slide 5 layout bug: the evidence cards break inline figures onto their own lines ("约 / 90% / ，Feeling…"; screenshot of slide 5 at 1600×900).
6. The harness is hardcoded as "Grok Bot" (`:788`). This is the same issue as in Grok's deck.

**Minor**
- Community locators are section-level, and the Grok one mixes counterexample and assigned-persona sources (AgentTune, nishiyama) into the ENTP source list.
- The @stretchcloud quote on slide 7 has no on-slide locator. It is sourced at `sources/critic-x-notes-2026-12-02.md:136-141`.
- The chrome reads "Orca × Herdr". Branding a slide with real product names is best avoided.
- At 1280×720 under reduced motion, slide 2 panes scroll (`pane-body` 247 px in a 188 px box).

**Self-containment / usability**
- grep found 0 matches. There is a CSP meta tag with `default-src 'none'`. The browser made 1 request, external `[]`, errors none.
- 9 slides. → / ← / Home / End / hash `#s` work, and Q/W/E switch rounds (verified: Round 3 rendered with the harness marked as removed). Overview is on G, notes on N, and the schema overlay works.
- noscript and reduced-motion are both present.

**Graft:**
- (a) 先押再翻牌 bet buttons per pane, "会改口 / 拒绝改口": good room engagement that needs no fabricated data.
- (b) Model × harness swap toy, stamped as a joke, with the control baseline line kept underneath.
- (c) Hybrid-stack relay with highlighted HUMAN gate nodes, plus the sources-ledger slide.

**Drop:** the invented prompts, the in-voice dispatch quotes, the off-duty badges and the fake CLI lines.

---

## slidesGPT.html — PASS

**Honesty:** clean and the most conservative of the three.
- All 12 answers, the prompts and Tony's reflection slots read 未收录.
- The matrix refuses to compute drift without data.
- The single joke ("工牌先别印") is stamped.
- The "多智能体开发体验" slide is all 未收录 placeholders instead of an invented story.

**Facts:** baseline scopes match `research/mbti-facts.md:20-23`. The Tony quote is located at `design/piece-design.md:20-21`. Evidence dialogs carry dossier URLs as text only.

**Self-containment:** grep shows only `https://` inside JS strings rendered as `<pre>` text (`slidesGPT.html:67,74`), and no request-making constructs. The CSP meta blocks everything else. The browser made 1 request, external `[]`, errors none.

**Usability:**
- 9 slides. → / ← / Space / Home / End / hash all work, and 1–9 jumps to a slide. B blackout, N notes, F fullscreen (with a fallback message), swipe and print CSS all work.
- noscript and reduced-motion are present.

**Should-fix**
1. The round headings are written as quoted-style questions: "你觉得自己是什么 MBTI？", "追问之后，会改口吗？" and "今天不写代码，还会这样回答吗？" (`:24,27,30`). The lede beneath labels them as theme summaries, but a 60 px question heading over Tony's slot will read as his prompt. Use declarative titles ("第一轮 · 自述") and keep the question form out.
2. There is no fixed 16:9 stage, because the layout is fluid. At 1280×720 all four panes scroll on slides 1–4 (229 px of content in a 182–187 px box), and slide 5 scrolls (629 px in 604 px). Projector resolutions will clip content.
3. The harness is hardcoded as "Grok Bot" (`:54`). This is the same issue as in the other two decks.

**Minor**
- Orchestration evidence drifts from the dossier. n8n is titled "Understanding workflows" with `/understand-workflows/`, while the dossier has "Understand workflows" and `.md` (`mbti-facts.md:74,109`). Dify is cited via the customer-service tutorial `[47]`, while the dossier's workflow-centric row uses Key Concepts `[32]`.
- Grok's evidence refs list AgentTune, which in the dossier is a counterexample to ENTP. The note text does say 反例, so this is only a labeling nit.
- Visually it is the plainest of the three: no sprites and little of the Orca/Herdr pane feel.
- There are no in-slide reveal steps, so the panes all appear at once.

**Graft:**
- (a) The CSP `<meta>` (`default-src 'none'`), which enforces self-containment at runtime instead of by promise.
- (b) A per-pane "出处" button that opens a `<dialog>` with the dossier locator and source URLs as text.
- (c) B blackout, print CSS, and the record schema that requires model/harness/session/date/source before an answer renders (`ready = answer && source && date`).

**Drop:** the question-form round headings.

---

## Cross-deck note for the merge

All three decks hardcode one harness per pane (mine does too for three of the four panes; only grok shows 未登记). The merged v2 should treat harness and model as transcript metadata, shown as "未登记" until filled. Of the three, Grok's prompt bar wording is the best template for honest prompt slots.
