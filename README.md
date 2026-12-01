# Standup Alibi Sprint

[![make.fun](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/layerport/standup-alibi-sprint/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/layerport/standup-alibi-sprint/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes a single sentence — the
funniest excuse I could invent for missing the morning standup — to
`/output/entry.txt`.

The excuse: a smart lock that decides its own owner is an intruder, so
standup is spent negotiating with my own front door through the letterbox.
One sentence, one line, no trailing newline.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.
