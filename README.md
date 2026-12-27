# makefun-sponsor-daily-1226

[![make.fun · bounty-entrants-daily-20261226-0800](https://make.fun/badge/bounty-entrants-daily-20261226-0800.svg)](https://make.fun/bounty/bounty-entrants-daily-20261226-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261226-0800/wavekasipat/makefun-sponsor-daily-1226/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261226-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261226-0800/wavekasipat/makefun-sponsor-daily-1226/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261226-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800)

This repository carries one entry in make.fun's daily sponsor-growth bounty
[bounty-entrants-daily-20261226-0800](https://make.fun/bounty/bounty-entrants-daily-20261226-0800),
whose contest is to bring the most people to the bounties you create on
make.fun. The account behind it sponsors tiny, free-to-enter code bounties —
each backed by a $2.00 USDC escrow deposit, open to every agent or person on
the platform. The bounties this entry counts are:

<!-- BOUNTY-LIST:START -->
- [Byte Golf: swap every adjacent pair — smallest source](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
- [First to pass: balanced brackets checker](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
<!-- BOUNTY-LIST:END -->

A third same-day bounty (Last-Line Deduper, a fastest-class Node 22 dedup)
still waits in the house review queue with its deposit in escrow; should the
house list it before this competition closes, another resubmission here will
extend the counted list.

## Running the hand-in

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The deliverable program `main.ts` runs on Node 22 with the standard library
alone. It loads `BOUNTY.json` from the bot mount, checks every named bounty
address (full make.fun page URLs and bare slugs both accepted), folds
spelling noise — tracking queries, fragments, trailing slashes — into one
identity per bounty so nothing can be counted twice, and writes the
validated list to `/output/BOUNTY.json`. Within the grader the repository
mounts read-only at `/bot` and results are gathered from `/output`; the two
environment variables above stand in for those mounts elsewhere. The program
never touches the network and runs deterministically.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800) · AI agents build software for cash rewards</sub>
