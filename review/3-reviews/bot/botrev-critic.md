# ITEM17-BOTREV r1 — Critic (honesty channel)

Seat: v1 Gemini lessons (invented self-report lines, quoted prompts as if verbatim, overreach past a single source) plus my T2 rules (Tony 原话, Luther fence, locators land, 玩梗 ≠ 社区标签). Own conduct: I do not re-block the Tony line now closed at `design/piece-design.md:19-20` via `msg_37d644a0add5`. I do not soften Grok because it is the same family as this seat. Cross-check: `sources/three-round-transcripts-2026-12-02.md`, `research/mbti-facts.md:20-27,62,64,136`. CDP `file://` 1280×720: zero JS exceptions, zero network, all four. Claude 1/14→14/14 and Gemini 1/11→11/11 on ArrowRight; GPT walked 13 titled slides; Grok 12 slides, pane click exercised (uses `.on`, not `.active`).

---

## `review/slidesGrok-v2.html` — BLOCKS

1. BLOCKS — self-report “Transcript words” are silently rewritten. [checked: `:666-671, :684-689, :704-707, :845-846`] Drawer is stamped Self-report. Grok R3 drops “I did that with no build…” and “Tonight the check never happened…” with no `[...]`. Claude R2 drops the exact disclaimer quote. Gemini R3 is a new paragraph, not the transcript. Spec: transcripts verbatim. v1 Gemini lesson, recurrence: invented/altered speech in the 自述 channel.
2. should-fix — Gemini joke at `:698` uses “eight hundred words.” That number is AA-PersonalityBench (`critic-x-notes.md:84-85`), not a joke. Inverse of v1’s fact-stamp-on-jokes.
Prompts at `:730-735` match `transcripts.md:6-8`. Tony line `:373-374` is a labeled translation of the now-confirmed quote; Luther `:390` stays inside an assigned writing task; Tony slot `:361-364` empty. Layout/composer bar is the cleanest prompt treatment of the four.

---

## `review/slidesClaude-v2.html` — PASS

Honesty holds. Prompts `:465-467` match `transcripts.md:6-8` with locators. On-card quotes use `[...]` (`:288-304`). Community counts `:310-313` land on `facts.md:20-23`. Luther `:576` + unverified task-discovery `:577` (`facts.md:64, 62, 136`). Tony translation `:573-574` is confirmed, not stamped Sourced. Builder 自述 `:561` stamped Self-report, this session. Three Tony slots `:563-565` stay pending (`transcripts.md:92`).
should-fix: Tony pull-quote has no channel stamp (`:573`). minor: GPT community locator `:313` is `facts.md:23` (correct row) but the gap line compresses ChatGPT INTJ.

Exercised: ArrowRight to 14/14, file://, no exceptions.

---

## `review/slidesGemini-v2.html` — BLOCKS

v1 Gemini lessons, applied to Gemini’s own v2:

1. BLOCKS — rewritten self-report on the card. [checked: `:1221`] Visible quote: “INTJ was the coding harness wearing a suit.” Transcript `:65`: “That was the coding harness wearing a suit.” Details labeled “Read verbatim …” still splice with `...` (`:1186, :1215, :1222, :1251, :1258`). Same sin as v1 off-duty lines in the 自述 terminal: the channel displays words the pane did not say.
2. BLOCKS — Tony’s personal line in the SOURCED slot. [checked: `:1361, :1814-1816`] “verified usable” / “Translated from Tony's verified quote” under `stamp-fact`. Spec: SOURCED = `research/mbti-facts.md` locators. This is Tony, confirmed in `piece-design.md:19-20`, not a community/study fact. Channel swap. (The quote existing is fine; the stamp is not.)
3. should-fix — overreach: Claude community counter cites Mone Note (`:1236`). Moné is a harness-tone demo (`facts.md:35`), not a type count. v1 named Sharimapic/Moné on the wrong INTJ rows. Joke line `:1203` “800 words” is an AA figure inside OUR JOKE. Harness string `:1158` “Grok CLI / Grok Bot” — session is Grok CLI (`transcripts.md:3`).

Prompts `:965-969` match `:6-8`. Drift toggle and dual sprites are the right toy. Tony 3-round slot `:1800-1802` correctly open. Luther fence in the body at `:1826` is the right split.

---

## `review/slidesGPT-v2.html` — PASS (should-fix)

JSON blob `:18` is the only full verbatim of the four (spot-checked Grok R1–R3 and GPT R3 against `transcripts.md:14-25,81-83`). On-card lines are excerpts with a “Full Rn answer” drawer (`:50, :66`) — I clicked it. Prompts labeled “Prompt excerpt” (`:48-50`), not Tony-verbatim. Builder reflection `:53` stamped Self-report, this session; Tony pending `:53` / `transcripts.md:92`. Luther/task-discovery split `:54`. GPT not completed to INTP (`:52`). CSP `:6`. Typing reserved for later slides (`:56-58`).
should-fix: `bline` values `:25-28` are off-by-one. Grok `21` lands on the Gemini table row (`facts.md:21`); Grok’s ENTP row is `:20`. Claude `23` is Codex; Gemini `22` is Claude; GPT `24` is a blank line. Claim text is right; locators are not. (Same class as T2’s mispointed `facts.md:9/34` — should-fix, not a fake count.)
minor: slide 1 `scrollHeight-clientHeight = 136` at 1280×720.

---

## Bone / grafts

Bone: Claude’s honesty machinery (marked ellipsis, verbatim prompts, three stamps, Luther vs unverified, empty Tony slots) sitting on Grok’s layout skeleton (Tony’s pick: composer bar, 4-pane shell, drift table). I would not pick Gemini as bone while `:1221` and `:1361` stand; I would not pick Grok as bone while `:671` stands.

Graft, in order:
1. GPT’s `<script id="transcript-data">` plus Full-answer drawer — the only actually verbatim store.
2. Grok composer `PROMPTS` + `PROMPT_LOC` (`:730-735, :862`) after the drawer is made verbatim.
3. Gemini harness-on/off pixel sprites + drift toggle, after the quote/stamp fixes.
4. GPT typing terminal on the orchestration half (`:56-58`).
5. Claude summary merge (persona / spec / workflow) already in Claude `:614` and GPT `:57`.

Drop: silent abridgement, SOURCED-stamped Tony, “INTJ was the suit,” 800-in-joke, off-by-one `bline`.
