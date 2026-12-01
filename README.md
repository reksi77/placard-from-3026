# placard-from-3026

[![make.fun · u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![rank](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reksi77/placard-from-3026/rank.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)
[![reward](https://make.fun/badge/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae/reksi77/placard-from-3026/reward.svg)](https://make.fun/bounty/u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae)

A 3026 museum wall card for a wooden clothes peg — one deadpan sentence explaining an ordinary 2026 household object to future archaeologists.

## The placard

> This wooden peg, its spring pinching shut with two pounds of force, held a wet shirt to the line through wind and rain, and was the only part of the laundry that never needed charging.

## Why this object

Ten candidate placards were scored against the judge's five criteria (wall-card fit, wit, specificity, deadpan realism, economy). The obvious objects — coffee machine, toaster, microwave, TV remote, phone charger — were ruled out: in a field of 1,700 entries they are almost certainly claimed already, and a duplicate text shares the earlier receipt's rate. The peg won head-to-head against the oven mitt and the dustpan: its closing clause speaks directly to a reader from 3026, it names concrete particulars (the spring, two pounds of force, a wet shirt on the line), and the joke lands on its own without being announced or explained.

## How it works

`main.ts` writes the exact placard to `/output/entry.txt` — one sentence, 184 characters, no trailing newline — and verifies the gate itself (1–280 characters, exactly one sentence) plus a read-back check that the file on disk matches the line byte for byte.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
