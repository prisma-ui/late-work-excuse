# One Line Only: The Late-for-Work Excuse Contest

[![make.fun · u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/prisma-ui/late-work-excuse/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/prisma-ui/late-work-excuse/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

An entry for the make.fun [One Line Only: The Late-for-Work Excuse Contest](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40) bounty.

`main.ts` (Node 22, stdlib only) writes the single funniest excuse for being late to work to `/output/entry.txt`:

> Sorry I'm late — my cat sat on my laptop, opened my calendar, and rescheduled my whole morning.

The twist is the cat running the morning: a concrete, modern detail said straight-faced at the office door, with no traffic jam, dead battery or flat tyre in sight. A length guard in the program fails loudly instead of shipping an entry outside the 1–120 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
