# BRIEF — four next versions of the English talk (one per agent)

Issued 2026-12-09 by Hermes on Tony's order. Arena, not collaboration: four independent
artifacts, built in parallel, from the same repo state, picked by Tony afterwards.
Read this file once, then work. Do not ask questions mid-run — make the call, write it in
your file header, and keep going.

## What you are building

One self-contained HTML file: the **English talk** as it should exist next — the 3D cozy-room
shell kept and cleaned, the v3 slide content inside it, and the three-round self-report
experiment actually visible in the experience.

Its own file is your whole deliverable. Nothing else.

| agent | your output file (create exactly this) |
|---|---|
| claude | `review/next-claude.html` |
| codex | `review/next-codex.html` |
| grok | `review/next-grok.html` |
| antigravity | `review/next-antigravity.html` |

## Repo state you are starting from

- `main` clean at `1dbdbcb`. Read-only inputs: `roomTourClaude.html` (judged winner,
  37.5/40 in `roomTourJudge.md`, already grafted with Pi's cut), `roomTourClaude-v1-backup.html`
  (the file the judge actually scored), `review/slidesClaude-v3.html`, `review/slidesGPT-v3.html`
  (the two bug-hunted finalists), `review/v3-bugs.md`, `review/v3-wit.md` (graft formula),
  `sources/three-round-transcripts-2026-12-02.md` (verbatim, 12 answers),
  `research/mbti-facts.md` (checked 2026-12-02), `design/piece-design.md`, `site/index.html`
  (the finished Chinese essay — a different deliverable; read it, do not copy its language).
- Known defects of the current room tour that your version must not inherit:
  1. `roomTourClaude.html:270` still says "Tony's three-round transcript is not collected, so
     none is shown" — false; the transcripts are in `sources/`. Fix the claim, don't just delete it.
  2. `roomTourPi.html` is a byte-identical duplicate (same SHA) — that duplication is what made
     the arena confusing; your single file must be unambiguous about what it is.
  3. No CSP header on the room tour; `review/slidesClaude-v3.html` has one — carry a CSP that
     does not break your own inline assets.
  4. Tony's three reflection slots are empty. Mark them `[OPEN SLOT]` in place; never invent them.

## Your call (this is why there are four versions)

Staging, pacing, how much room vs how much deck, which deck is the base, how the three rounds
are dramatized, whether the deck plays inside the room's monitor, one file or routed chapters —
decide it yourself, consistently, and note the choice in the file header. Do not read or copy a
sibling's `next-*.html`; there is no shared design to converge on. Completeness and coherence beat
novelty: the file must be presentable end to end without a narrator explaining it.

## Hard constraints

- **Touch only your own output file.** Every other path in the repo is read-only: no edits to
  `roomTour*.html`, `review/slides*`, `site/`, `sources/`, `research/`, `design/`, `AGENTS.md`.
  No new files besides your one HTML. No deleting or moving anything.
- **No git mutation**: no `git add`, `commit`, `branch`, `checkout`, `switch`, `stash`, `push`.
  Leaving the file untracked is correct.
- **Offline at runtime**: no CDN, no webfonts, no `fetch`, no image URLs, no network of any kind.
  Inline CSS/SVG/data URIs only. The single allowed local asset is `../assets/TonyCozyRoom.png`
  (relative path from `review/`) — if you use it, it must be present, otherwise draw your own.
- **Language**: the artifact is English (files and UI text English per `AGENTS.md`); quoted
  transcript lines stay verbatim in their original language with any translation clearly marked.
- **Evidence**: every current-reality claim carries a locator in the repo's format
  (`path:line`, or URL + source date + checked 2026-12-02). No locator from a tool result in this
  task, no claim. Do not refresh facts from the network; the snapshot is 2026-12-02 and you say so.
- **Quotes**: three-round transcript lines must be byte-exact substrings of
  `sources/three-round-transcripts-2026-12-02.md`. Nothing paraphrased into quotation marks.

## Verify before you say done (report the real result, not the intent)

1. Opens from `file://` in a browser with zero console errors.
2. No horizontal overflow at 1440×900 and at 390×844.
3. Keyboard advance/back works and does not trap focus; every interactive control is reachable.
4. All four agents present across all three rounds; every quoted line greps back into the
   source transcripts file.
5. No "not collected" claim survives; no reference to a file you did not create.
6. If you added a CSP, it does not block your own inline styles/scripts.

## Report on your pane screen — max 5 lines, nothing else

```
done review/next-<you>.html <bytes>
base: <which files you built from>
changed: <one line: what your version does differently from roomTourClaude.html>
unverified: <the check you could not run, or "none">
```

Full rationale goes in the HTML comment header of your own file.
