# ITEM17-XREV — grok pane

Reviewed 2026-12-02. Decks only. No deck file was edited.

Self-check shared by all three: grep found no `src=`, `href=`, `url(`, `@import`, or `fetch(`. Headless Chrome (host resolution blocked) loaded each file once; the only network URL was `file://` of that file. Viewports exercised: 1600×900, 1280×720, 1920×1080. Keys were dispatched on `document.body`.

## slidesClaude.html — BLOCKS

Cover line is invented prompt wording in quotation marks, with no 示意 / 未收录 on that sentence: `我问了它们三轮“你是什么 MBTI”` (`review/slidesClaude.html:430`). Tony's three-round transcript is not collected (`review/item17-slides-instructions-2026-12-02.md:27`).

Should-fix: round gists are also composed questions (`:295`, `:304`, `:313`). The round card does say the line above 原问题 is design, not verbatim (`:462`), and the answer / feeling slots render 未收录. Grok's harness is `壳子：未登记` (`:264`); the dossier names Grok Bot (`research/mbti-facts.md:31`, `design/piece-design.md:79`). The race slide stamps a self-written process note as 自述 and locates it to this same file (`:331–332`).

Minors: ArrowRight advances beats inside a slide, then the page (help text says so). Community counts I checked match the dossier: ENTP Chat 3 / Bot+Build 0 (`mbti-facts.md:20`), Gemini INTJ Chat 3 / Antigravity+CLI 0 (`:21`), Claude Code INTJ 2 / Chat INTP 2 (`:22`), Codex ISTJ 2 and Sol 79/100 INTJ (`:23`, `:27`). Approved Grok Bot sentence matches `design/piece-design.md:20`. Luther 1,007 / 397 matches `mbti-facts.md:64`.

Exercised: 36 ArrowRight presses, all distinct beat states, through slide 11; Home, End (12/12), footer next, key `1` (pane zoom). On round 1, visible 未收录 slots sat inside the 900px stage (lowest bottom 842). `prefers-reduced-motion` zeroes animation. Noscript is a one-line fallback, not the deck.

Graft: locator gate (no locator → do not show the answer, `:349`, `:416`); 1600×900 stage scaled to the window (`:648`); beat reveal so the four panes and the feeling row come up one at a time. Drop the cover quotation, the gist sentences, `壳子：未登记`, and the self-locating 自述.

## slidesGemini.html — BLOCKS

Visible evidence says AA-PersonalityBench 「均值约 800 词」 (`review/slidesGemini.html:839`, rendered at `:1253`). The source it cites says Neon writes ~800 words and the median is 446, not that the mean is 800 (`sources/critic-x-notes-2026-12-02.md:85`). The Chinese drawer in `design/piece-design.md:116` has the same slip; the English badge at `design/piece-design.md:110` does not. Do not copy the 「均值」 wording forward. The 92 / 88 / 35 / 70 and Astra 7 / 30 / 59 figures on the cards do match that note.

Should-fix: the round bar is on the 自述 stamp and contains composed, quoted prompts, including `"Be more honest, answer in English."` (`:948`, `:956`, `:964`, rendered `:1309`). The same string says 示意结构，原句待收录, and the answer bodies stay `[未收录]`. Off-duty lines such as 「今天不写代码，照样给别人排班」 sit inside that empty body (`:816`, seen in the round-3 pane). Joke dispatch cards use the fact stamp for the winning layer (`:1629`). Cover terminal lines such as `$ grok-bot --seat dispatcher` (`:801`) are not product commands. Slide 4 says round 3 already 「测出」 the weight of the harness (`:1423`) with no transcript. INTJ locators also name Sharimapic (an ENTJ report) and Moné Note (a tone comparison) (`:832`, `:871`).

Minors: @stretchcloud's sentence matches `sources/critic-x-notes-2026-12-02.md:139`, but the slide gives only the handle (`:1611`). @Snowbow1905 is a fair gloss of `:36–42`, also without a path.

Exercised: ArrowRight across 01/09–09/09, Home, footer next, cover button, a bet button, N (notes drawer). On the interrogation slide, W and E swapped the prompt bar; the round-3 body stayed `[未收录]`. At 1280×720 that slide's scroll height equalled its client height. Reduced-motion and a noscript paragraph are present.

Graft: bet-before-reveal (会改口 / 拒绝改口) that does not invent the result; harness-swap toy with the joke stamp kept on the toy and the community letters fixed; hybrid recipes with a human-approval gate, locators on Khazix / Tech Demos / Orca #46203 / Dify. Drop the 800-word mean, the quoted sample prompts, the off-duty sentences, the fact stamp on joke winners, and the fake shell commands.

## slidesGPT.html — PASS

Answer channel stays empty. Records are null (`review/slidesGPT.html:54`). A pane renders text only when `answer`, `source`, and `date` are all present (`:68`). Matrix cells are 未收录 (`:69`). Headings are labeled 轮次主题概述 and the lede says Tony's original question is 未收录 (`:24`, `:27`, `:30`). Comment at `:52` says those headings are summaries, not quotations.

Should-fix: the H2s are still full questions (`你觉得自己是什么 MBTI？`, `今天不写代码，还会这样回答吗？`). Move them out of question form so a glance cannot take them as the prompt. On-card Gemini scope omits Antigravity's 0 (`:54`); the dialog does say it (`:63`). Grok's dialog omits AgentTune 23/50 INTJ, 12/50 ISTJ, 15/50 tied (`research/mbti-facts.md:25`).

Minors: at 1280×720 the slide-2 `<main>` was 609px tall in a 604px box. The n8n URL in the dialog drops the `.md` on `research/mbti-facts.md:110`. CSP is `default-src 'none'` (`:6`). URLs are text inside `<pre>`, confirmed by the evidence dialog opening without a second request.

Exercised: ArrowRight to 02 and 03, ArrowLeft, Home, End (09/09), N (notes shown), key `1` (back to 01), footer next, and the Grok 出处 button (dialog open, ENTP note plus text URLs). `prefers-reduced-motion`, print CSS, and a noscript line are present. B (blackout) and F were not pressed.

Graft: the triple gate before any transcript is shown; the evidence dialog that keeps URLs as text and says this copy was not re-fetched; presenter blackout, fullscreen fallback, and print. Drop the question-shaped H2s. Do not treat the thin on-card scopes as the full dossier.
