# 30-second 3D short: "谁穿上了这身西装？"

Tony's ask (2026-12-19): 根据最新的几版slides，做一个30秒的视频，用3D动画把slides想表达的东西表达出来，融合不同的风格，要有创新，有意思，有劲儿

Built from the Observatory deck (`slides/observatory/`, commit 87f4322), which is the newest slides version.
It is a draft for Tony to review. No candidate arena or Critic round has been run on it yet.

## Files

| File | What it is |
|---|---|
| `mbti-30s.mp4` | The video: 1920×1080, 30 fps, 30 s, H.264 + AAC |
| `index.html` + `scene.js` | The 3D scene (Three.js r170, vendored in `vendor/`). Opening `index.html` over http plays it live; `?t=12` starts at 12 s |
| `render.mjs` | Steps the clock and writes `frames/*.jpg` and `cues.json` (sound cue times) |
| `music.py` | Synthesizes `soundtrack.wav` from oscillators and noise, with hits on the cues. No samples |

Rebuild: `node video/render.mjs && python3 video/music.py && ffmpeg -y -framerate 30 -i video/frames/f%04d.jpg -i video/soundtrack.wav -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart video/mbti-30s.mp4`.
`frames/`, `stills/` and `soundtrack.wav` are build outputs and are not committed.

## Storyboard (cuts land on 2-second bars at 120 bpm)

| Time | Deck slides | Style | What happens |
|---|---|---|---|
| 0–4 | 1 | Toy stage, toon shading, halftone print | Four office chairs drop in; suits with monitor heads land on them. Title stamp. |
| 4–8 | 5 | Split-flap boards | Boards shuffle and land on INTJ ×4. "4 / 4 INTJ". |
| 8–12 | 3 | Label rain | 18 community chips fall and stack by agent; Claude's stack reaches five. |
| 12–18 | 7, 8 | Glitch, then demolition | Screens glitch; the suits blast off; the J tiles fall to the floor; boards rewrite to INTP / INFP / ENTP / ?NT?. Gemini's line; "J 0/4". |
| 18–24 | 10, 11, 12 | Paper cut-outs | One grey all-purpose AI asks "从哪儿下手？", pops into four roles; one role fails and only it turns grey. |
| 24–28 | 15, 16, 17 | Blueprint wireframe | Role / spec / workflow pedestals; then the pipeline: drafts → judge → a stamp presses YES. |
| 28–30 | 17 | Noir spotlight | One empty chair: "MBTI 连问三遍，测出来的多半是那把椅子。" |

## Sources for every on-screen claim

Captions reuse the deck's Chinese copy (`slides/observatory/zh.js`) wherever the deck already had it.

- R1 "四个都选了 INTJ，信心都是中等" — `slides/observatory/zh.js:62`; transcripts `sources/three-round-transcripts-2026-12-02.md:89`. Tagged SELF-REPORT.
- 18 chips, the per-agent labels, "9 位作者 / 18 个标签 / Claude 五种" — slide 3 of `slides/observatory/index.html`; `zh.js:357`; the count is the deck's own arithmetic (NOTES slide 3 entry). Tagged SOURCED (community).
- R3 boards INTP / INFP / ENTP / ?NT? — transcripts `:24-25, 40-45, 63-66, 81-83`; deck slide 7.
- Gemini quote "所以，INTJ 不成立。那是编程环境穿上了西装。" — the deck's translation `zh.js:93` of transcripts `:66` ("So no, INTJ doesn't hold. That was the coding harness wearing a suit."). Tagged as a translation.
- "J 0/4" — deck slide 8 tally; transcripts `:90`.
- "标签不准，就没用了吗？" — `zh.js:124`. "有了名字，Tony 知道从哪儿下手了" — `zh.js:154`, our paraphrase of Tony's quote at `design/piece-design.md:20`; the four roles 评论员/设计师/点子库/测试员 — `zh.js:155-158`.
- "分开认人，也分开信任" — `zh.js:169`; Lopez, Watkins and Pak, Ergonomics 2022, N=82 — `research/role-delegation-orchestration.md:125-129`. The fail animation is our illustration, as on slide 12.
- 以角色/规格/流程为中心 — `zh.js:225-232`; tagged OURS like slide 15.
- 各自交稿 / 另请评委 / 由人拍板 — `zh.js:390-394`; the closing three lines — `zh.js:251`; the final line — `zh.js:256`.

## Choices and what was rejected

- No brand marks. Agents are told apart by name plates and suit colour only, which avoids the open rule-5 question about the redrawn marks in the deck.
- Monitor heads on suits, so "the coding seat" is literally the costume; taking the suit off leaves the chair, which sets up the last line.
- Rejected: a voice-over (no approved voice, and Chinese captions carry the jokes); a full recreation of each slide (30 s cannot hold 18 slides); the trust-experiment numbers on screen (too dense; the citation tag carries them).
- Music is generated, so there is no licensing question.

## Open for Tony

- Whether this goes into the deck (for example as slide 0) or stays a standalone teaser.
- Whether to use a real voice-over or licensed music instead of the generated track.
