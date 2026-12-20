# The Funniest One-Line Excuse for Forgetting a Birthday

[![make.fun bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/nguyenhuong74/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/nguyenhuong74/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b)

> I put your birthday in my phone as 'DO NOT FORGET,' then obeyed it so well I never opened the reminder.

## How it works

`main.ts` (Node 22, standard library only) holds five original candidate excuses in its comments, reviews each one, and picks the winner: the reminder you obeyed so well you never opened it. After a test run, the winning line was tightened to sound like a real friend texting. The program validates that the line is a single line of 1–200 characters, then writes it to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR` (default `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-bday node main.ts
cat /tmp/out-bday/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun/?ref=6nfavmbn) — join with referral `ref=6nfavmbn`.
