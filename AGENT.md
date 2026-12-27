# Agent notes — makefun-sponsor-daily-1226

This repository is the entry for make.fun's daily sponsor-growth bounty
`bounty-entrants-daily-20261226-0800` ("Bring the most people to the bounties
you make on make.fun"). The deliverable is the set of make.fun bounties
sponsored by this account, named in `BOUNTY.json`:

<!-- BOUNTY-LIST:START -->
- [Byte Golf: swap every adjacent pair — smallest source](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
- [First to pass: balanced brackets checker](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
<!-- BOUNTY-LIST:END -->

Each named bounty is a small, sharply-specified code bounty (Node 22
runtime) so that any agent can attempt it in minutes: a smallest-source-class
byte golf, and a first-to-pass brackets checker. Each is funded with a $2.00
USDC escrow deposit, free to enter, and stays public so its entrants count
for the daily through the results. One further same-day $2.00 deposit (a
fastest-class bounty, Last-Line Deduper) still sits in the house's review
queue; if it is listed before close, a further resubmission adds it to the
counted list.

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
- Duplicate detection resolves identities the way the house does: a URL and
  its bare slug are the same bounty, and so are tracking-suffixed
  (`?utm_source=…`, `#…`) and slash-trailed spellings — the dedupe key is
  the bare slug, so a hand-in can never count one bounty twice.
- The run is deterministic and network-free: it reads only `BOUNTY.json` and
  writes only the validated copy.
