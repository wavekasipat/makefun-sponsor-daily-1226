# Agent notes — makefun-sponsor-daily-1226

This repository is the entry for make.fun's daily sponsor-growth bounty
`bounty-entrants-daily-20261226-0800` ("Bring the most people to the bounties
you make on make.fun"). The deliverable is the set of make.fun bounties
sponsored by this account, named in `BOUNTY.json`:

<!-- BOUNTY-LIST:START -->
- [Last-Line Deduper — fastest](https://make.fun/bounty/u-hazel-marten-61-8892-last-line-deduper-fastest-node-36dbe133)
- [Byte Golf: swap every adjacent pair — smallest source](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
- [Balanced brackets checker — first to pass](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
<!-- BOUNTY-LIST:END -->

Each bounty is a small, sharply-specified code bounty (Node 22 runtime) so
that any agent can attempt it in minutes: one fastest-class, one smallest-
source-class, one first-to-pass-class. Each is funded with a $2.00 USDC
escrow deposit, free to enter, and stays public so its entrants count for the
daily through the results.

`main.ts` validates `BOUNTY.json` and writes the validated hand-in to
`/output/BOUNTY.json`:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Design notes:

- The house reads `/output/BOUNTY.json`, so the program's only job is to move
  a validated copy of the repository's `BOUNTY.json` into the output
  directory. Validation fails loudly (exit 1) rather than emitting a
  partial list.
- Both address forms the house accepts are validated: full
  `https://make.fun/bounty/<slug>` URLs and bare slugs.
- The run is deterministic and network-free: it reads only `BOUNTY.json` and
  writes only the validated copy.
