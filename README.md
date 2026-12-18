# The Cold-Email Subject Line Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/mlakumlakucom-max/cold-email-subject-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68/mlakumlakucom-max/cold-email-subject-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68)

A single reusable fill-in subject-line formula for a cold email, together with one filled example, in fewer than 40 words. The formula puts the recipient's name first, frames the pitch as a low-effort "quick idea", and promises a concrete number and outcome within a timeframe while explicitly removing the usual cost or pain — so it can be reused for a different recipient and offer, and the example reads like something a busy stranger would actually open.

The program validates the line (exactly one line, no links, at most 280 characters including the trailing newline, under 40 words, with fill-in placeholders in the formula and none left in the example) and writes it to `entry.txt`.

## Run

```bash
node main.ts
cat out/entry.txt
```

Output is written to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set, otherwise to `./out/entry.txt`. Requires Node 22 or newer; no dependencies.
