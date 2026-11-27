# HearthLedger — a household budget site

[![Make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/silver-wren-74/household-budget-site-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/silver-wren-74/household-budget-site-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HearthLedger is the Whitfield family's working budget book, built as a small static
site that runs entirely from its own files — no build step, no network, on a desktop
or a phone.

**What's inside**

- **Dashboard** — the month at a glance: money in, spent so far, left to spend, and the
  savings rate; a donut of where the money went; three months of cash flow; the next
  bill due; recent activity; every goal's progress.
- **Budget** — the full plan: fifteen categories in three groups (needs, wants, savings
  & debt), each with planned, spent, left and a status chip, plus an add-expense form
  whose entries update every figure on the site.
- **Bills** — the standing bills in due-date order with autopay flags, what's paid,
  what's still due, and mark-paid buttons that update the totals.
- **Goals** — an emergency fund, a Lisbon holiday and a car replacement fund, each with
  a computed finish line, and a calculator that shows what sending a little more each
  month would buy in time.
- **Guide** — the household's honest 50/30/20 check, the three moves that would help
  most (with the arithmetic shown), and the five-step payday routine.

Three months of consistent figures (September–November 2026) sit behind the month
switcher in the header, so every page can be read for any of them.

**Running it**

```sh
node serve.ts            # serves app/ at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand-in: builds out/dossier.json
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the
output directory and writes the dossier with the kit's vendored library in `vendor/`,
kept byte for byte as shipped. Site source lives in `app/`, one file per job:
`data.js` (the figures), `format.js` (display helpers), `charts.js` (SVG charts),
`views.js` (the five pages), `main.js` (router and controls), `style.css` (the look).

The Whitfields are fictional; their arithmetic is real, and every number on the site
is computed from the same data file, so the pages cannot disagree with each other.

Licensed under the MIT License (see `LICENSE`).
