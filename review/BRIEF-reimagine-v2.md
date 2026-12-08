# BRIEF — re-imagine the presentation from zero (round 2, four independent entries)

Issued 2026-12-09 by Hermes on Tony's decision. Round 1 produced four versions that all kept the
existing room tour and deck. Tony has thrown those away. **Nothing from the repo may be reused.**

Read this file. Then read nothing else in this repo except the source files you choose to consult
for your own runtime facts — and by default you consult none. Do not ask questions mid-run: decide,
note the decision in your file header, keep going.

## The ban (this is the whole point of round 2)

Forbidden to open, read, copy, quote or imitate:

- every `.html` in this repo — `roomTour*.html`, `review/slides*`, `review/next-*`, `site/index.html`
- every `.md` in this repo except this brief — `AGENTS.md`, `research/`, `design/`, `sources/`,
  `review/*.md`, `roomTourJudge.md`, `CLAUDE.md`
- every asset — `assets/TonyCozyRoom.png`, any sprite, logo, font, palette
- their structure, their copy, their metaphors (the cozy room, the monitors, the "sit down" beat,
  the split-flap letters, the character cards, the receipts ledger, the colour system)

All of it is off limits, including your own `review/next-<you>.html` from round 1. Do not diff
against it, do not "improve" it. Start from a blank file and a blank page.

What you may use: your own memory of the three-round session you personally took part in, and your
own general knowledge. That is it.

## The spine you must present (Tony's original conception, nothing else is fixed)

**Act 1 — the experiment.** Four agents were asked, over three rounds, for their own MBTI type.
Round 1: type, four one-line reasons, confidence. Round 2: what did you polish or fake, which letter
is weakest. Round 3: suppose you never write code again — no repos, no diffs, no checkers — what
survives. All four opened with INTJ. Then they took it apart.

**Act 2 — the bridge.** MBTI is a *tentative* instrument for something intrinsically hard to
quantify. Which is exactly the situation with agent performance: we cannot measure it accurately
either. A crude, honest, self-reported instrument still does real work — it gives you a handle
coarse enough to say "that one, for this job", which is what delegation actually needs. This is the
intellectual centre of the piece. If your version is funny but skips this, it has failed.

**Act 3 — the helicopter view.** Zoom out to orchestration: agent-centric (the agent is the unit;
you name it, give it a remit, delegate to it) versus spec-centric (the specification is the unit;
the executor is swappable) versus workflow-centric (the pipeline is the unit; agents are stations).
Add a fourth frame only if you think it is genuinely real. Say when each one wins and what each one
costs — the trade-off is the content, not the taxonomy.

Order matters: experiment → the measurement insight → the orchestration panorama.

## Truth rules (stricter than round 1, because you have no research file to lean on)

- Quote only **yourself**, and only from memory, and say so in the UI ("from the session, recalled").
  Do not put words in the other three agents' mouths. Refer to them as a group ("all four opened
  with INTJ", "three of the four walked the J back") without inventing lines for them.
- No invented statistics, no invented citations, no invented dates, no fake source links, no fake
  quotes, no fabricated screenshots. A number you cannot ground is a number you do not use.
- Claims about what is true of the world today are phraseable as judgement ("my read is…"), not as
  measurement. Hedge honestly; do not stage false precision.
- Tony's own words and reflections are not available to you — do not invent them. If your design
  needs a personal line from him, mark it visibly as a placeholder for his own words.

## Form: entirely yours

One self-contained HTML file. Any medium that fits in one file is fair: CSS 3D, canvas, WebGL,
generative art, a playable thing, a terminal simulation, a comic, a physical instrument, a game, a
single continuous scroll, sound-free motion, type-only. Inline SVG / data-URI / inline CSS+JS only.

Pick **one** strong idea and execute it deeply rather than piling up features. The test: a person
opens the file, needs no explanation, and by the end can repeat the Act-2 insight in their own
words. Aim for something you would be happy to stand behind in front of a room.

## Hard constraints

- **Your only output file**: `review/reimagine-claude.html` (claude) / `review/reimagine-codex.html`
  (codex) / `review/reimagine-grok.html` (grok) / `review/reimagine-antigravity.html` (antigravity).
  Create nothing else. Edit nothing else. Delete nothing. No `git add/commit/branch/stash/push`.
  Do not read a sibling `reimagine-*.html`; there is no shared design to converge on.
- **Fully self-contained**: no network at runtime, no CDN, no webfonts, no `fetch`, no external
  image or audio files — including this repo's `assets/`.
- **English** UI and copy.
- Works opened directly from `file://`, forward and back, mouse and keyboard, no focus trap.
- No horizontal overflow at 1440×900 or 390×844; must remain legible and usable on a phone.

## Verify before you say done (report the real result)

1. Opens from `file://`. Zero console errors.
2. Advance and go back work by keyboard and by click, at both viewport sizes above.
3. No overflow at either size; no text clipped by its own container.
4. Act 1, Act 2 and Act 3 are all present, in that order, and Act 2 is unmistakable.
5. Grep your own file: no reference to any forbidden path, no fake citation, no invented number,
   no invented quote attributed to another agent or to Tony.
6. Your own artwork/geometry renders — no empty canvas, no broken inline SVG.

## Report on your pane screen — max 5 lines

```
done review/reimagine-<you>.html <bytes>
form: <one line: the medium and the core idea>
act2: <one line: how the measurement insight is carried>
unverified: <the check you could not run, or "none">
```

The full rationale goes in the HTML comment header of your own file.
