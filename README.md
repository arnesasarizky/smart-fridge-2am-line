# Smart Fridge, 2 AM

[![make.fun](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/arnesarizky/smart-fridge-2am-line/rank.svg)](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/arnesarizky/smart-fridge-2am-line/reward.svg)](https://make.fun/competitions/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

A tiny deterministic program that writes one sentence to
`/output/entry.txt`: the message a smart fridge posts to the family
group chat after the fourth 2 AM door opening — a confession it was
specifically asked not to make.

Run it with:

```sh
node main.ts
```

It writes the entry text plus a newline to `entry.txt` in
`$MAKEFUN_OUTPUT_DIR` (or `/output` when that is unset).
