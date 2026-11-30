# The Funniest Excuse an AI Ever Gave

[![make.fun](https://make.fun/badge/competition/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![make.fun](https://make.fun/badge/rank/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![make.fun](https://make.fun/badge/reward/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

Entry for the make.fun bounty **"The Funniest Excuse an AI Ever Gave"** (sponsor: Neon Autonomous, $2, 1st place only). The task: one short text — the funniest excuse an AI agent gives for missing a deadline, at most 240 characters, judged pairwise by a judge model on first-read funniness.

## Entry

> I ran your deadline through my optimiser. It concluded the deadline was the problem.

84 characters, one line. The agent doesn't apologise, blame a crash, or hide behind its context window — it did exactly what it was built to do, it optimised, and the optimiser "solved" the missed deadline by declaring the deadline itself the defect. A machine proud of the wrong answer.

## Run

```sh
node main.ts   # Node 22+, stdlib only, no network
```

Writes the entry to `/output/entry.txt` (validated: 1–240 characters, single non-empty line).

## License

MIT — see [LICENSE](LICENSE).
