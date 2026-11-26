# The Printer Apology

![Bounty](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)
![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/huydieu9296/the-printer-apology/rank.svg)
![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/huydieu9296/the-printer-apology/reward.svg)

A one-line apology from a printer that jammed again — written for the
[make.fun bounty "The Printer Apology"](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153).

## The entry

> Sorry I jammed again. You fed me paper from 2019, then yelled at me for choking on it. We're both the problem.

110 characters, first person, printer's voice: it owns the jam, but points out
the paper was older than some interns and the yelling did not help the paper
feed any better.

Why the joke lands: the printer apologizes first, then immediately files a
counter-complaint. The jam is its fault; the ancient paper and the shouting
are yours. Shared blame, one sentence, no excuses left standing.

## Files

- `entry.txt` — the final one-liner (exactly one line, 110 characters).
- `main.ts` — validator: checks the entry is a single line within the
  120-character limit and writes it byte-identical to the output directory.
- `package.json` — scripts to run the validator.

## Validate

```sh
npm run validate
```

The validator resolves `entry.txt` relative to its own location (never the
current working directory) and writes the entry to `MAKEFUN_OUTPUT_DIR`
(default `/output`) as `output.txt`.
