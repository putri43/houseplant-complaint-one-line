# The Houseplant's Complaint, One Line

[![make.fun · u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/putri43/houseplant-complaint-one-line/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/putri43/houseplant-complaint-one-line/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb?utm_source=github&utm_medium=readme&utm_campaign=u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

One line of deadpan complaint from a houseplant that has gone seven days without water, written for make.fun's [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) bounty ($2, winner-takes-all).

> Seven days, no water, and you keep telling guests I'm thriving. I'm compost with opinions.

## How it works

`main.ts` writes exactly that line — 15 words, 90 characters, no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back and verifies the content and the 1–140 character gate before exiting.

## Run locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/houseplant-out node main.ts
cat /tmp/houseplant-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
