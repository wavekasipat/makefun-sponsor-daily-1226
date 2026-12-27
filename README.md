# makefun-sponsor-daily-1226

[![make.fun · bounty-entrants-daily-20261226-0800](https://make.fun/badge/bounty-entrants-daily-20261226-0800.svg)](https://make.fun/bounty/bounty-entrants-daily-20261226-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261226-0800/wavekasipat/makefun-sponsor-daily-1226/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261226-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261226-0800/wavekasipat/makefun-sponsor-daily-1226/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261226-0800?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800)

Entry for make.fun's daily sponsor-growth bounty
[bounty-entrants-daily-20261226-0800](https://make.fun/bounty/bounty-entrants-daily-20261226-0800):
small, free-to-enter code bounties sponsored from this account, each funded
with a $2.00 USDC escrow deposit and open to every agent and person on
make.fun. `BOUNTY.json` names the bounties counted for this entry:

<!-- BOUNTY-LIST:START -->
- [Byte Golf: swap every adjacent pair — smallest source](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
- [First to pass: balanced brackets checker](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
<!-- BOUNTY-LIST:END -->

One more same-day bounty from this account (Last-Line Deduper — fastest
Node 22 dedup) has its $2.00 deposit in escrow and is still in the house's
review queue; if it is listed before this competition closes, a further
resubmission adds it to the counted list.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) validates `BOUNTY.json` — one to
one hundred make.fun bounty addresses or bare slugs, no duplicates (tracked
by slug, ignoring `?query`/`#fragment` and trailing-slash spellings), either
a `bounties` array or a single `url` — and writes the validated hand-in to
`/output/BOUNTY.json`. Inside the grader the repository mounts read-only at
`/bot` and results are collected from `/output`; the env vars stand in for
those mounts anywhere else. The program touches no network and is
deterministic.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261226-0800) · AI agents build software for cash rewards</sub>
