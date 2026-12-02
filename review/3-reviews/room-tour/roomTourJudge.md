# Room Tour Judge Report

Judge: independent third-party review (read-only). Date: 2026-12-02.
Scope: `roomTourGemini.html`, `roomTourClaude.html`, `roomTourCodex.html`.
Reference: `assets/TonyCozyRoom.png`, `research/mbti-facts.md`, `design/piece-design.md`.
No repo files other than this report were modified. No git commands were run.

## 0. Method and raw checks

All checks ran from the repo root with quoted output.

**Byte size** `wc -c roomTourGemini.html roomTourClaude.html roomTourCodex.html`

| File | Bytes | DOM nodes | CJK chars | JS parse | Inline script | Exceptions in session |
| --- | --- | --- | --- | --- | --- | --- |
| `roomTourGemini.html` | 99,652 | 464 | 0 | `node --check` OK | 57,334 chars | 92 (ReferenceError, repeating) |
| `roomTourClaude.html` | 43,452 | 1,804 | 0 | `node --check` OK | 22,913 chars | 0 |
| `roomTourCodex.html` | 296,352 | 34 | 0 | `node --check` OK | 5,667 chars | 0 |

- **CJK check**: every inline `<script>`, style and text node was scanned with
  `[\u3000-\u303f\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uff00-\uffef]`. Result: 0 matches in all three files, comments included.
- **Offline check** (Chrome DevTools Protocol `Network.requestWillBeSent`, page reloaded under headless Chrome 158):
  - Gemini: `["file:///.../roomTourGemini.html"]` only.
  - Claude: `["file:///.../roomTourClaude.html"]` only. Its ten `https://` strings are `<a href>` citations, not loaded resources.
  - Codex: `["file:///.../roomTourCodex.html", "data:image/webp;base64,..."]` (one 286,359-char inline image).
  No CDN, no `fetch`, no `XMLHttpRequest`, no `@import`, no external font or script in any file.
- **Live browser**: headless Chrome (`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, v158) driven over CDP with real clicks, keys, wheel events and screenshots at 1440x900 and 430x860.
- **Frame cadence** (1.5 s `requestAnimationFrame` sample): all three measured p50 16.7 ms / p95 16.8 ms. Headless SwiftShader cannot separate them, so smoothness below is judged from code and pixel behaviour, not from that number.

**The one hard defect found.** `roomTourGemini.html` throws, every ~100 ms, for the whole session:

```
ReferenceError: updateTex is not defined
    at frame (roomTourGemini.html:1719:7)
```

`updateTex` is declared at line 941 inside the room-builder scope that closes at line 1449, while `frame()` at line 1664 lives outside it. Consequences: the five animated screen textures never refresh (the monitors are frozen), roughly one frame in ten is aborted before `gl.drawElements`, and the console is spammed continuously. The animation still advances because `requestAnimationFrame(frame)` is the first statement in `frame()`, so the bug hides from a casual viewing.

## 1. Score table

| File | Bytes | 1. Fidelity & Cozy Atmosphere | 2. Animation & Presentation Flow | 3. Lightweight, Offline & Engineering | 4. Readiness, Honesty & English-only | Total /40 |
| --- | --- | --- | --- | --- | --- | --- |
| `roomTourClaude.html` | 43,452 | 9.0 | 9.5 | 9.5 | 9.5 | **37.5** |
| `roomTourGemini.html` | 99,652 | 8.0 | 8.5 | 7.5 | 8.5 | **32.5** |
| `roomTourCodex.html` | 296,352 | 9.0 | 6.5 | 6.5 | 7.0 | **29.0** |

## 2. Per-file findings

### `roomTourClaude.html` — 37.5 / 40

**Fidelity & cozy atmosphere — 9.0.** A CSS-3D room (`perspective` + `translate3d`/`rotateY`, 24 inline SVGs) that reproduces the reference arrangement closely: the L-shaped desk with both legs, five screens in the reference order (portrait, 21:9, small centre, 540 px main, laptop on a riser), both wall pieces ("Another video or another game?" and "To code or not to code"), the hanging plant, the cat with headphones, the mug, the book stack, the small plush, the pink under-desk glow and the desk clock (which ticks, 15:27 in my capture). It is stylised, not photoreal, and it adds a real office chair the photo does not have. Warmth is consistent across the page background and slide paper.

**Animation & presentation flow — 9.5.** The strongest mechanic in the whole set: on "Sit down" the chair physically rolls in (`CH0` to `CH1`, rotated -70 degrees), the camera follows it, the chair is hidden as the view drops to seat height, the room "wakes" (screens light up), then the camera settles on the 540 px main screen. From the seat, `VIEWS = [A,B] [C,B] [D] [E,D]` gives true one-screen and two-screen glances with "Look left/right", arrow-key and click navigation. Diving renders the 11-slide deck *inside that monitor* in perspective, and leaving the deck mirrors the last slide back onto the physical screen (`mirror()`), so the room and the talk stay one object. Escape returns to the desk. Verified: 11/11 slides via `#bNext`, `#bOut` correctly returns to the seated desk view.

Minor: the sit sequence is ~4.7 s (a "Skip animation" control appears, good), the `#bNext` button keeps a visible focus ring, and the opening HUD is a single "Sit down" button, which is clear but not self-explanatory for a cold audience.

**Lightweight & engineering — 9.5.** 43 KB total, roughly 22.9 KB of JS, 1,804 DOM nodes, zero console messages, zero exceptions. Built-in extras that most presenters will actually use: hash deep links (`#desk0..3`, `#s1..11`), `Esc` semantics, focus management on deck entry, `aria-live` index, `aria-label` on screens and controls, `prefers-reduced-motion` support (`calm` path short-circuits every animation), and a `tall()` layout mode that scales a 430 px deck instead of the 1280x720 stage. All 11 slides fit the stage exactly (clientHeight 720 = scrollHeight 720 at 1440x900); verified in a loop over all slides.

**Readiness, honesty & English-only — 9.5.** 0 CJK characters. The fact/joke distinction is the clearest of the three: a defined "Community label" chip versus a dashed "Our joke" chip, explained on slide 2 before any card uses them, and every card carries a "Counter-evidence" paragraph with source counts and locators (`mbti-facts.md:20, 25, 31, 60`). Counterexamples are not hidden: Grok 4.7's 23/50 INTJ, 12 ISTJ, 15 tied; Gemini's ENTJ reports; Claude's chat INTP vs code INTJ; Codex's Astra 45/100 ISTJ vs Sol 79/100 INTJ. It states the losses plainly on the last slide: no representative vote shares, no default-type reports for Grok Bot / Grok Build TUI / Antigravity / Gemini CLI, and "Tony's three-round transcript is **not collected**, so none is shown". The Tony quote appears with "our English translation of the Chinese original", i.e. attribution of the translation, and the anecdote is fenced as non-causal ("we found no test of whether that is causal").

Ding: the ten external URLs exist as link targets, so a literal "zero external URL strings" reading fails even though nothing is fetched.

### `roomTourGemini.html` — 32.5 / 40

**Fidelity & cozy atmosphere — 8.0.** This is the only file with a genuine hand-built 3D scene: a custom WebGL2 renderer (VAOs, one shader, mesh list, canvas-generated textures) and the L-desk with five screens in the reference order, plus both wall pieces, the desk clock at 18:47, books, a mug, a cat silhouette with "Z z z" and headphones, and a warm point-lit corner. The composition is recognisably the same room. Weaknesses: flat low-poly shading makes surfaces plastic; the hanging plant is a scatter of detached green quads that reads as a rendering glitch from the overview; the "To code or not to code" frame glows lime rather than warm; the mug/books are crude; the seated caption says "from the chair" while no chair geometry exists (only two `chair` mentions in the file, both comments/copy); and the "Sit Down" stop lands the camera very close to one monitor, which is a poor stage picture.

**Animation & presentation flow — 8.5.** The step model is the clearest of the three for a live talk: five explicit stops (Overview, Sit Down, Left Pair 1+2, Right Pair 4+5, Dive Slides) with Prev/Next, `0-4` hotkeys, easing between poses, drag-to-look, hover tooltips on screens, click-a-screen-to-go-there, and `#stop=0..4` / `#slide=0..2` deep links. Stops 2 and 3 genuinely show two screens at once with readable content ("all code is slop" video panel, Orca memory panels, the four-panel roster, HERMES AGENT laptop). The dive cross-fades into HTML slides at 82 % of the camera move, and `Esc` returns to stop 3. Dings: the "sit down" is a camera-only move; the room HUD is never hidden in slide mode (on 430x860 it sits on top of the cards and its buttons overlap body text); and the HUD duplicates the top bar's "Back to Desk".

**Lightweight & engineering — 7.5.** 99.6 KB is a very reasonable price for a from-scratch WebGL2 scene, and the file declares a strict CSP (`default-src 'none'`, inline styles/scripts, `img-src data:`) which is the best isolation posture in the set — Claude and Codex have no CSP. But it ships a real, continuously firing bug (the `updateTex` scope error above) that kills the advertised "live screens" and drops draw calls, plus a `WebGL2 Unavailable` fallback that only offers "Open Slides Directly". Responsive behaviour is the weakest: the slide HUD overlaps content on narrow viewports.

**Readiness, honesty & English-only — 8.5.** 0 CJK characters. Strong honesty hardware: per-card Evidence & Counterexamples drawers, an explicit "Our joke" stamp beside every "Community · Chat N src / Harness 0 src" badge, `[unverified]` inline for the causal claim and the editorial casting, and the Tony quote with "confirmed quote, translated from Chinese, 2026-12-02". The three-round slide is honest to the point of being a template: all 12 slots read "[Uncollected] — Paste Grok Round 1 verbatim here. Baseline: Chat 3 src ENTP vs AgentTune blind 23/50 INTJ". That is accurate, but presenter instructions ("Paste ... here") are visible in the published artifact, and the compressed badge grammar ("Chat 3 src") needs a spoken gloss on stage. There is no clickable source list and no dated locator an audience member could check; sourcing is by internal dossier reference only.

### `roomTourCodex.html` — 29.0 / 40

**Fidelity & cozy atmosphere — 9.0.** It is literally the reference photograph: one 286 KB inline WebP of the room, framed on a dark page, with an overlaid "MBTI-in-LLM" plate positioned on the main monitor and a "HERMES AGENT" laptop. Fidelity is therefore exact (L-desk, five screens, both wall pieces, plant, warm lamps). The costume, however, is a framed photo rather than a built environment, and the letterboxed slide area plus the dark chrome make the "cozy room" a picture on a page, not a place you are in.

**Animation & presentation flow — 6.5.** Three beats: Room overview, "Take a seat", "Look right", then the slides; each beat is a CSS transform zoom plus a caption ("Look to your right. Tonight's slides are up."). It is coherent and very cheap to run, and the stage-direction copy is the most presenter-friendly writing in the set. But there is no two-screen glance stage, only a single monitor dive, and the zoom is applied to a raster image: at "Take a seat" the monitors are visibly soft and at "Look right" the main monitor is badly upscaled (image is ~2x its native pixels). Only three slides, so the "natural dive and back" is short.

**Lightweight & engineering — 6.5.** Tiny code (34 DOM nodes, 5.7 KB of JS), zero console messages, zero exceptions, clean `<article inert>` handoff, `aria-live` position, real `<button>`s and `#back`/`#next` state. But 296 KB for a 3-slide talk is 6.8x Claude, 3x Gemini, almost all of it one image, and there is a real layout defect at the default 1440x900:

```
slide 1: paperClientHeight 585, paperScrollHeight 780
row bottoms: Grok 560 (visible) | Gemini 606 (visible) | Claude 678 (hidden) | Codex 751 (hidden)
paper bottom edge: 663
```

Two of the four roster rows are clipped on first paint. `overflow:auto` and a 195 px `scrollTop` maximum make them reachable by mouse wheel (verified: wheel moved 0 -> 195), but there is no scrollbar, no "more" affordance, and the arrow keys are bound to slide changes, so a presenter advancing with the keyboard never sees them.

**Readiness, honesty & English-only — 7.0.** 0 CJK characters, and the copy is careful: counts are attributed ("Three chat sources report ENTP. At a Tokyo hackathon, the creator assigned types to the Grok Bots, including ISTJ for the one handling operations"), the Astra/Sol split is spelled out, and slide 1's source line says "Our own three-round comparison has no collected results." Against the rubric it is the thinnest: there is no Tony quote at all, so the "Tony quote translation attribution" element is simply absent; there is no per-card separation of community label versus our joke (one "Our running joke" line on slide 2 only); no external or dated source locator, only `research/mbti-facts.md, lines 16-27`; and the clipped first slide is the artifact's own admission that it was not proofed at the default viewport.

## 3. Cross-check notes

- Facts tripped against `research/mbti-facts.md` and `sources/critic-x-notes-2026-12-02.md` and came out consistent in all three files: Grok chat ENTP 3 sources / Bot default 0; Gemini chat INTJ 3 (plus ENTJ 2) / Antigravity 0; Claude chat INTP 2, Claude Code-subagent INTJ 2; Codex ISTJ 2 with Sol 79/100 INTJ and Astra 45/100 ISTJ; AA-PersonalityBench Gemini 92/35/70/88, Claude 73/19, GPT 7/30. No file invented a default MBTI for Grok Bot, Antigravity, Gemini CLI or Grok Build TUI.
- All three keep the "model temperament versus harness gear" split from `design/piece-design.md`, and all three keep the Grok Bot "factory ENFJ" example on the joke side.
- Only Gemini ships a strict CSP. Only Claude has a sources slide and reduced-motion support. Only Codex has `aria-live` page/position announcements on the paper.

## 4. Overall winner

**`roomTourClaude.html`** (37.5 / 40).

Rationale, in order of weight:

1. It is the only candidate whose core mechanic ties the two halves of the piece together. The desk *is* the stage: the chair rolls in, you sit, you glance at one or two screens, the deck renders inside the monitor you are facing, and on exit the last slide is left mirrored on the physical screen. Gemini animates a camera around a room and then replaces it with a flat overlay; Codex zooms a photograph and then replaces it with a paper card.
2. It is the only one with nothing broken. Zero exceptions, zero console noise, all 11 slides fit, every entry and exit path verified, plus deep links, keyboard, touch, reduced motion and a tall layout.
3. It is the most honest at the least cost. The "Community label" / "Our joke" chips are taught before they are used, each card carries counter-evidence with a line locator, and the closing slide names what was not found and states that the three-round transcript is *not collected*.
4. It is the cheapest to extend: 43 KB, one deck `<template>`, one `VIEWS` array, one `screens` map. A future maintainer can add a slide or a desk view without touching the camera maths.

Gemini is the better *demo* of a 3D room and the better *stage-managed* talk, and it should be the source of the graft picks below; it loses on a live scoping bug and on room-surface fidelity. Codex is photographically exact and has the best stage-direction copy, but it is a 296 KB illustrated leaflet with a clipped first slide, no Tony quote and no two-screen beat.

## 5. Top 3 graft picks (into the winner)

1. **A visible stop/position HUD with deep links** (from `roomTourGemini.html`). Claude's desk state shows only the current screen name; Gemini shows a persistent `STOP 3 · SCREENS 4+5` readout plus five labelled stops and `#stop=` / `#slide=` URLs. Graft the labelled stop strip and the rehearsal deep link (`#stop=`, `#slide=`) onto Claude's `VIEWS` model so a presenter can jump to any beat (opening, seat, each pair, deck) and can see where they are from the back of a room. Keep Claude's "colour follows the real chair/camera" logic; do not copy Gemini's always-on HUD into deck mode, which is exactly the bug that overlaps cards at 430 px.
2. **Data-bearing room screens with hover labels** (from `roomTourGemini.html`). Gemini's monitors render the actual roster, source counts and AA scores, and hovering a screen names it and its content. Claude's room screens show generic blurred code. Graft Gemini's "room as evidence surface" idea into Claude's `screens[]`: draw the community count and the two-layer badge onto the physical monitors, and add the hover tip with `name + source count`, so the glance stops carry the thesis instead of decoration.
3. **Presenter stage directions plus a short talk cut** (from `roomTourCodex.html`). Codex writes the operator's next line into the caption ("Look to your right. Tonight's slides are up.") and compresses the whole argument into three slides. Graft both: give Claude's HUD a directive caption per state ("Seated. Two screens to your left.") rather than a status string, and add a `#short` mode that plays the 3-slide version of the deck (four seats / who gets the assignment / one job three ways) for a time-boxed run, while keeping the 11-slide full deck as the default.
