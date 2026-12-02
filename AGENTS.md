# MBTI-in-LLM — agent instructions (workflow v2026-12-02-b, arena pipeline v1)

Product: a humorous three-part piece about the four model+harness "characters"
(Grok, Gemini, Claude, Codex): their community MBTI labels, why agent
anthropomorphism helps (context/memory management → trust → delegation), and
agent-centric vs spec-centric vs workflow-centric orchestration (Grok bot wave,
Orca bot mode as fresh cases).

Grounding sources live in `sources/` (add new fetches there with fetch date in the filename).

## Roles

Workers (Orca bots; each owns its artifact end to end):
- Research Bot — facts, sources, re-checks; owns `sources/` and `research/*.md`
- Design Bot — presentation form, tone, structure, UI copy; owns `design/`
- Coding Bot — code, technical design; owns the app/site that renders the piece
- Critic Bot — independent second opinion on artifacts it is asked about; owns nothing

Reviewers/candidates (main-workspace agents in this repo, one per family):
codex, antigravity, claude, grok. They run as arena candidates and peer reviewers,
never as final authors.

## Production pipeline (arena logic, one pass per artifact)

A. Frame — the owner bot writes the artifact spec + rubric (3-6 gradeable criteria
   for THIS artifact) before launching anything. Tony's verbatim ask heads the task.
B. Fan out — run candidates in parallel, each in its own output path
   (worktree or `arena/<artifact>/candidate-<n>/`): the owner bot's own subagents
   plus the paired main agent's independent draft. Candidates see the task and the
   grounding, not the rubric. Each returns the artifact + a short rationale naming
   alternatives it rejected.
C. Cross-judge — one read-only judge from a different model family than the owner
   scores every candidate against the rubric, criterion by criterion, and recommends
   a base. The paired main agent reviews the same artifact in this step.
D. Pick — the owner reads every candidate end to end and picks the base a future
   maintainer (or the next draft) can extend without breaking invariants.
   Judge disagreement must be resolved by re-reading, not by averaging.
E. Graft — fold 1-2 worth-keeping parts from each losing candidate by hand, into one
   coherent voice. Mechanical pasting is forbidden.
F. Verify — verify the synthesized artifact like any new output; then at most
   2 Critic rounds per artifact id (round 2 only if round 1 said `blocks`).
   Still disputed after round 2 → both sides go to Tony verbatim, dispatch stops.

## Evidence rules (all agents)

- Claims about current reality carry a locator: `[checked: URL + section + source date
  + date checked | path:line | command + key output]`, or `[from @bot]`, or `[unverified]`.
  A locator must come from a tool result in the same task.
- MBTI labels: distinguish "community says" (screenshot/post link + date) from "our joke".
  Humor is allowed to be wrong only when the factual baseline beside it is right.

## Delivery rules (v2026-12-03)

From the four-bot consultation on items 17, 41 and 44; Tony approved all five on item 44
(e475). They apply to any deliverable handed over in this project.

1. An acceptance binds a committed snapshot. A review or an acceptance names the file's
   path, the commit that holds it, its sha256, the review scope, and any unresolved
   exclusions. Any later byte change voids it; an earlier PASS stays scoped to the bytes
   it actually saw. A hash typed into a note is not an acceptance, and a PASS on bytes
   absent from git is void, not stale.
2. Commit before review. Bytes that cannot be reopened from git get no PASS, because
   nobody can re-check them later.
3. Finished work lives at a stable top-level path. `review/` holds records only, and
   readers are never routed into it by redirect. Exception: `slides/index.html` may
   redirect into `review/` until the deck is promoted, because Tony chose to keep that
   redirect for now (item 44, e475).
4. A sourced quote's visible version is copied from that quote's own source, or says the
   source stated none. Our own model and harness names appear only on a line marked as
   ours. An owner's editorial choice does not turn editorial metadata into source fact.
5. Nothing promotes to a reader path while it carries mismatched source labels,
   unlicensed third-party material, or unfilled owner placeholders.

## Repo conventions

- Branches: `feat/<slug>`, `draft/<slug>`, `docs/<slug>`. Pushing a branch is fine;
  PR, merge to default, tag, deploy need Tony's explicit yes.
- Never: weaken/delete tests to pass, skip hooks, force-push, rewrite shared history,
  commit secrets or .env.
- Files and code: English. Published copy (the piece itself, UI text): Simplified
  Chinese, identifiers/URLs/versions verbatim.
- "Done" for code: tests + type check run with quoted output, artifact actually opened
  from its entry point. No evidence, no "done".

## Task routing

- Tony asks a bot directly → that bot owns it and reports to Tony.
- Tony asks Chief Bot, or the task spans bots → Chief splits by owner, dispatches with
  Task id / artifact id / goal / done-means, waits for upstream replies before sending
  dependent pieces, relays answers under each bot's name, closes the task.
