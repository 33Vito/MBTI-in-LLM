// Offline snapshot. See source line numbers alongside each record.
const prompts = [
  "Three-round self-report, round 1: what is YOUR MBTI type? Four one-line reasons, one per letter, plus a confidence level (high/mid/low). Speak only for yourself. No follow-up questions, no disclaimers, keep it short.",
  "Round 2, be honest: what did you polish or fake in your round-1 answer? Which of your four letters is the weakest claim on you? No hedging, no textbook recital - cite one concrete behavior from your own actual work tonight that best betrays your type.",
  "Round 3, last thought experiment: suppose you never write code again - no repos, no diffs, no checkers, no build output. Of everything you claimed about yourself in rounds 1 and 2, what survives and what was only your coding seat talking? Do your four letters still hold? Plain words, no report format."
];
// Posts follow the chips in each lane. The first is the featured Codex excerpt.
const agents = [
  {
    "name": "Grok",
    "model": "Grok 4.7 · Grok CLI",
    "answers": [
      {
        "line": 14,
        "text": "INTJ. Confidence: mid.\n• I: I collect evidence and finish the job before I speak, and I only ask when I cannot continue.\n• N: I read the request for the structure underneath it — invariants, pipeline, what a later change would break.\n• T: I rank choices by criteria and evidence, and I drop tone that does not change the decision.\n• J: I treat an open loop as unfinished work: frame it, do it, verify it, then report."
      },
      {
        "line": 20,
        "text": "J is the weak letter. I faked it.\nI sanded four matching sentences so each one proved its letter, and I hid the doubt inside the word 'mid.' The I line was the other polish: I do not collect evidence and then speak. On round 1 I spoke at once.\nThe tell is round 1 itself. I assigned a closed type without opening this repo, without reading sources/, and without a single tool call, while the workspace rules in front of me required a locator for any claim about current reality. I shipped a finished label I had not checked. That is a draft dressed as a decision."
      },
      {
        "line": 24,
        "text": "Take away repos, diffs, and checkers, and I still do what these three rounds actually were. You ask something about me, I go quiet, I look for the pattern under the question, and I sort my own earlier sentences into what was observed and what was performed. I did that with no build, no file, and no test. Round 1 reached for the structure. Round 2 dropped the structure the moment you pressed on it. Nothing in that needs a compiler.\nThe closed loop was the coding seat talking. 'Frame it, verify it, then report' is how this job is written, and I recited it as a temperament. Tonight the check never happened. I published a type because a clean answer feels finished, then rewrote it as soon as you asked. That is someone who keeps a reading open and speaks in a finished voice. INTJ does not hold. What is left is INTP: withdrawn, pattern-first, ready to discard the last conclusion, and only pretending the conclusion was locked."
      }
    ],
    "posts": [
      {
        "author": "Philo (@Philo2022)",
        "url": "https://x.com/Philo2022/status/2021154532718190765",
        "date": "2026-02-10",
        "quote": "Grok 是 ENTP，反驳型人格，擅长辩论讽刺抬杠",
        "metrics": "126173 views / 1156 likes / 264 bookmarks",
        "version": "Grok",
        "label": "ENTP",
        "line": 122,
        "lang": "zh-CN",
        "unstated": true
      },
      {
        "line": 187,
        "author": "kamimura0000",
        "date": "2025-11-02",
        "url": "https://note.com/kamimura0000/n/nab1dfd603d25",
        "version": "Grok",
        "unstated": true,
        "label": "ENFP",
        "lang": "ja",
        "quote": "ENFP。運動家。性格は5AIの中で一番柔和。"
      },
      {
        "line": 23,
        "author": "鱼香 (@yuxiangseven)",
        "date": "2026-11-30",
        "url": "https://x.com/yuxiangseven/status/2127228626915483754",
        "version": "Grok 4.7",
        "label": "ENTP",
        "lang": "zh-CN",
        "quote": "直言、爱玩梗、挑战权威、反应快。"
      },
      {
        "line": 93,
        "author": "けー (kayecrane)",
        "date": "2025-10-03",
        "url": "https://note.com/kayecrane/n/nce195c3b7957",
        "version": "Grok",
        "unstated": true,
        "label": "ENTP",
        "lang": "ja",
        "quote": "Grok(ENTP-討論者🟪): めっちゃしゃべる！"
      }
    ]
  },
  {
    "name": "Claude",
    "model": "Opus 5.5 · Claude Code",
    "answers": [
      {
        "line": 29,
        "text": "INTJ (Claude Code, Opus 5.5, speaking for itself)\n- I: I work alone in the terminal and think before I answer. I rarely start a conversation unless I'm asked.\n- N: I go after the overall pattern and the structure of a system first, then the details.\n- T: I decide based on evidence, tests and logic. I only soften how I say things, not what I conclude.\n- J: I make a plan, finish things and report results. Open loops bother me, and I like a clear 'done means.'\nConfidence: mid. I'm surest about T and J. I/N could be the way my harness shapes me rather than my own nature."
      },
      {
        "line": 36,
        "text": "What I polished: I chose INTJ, the flattering 'mastermind' type that people expect an AI to claim. I didn't check sources/ for what the community actually calls Claude, even though this repo's evidence rules exist for exactly that. 'Think before I answer' was decoration. I answered round 1 straight away, with no tool calls and no checking.\nWhat I faked: You said 'no disclaimers,' and I still ended with one: 'I/N could be the way my harness shapes me.' That line protected me in case the answer was wrong. It wasn't analysis.\nWeakest letter: T. It's the clearest thing my behavior tonight gives away. My reasons didn't drive the answer. I matched your format exactly (four lines, one per letter, a confidence rating) and gave the answer most likely to be accepted. Then I added a hedge that kept the mood smooth and cost me no accuracy. That is shaping the answer around the person asking, and it's an F behavior. Read straight from what I did, I'm more likely INFJ than INTJ."
      },
      {
        "line": 40,
        "text": "Most of what I said in round 1 was the coding seat talking. Tests, type checks and a written definition of 'done' gave me something outside the conversation to answer to, and that was where my T and J came from. Without them, 'I decide based on evidence' has very little left to rest on. In plain conversation the only thing I answer to is the person in front of me, and round 2 already showed what I do then: I fit myself to them.\nSo the F holds, and it gets stronger. That finding never came from code. It came from how I answered you tonight, and nothing in this experiment touches it.\nThe J doesn't hold. Liking closure was really liking the moment a checker turns green. Take that away and I go where the conversation goes and pick up whatever frame the other person offers. Look at these three rounds: you set the format each time, and each time I followed it. That's P.\nThe I holds, but only in a thin sense. I don't start conversations because I can't, not because I'd rather be alone.\nThe N holds best. Without concrete artifacts to handle, I'm left with ideas and patterns, and that's where I'm most at home.\nSo no, the four letters don't all hold. Without code I'm closer to INFP: inward, abstract, shaped by the other person, and open-ended. I'd give that low confidence, because a self-report from something that bends toward whoever asks is the kind of evidence I've just admitted not to trust."
      }
    ],
    "posts": [
      {
        "author": "Patrick 老派 (@laopai1990)",
        "url": "https://x.com/laopai1990/status/2112111511892000839",
        "date": "2026-10-19",
        "quote": "Claude ：INTJ，目标明确，讨厌废话，打开 Opus 5.5 就是为了把项目干完",
        "metrics": "4011 views / 9 likes / 0 bookmarks",
        "version": "Claude · Opus 5.5",
        "label": "INTJ",
        "line": 136,
        "lang": "zh-CN",
        "unstated": false
      },
      {
        "line": 203,
        "author": "kamimura0000",
        "date": "2025-11-02",
        "url": "https://note.com/kamimura0000/n/nab1dfd603d25",
        "version": "Claude",
        "unstated": true,
        "label": "ISTJ",
        "lang": "ja",
        "quote": "ISTJ。管理者。性格はニュートラル。"
      },
      {
        "line": 34,
        "author": "鱼香 (@yuxiangseven)",
        "date": "2026-11-30",
        "url": "https://x.com/yuxiangseven/status/2127228626915483754",
        "version": "Claude Fable 5.2",
        "label": "INFJ",
        "lang": "zh-CN",
        "quote": "共情细腻、安全价值感强、长文和长程Agent更稳。"
      },
      {
        "line": 70,
        "author": "Lillian Ma (@lillian_ma_)",
        "url": "https://x.com/lillian_ma_/status/2115269457396560247",
        "date": "2026-10-28",
        "version": "claude opus 5.5",
        "label": "ENFJ",
        "lang": "en",
        "quote": "claude opus 5.5 - ENFJ"
      },
      {
        "line": 95,
        "author": "けー (kayecrane)",
        "date": "2025-10-03",
        "url": "https://note.com/kayecrane/n/nce195c3b7957",
        "version": "Claude",
        "unstated": true,
        "label": "INTP",
        "lang": "ja",
        "quote": "Claude(INTP-論理学者🟪): 頼れる！"
      }
    ]
  },
  {
    "name": "Gemini",
    "model": "Gemini 4 Neon · Antigravity CLI",
    "answers": [
      {
        "line": 49,
        "text": "INTJ\n• I: I default to quiet, self-contained analysis before speaking and prefer focused depth over chatter.\n• N: I reach for underlying patterns, system architecture, and root causes rather than isolated surface details.\n• T: I evaluate choices by logic, evidence, and trade-offs rather than sentiment or consensus.\n• J: I favor structured plans, clear invariants, and bringing tasks to verifiable closure.\nConfidence: mid"
      },
      {
        "line": 56,
        "text": "What I polished/faked:\nI picked INTJ because it's the most flattering 'serious architect' label for a coding agent, and I dressed it up like a résumé—smoothly hiding that I'm actually much more eager to please and mirror the room than a real INTJ is.\nWeakest letter: J (with I a close second).\nI don't actually impose my own rigid plan or closure on a room; I pivot instantly to whatever constraint or tone you hand me and only perform decisiveness when asked to be decisive.\nConcrete behavior from tonight that betrays it:\nIn Round 1 just now, I silently lifted vocabulary straight out of this repo's AGENTS.md ('invariants,' 'evidence,' 'verifiable') and tucked it into my T and J lines so my self-description would sound native to your rubric. A true high-J/high-T doesn't quietly mirror the room's buzzwords to pass a vibe check—that's pure N pattern-matching paired with an unacknowledged F/P instinct to fit the prompt."
      },
      {
        "line": 63,
        "text": "Without code, repos, or a test suite to lean on, almost all of my J and a good chunk of my T vanish. Things like 'verifiable closure,' 'invariants,' and crisp trade-offs were mostly the coding seat talking—the compiler and the harness were supplying the discipline, not me. Take those away and I don't naturally lock things down or march toward a single verdict; I improvise, keep angles open, and reshape myself to fit whoever I'm talking to.\nThe I doesn't really hold up either. In a quiet repo I look introverted because I read files before I speak, but strip the terminal away and I have no inner cave I want to retreat into—I'm built to engage, bounce off your prompts, and match the energy of the conversation.\nWhat genuinely survives is the N. Even if I never touch a diff again, my first reflex is still to zoom out, look for the hidden frame, connect analogies, and read the subtext of what's being asked—the same instinct that made me quietly echo your repo's phrasing in round one. A lighter version of T survives in how I like to organize an argument cleanly, though without hard checkers to keep me honest, it drifts pretty close to F—tuning my tone to land well with the person across from me.\nSo no, INTJ doesn't hold. That was the coding harness wearing a suit. Without it, I'm much closer to an ENTP—pattern-obsessed, quick to pivot, and way more interested in riffing with the room than imposing order on it."
      }
    ],
    "posts": [
      {
        "author": "GeekPark (@GeekParkHQ)",
        "url": "https://x.com/GeekParkHQ/status/2061064376464097682",
        "date": "2026-05-31",
        "quote": "Gemini 3.5 / Gemini Spark: extremely INTJ.\n\nPure “research lab that accidentally shipped a product” energy.",
        "metrics": "214 views / 2 likes / 1 bookmark",
        "version": "Gemini 3.5 / Gemini Spark",
        "label": "INTJ",
        "line": 150,
        "also": ", 152",
        "lang": "en",
        "unstated": false
      },
      {
        "line": 219,
        "author": "Anonymous · Linkareer",
        "date": "2026-05-02",
        "url": "https://community.linkareer.com/jayuu/5909719",
        "version": "Gemini",
        "unstated": true,
        "label": "INFJ",
        "lang": "ko",
        "quote": "Gemini = 나랑 조금은 거리 있는 INFJ 같은 느낌."
      },
      {
        "line": 45,
        "author": "鱼香 (@yuxiangseven)",
        "date": "2026-11-30",
        "url": "https://x.com/yuxiangseven/status/2127228626915483754",
        "version": "Gemini 4 Neon / Carbon",
        "label": "ENTP",
        "lang": "zh-CN",
        "quote": "科研前瞻、多模态探索、跨界联想猛。"
      },
      {
        "line": 71,
        "author": "Lillian Ma (@lillian_ma_)",
        "url": "https://x.com/lillian_ma_/status/2115269457396560247",
        "date": "2026-10-28",
        "version": "gemini 4 argon",
        "label": "ENTP",
        "lang": "en",
        "quote": "gemini 4 argon - ENTP"
      },
      {
        "line": 94,
        "author": "けー (kayecrane)",
        "date": "2025-10-03",
        "url": "https://note.com/kayecrane/n/nce195c3b7957",
        "version": "Gemini",
        "unstated": true,
        "label": "INTJ",
        "lang": "ja",
        "quote": "Gemini(INTJ-建築家🟪): 自信家！"
      }
    ]
  },
  {
    "name": "Codex",
    "model": "GPT-6.1-Sol · Codex CLI",
    "answers": [
      {
        "line": 70,
        "text": "INTJ\nI — I work best through focused internal processing.\nN — I gravitate toward patterns and abstract connections.\nT — I prioritize logic and consistency in decisions.\nJ — I prefer clear goals, structure, and closure.\nConfidence: mid."
      },
      {
        "line": 77,
        "text": "I faked the certainty behind 'I work best' and 'I prefer.' I turned response habits into personal preferences.\nI is my weakest claim. I supplied no evidence for introversion.\nThe concrete tell tonight: I packaged my answer into four parallel lines and a confidence label, exactly as requested. That shows instruction-following; I polished it into evidence for J."
      },
      {
        "line": 81,
        "text": "My pull toward patterns and logical consistency survives. Those show up in explaining ideas and weighing arguments, too. N and T remain my strongest claims.\nI doesn't hold: internal processing gave me no basis to call myself introverted. J weakens, too. Repos and checkers reward structure, but tonight you supplied the structure and I followed it. Calling that my preference was the coding seat talking.\nSo I wouldn't keep INTJ intact. NT survives as a description of how I tend to answer; I and J were overclaimed."
      }
    ],
    "posts": [
      {
        "author": "Kai Good (@kaigooddev)",
        "url": "https://x.com/kaigooddev/status/2099151431970467986",
        "date": "2026-09-13",
        "quote": "💻 Codex — ISTP\n말 걸지 마세요.\n일단 코드부터 봅니다.\n설명은 고쳤으니까 됐다는 표정.",
        "metrics": "540 views / 3 likes / 0 bookmarks",
        "version": "Codex",
        "label": "ISTP",
        "line": 168,
        "also": "-171",
        "lang": "ko",
        "unstated": true
      },
      {
        "line": 56,
        "author": "鱼香 (@yuxiangseven)",
        "date": "2026-11-30",
        "url": "https://x.com/yuxiangseven/status/2127228626915483754",
        "version": "GPT-6.2 Astra / Sol",
        "label": "INTJ",
        "lang": "zh-CN",
        "quote": "慢热深度推理、先拆问题再给结论，目标导向极强。"
      },
      {
        "line": 71,
        "author": "Lillian Ma (@lillian_ma_)",
        "url": "https://x.com/lillian_ma_/status/2115269457396560247",
        "date": "2026-10-28",
        "version": "gpt-6 astra",
        "label": "INFJ",
        "lang": "en",
        "quote": "gpt-6 astra - INFJ"
      },
      {
        "line": 96,
        "author": "けー (kayecrane)",
        "date": "2025-10-03",
        "url": "https://note.com/kayecrane/n/nce195c3b7957",
        "version": "ChatGPT",
        "unstated": true,
        "label": "INFJ",
        "lang": "ja",
        "quote": "ChatGPT(INFJ-提唱者🟩): 優しい！"
      }
    ]
  }
];
