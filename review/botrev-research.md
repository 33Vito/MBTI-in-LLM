# Research review · ITEM17-BOTREV · Round 1 of 3

Reviewed the four dispatched v2 files against the dossier, the source notes and the collected transcript. In this report, **T** is `sources/three-round-transcripts-2026-12-02.md`, **D** is `research/mbti-facts.md`, and **X** is `sources/critic-x-notes-2026-12-02.md`. File line numbers below refer to the current review inputs. I walked every slide at 1440×1000 in headless Chrome via `file://` and checked each rendered round's excerpt or transcript body. Next/back worked in all four. Chrome surfaced no runtime exceptions during these runs.

## Grok — BLOCKS

- **Transcript fidelity.** All 12 “Transcript words” bodies differ from their T ranges. Some split the reply between the card and a flattened drawer. Others silently rewrite or omit. At `slidesGrok-v2.html:686`, Claude's R2 “I didn't check sources/.” cuts the rest of the sentence in T:36. At :704, Gemini's R2 changes “résumé—smoothly” to “resume — smoothly” (T:57). At :724, GPT's R3 shortens “NT survives as a description of how I tend to answer” to “NT survives.” (T:83). Keep exact text in drawers, use marked excerpts, and bind each round to its own range, session and date (:672, :690, :708, :726 currently use whole-seat ranges).
- **GPT's endpoint.** The flaps place N and T in positions 1 and 2 (:789–795), although T:81–83 drops positions 1 and 4. Render `_NT_` or a separate two-letter chip.
- **Should fix.** Add visible SOURCED stamps to S9's mechanism and study (:383–391), and mark the arrow as a hypothesis beside the diagram. Keep the strong same-English and hypothetical-no-code notes (:334, :339). Scope “more often” and “often drifts” to observed examples (:678, :714; D:16,22,27).
- **Exercised:** 12/12, R1–R3 pane focus and transcript disclosure, Orca hybrid tab, dictation animation, notes/keys.

## Claude — BLOCKS

- **One altered round quote and an overstated ledger.** 11/12 round-panel excerpts match their source with marked omissions. GPT R2 joins T:78 and :79 with a space and deletes “That shows instruction-following; I polished it into evidence for J.” (:303). Preserve the break and exact quote or select a continuous excerpt. “12 verbatim answers” (:625) describes 12 excerpts. The cast's reworded On/Off copy (:539–549) needs “Summary of self-report” and model/harness/session/date on its receipt, or exact excerpts.
- **Sourced terminal claims.** “Most real setups” (:608) is a prevalence claim. D:68 supports “can combine,” without a rate. The sourced live terminal (:585–589) visually implies real CLI commands. Mark it “illustrative transcript” and point to the brief's actual role split and review cap (brief:14–17), or use recorded commands. Recast the closing “gets you to delegate” (:629) as Tony's experience or the hypothesis in D:62,136.
- **Exercised:** 14/14, focus all three rounds, terminal click-to-complete, notes/keys. Keep the S8 axis tally and properly placed GPT blanks (:515–531), labeling the tally as a count of these self-reports.

## Gemini — BLOCKS

- **Transcript fidelity.** 11/12 “verbatim” bodies differ, with only Claude R1 exact. Grok R1 converts bullets and an em dash (:1172 vs T:14–18). Gemini R2 normalizes “résumé—” (:1215 vs T:57) and Gemini R3's displayed quote substitutes “INTJ was” for “That was” (:1221 vs T:66). S11 also quotes an invented compression of Claude's warning (:1977 vs T:45). Restore exact bodies and literals, label summaries, and show session/date on each round's receipt.
- **Channels and identity.** The cover ties sourced ENTP to “Grok CLI / Grok Bot” and prints unstamped joke titles alongside sourced badges (:1159–1169, :1625–1637). Label ENTP as chat scope, put jokes under OUR JOKE, and use Grok CLI alone for the session (T:3; D:20,31). Put GPT's retained letters in slots 2 and 3 (:1291, :1427–1434; T:81–83). Change “flipped to INFJ” to Claude “more likely INFJ” (:1248; T:38).
- **Sourced additions.** Remove the Dify human escalation node and claimed friction benefit or mark them as extensions (:1347–1352; D:76). The v2 live terminal says “isolated worktrees” (:1851), while T:3 and the build brief describe four main-worktree panes with separate output files. Label the terminal an illustration. Change “Isolation Does” (:1832) to a mechanism heading or mark the trust claim as a hypothesis (D:60–64). Bind the 58.98M figure to the announcement snapshot (D:53).
- **Exercised:** 11/11, R1–R3 focus/disclosures, suit toggle, typing replay and recipe tabs through Dify, notes/keys.

## GPT — BLOCKS

- **Correct the receipts.** S2's four dossier locators are off by one (:25–28). Grok/Claude/Gemini/Codex should be D:20/22/21/23. Gemini's three-source scope is “chat or unspecified” (D:21). `loc()` (:31) points to the first line even where the quote lives later. Use the full round range for a full-answer drawer and the exact quoted line for the card, e.g. Gemini R2 card T:58 / drawer T:56–61, Grok R3 card T:25 / drawer T:24–25.
- **Keep facts outside the joke stamp.** S3 places the two true 4/4 counts under OUR JOKE (:49–50). Put the counts in a transcript-backed caption and keep the “well-attended solo identity” under OUR JOKE. The R2/R3 “Prompt excerpt” strings (:48) paraphrase T:7–8. Use the exact prompts or say “Prompt summary.” Mark the S13 task-discovery line (:59) as Tony's experience or a hypothesis, matching S8 and D:62,136.
- **Exercised:** 13/13, all 12 full-answer dialogs and all 12 short excerpts matched T exactly as bodies/substrings. Opened E evidence, O overview and a jump, and saw late typing start. Strongest reusable transcript implementation.

## Cross-deck bone and grafts

**Bone: Grok's layout and sequence**, conditional on replacing its transcript data. The baseline → three rounds → drift → delegation advances without extra exposition, and the sorter already leads into the later discussion.

1. **GPT:** exact full-answer data and dialogs, with corrected per-round receipts. Use that same data to derive the short quotes.
2. **Claude:** S8's per-axis tally with `_NT_` on the GPT row. Keep the arithmetic visibly scoped to these four answers.
3. **Gemini:** S7's reversible sprite toggle and S10's clickable recipe relay, after removing unsupported nodes.
4. **GPT:** S10/S12's late typing treatment and explicit “illustrative synthesis” caption so Tony has room for his own story.

Across the four, call the outside labels a **sampled baseline**, with no verified factory type. D:20,134 records zero verified defaults in its sample. X:71–78 records one weak ENFJ screenshot claim, which can sit next to that gap as a community report. Keep the second prompt in English as collected, R3 visibly hypothetical, and the new seat reflections separate from T. Tony's older, approved Grok Bot anecdote (`design/piece-design.md:19–20`) and his pending three-round reaction (T:92) are different slots.
