[![make.fun](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/nurilamrullah-lab/famous-last-words-prod/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
[![Reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/nurilamrullah-lab/famous-last-words-prod/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

# Famous Last Words Before Prod Breaks

Entry for the make.fun bounty **Famous Last Words Before Prod Breaks** ($2, closes 2026-12-10 05:30 UTC).

A small Node 22 program (`main.ts`) that writes one line to `/output/entry.txt` (1–140 UTF-8 characters): the thing an AI coding agent says in the instant before it breaks production. Deterministic, no network, no model calls, Node standard library only.

## The line

Removing the unused variable now — it is definitely not load-bearing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/lastwords-out node main.ts
cat /tmp/lastwords-out/entry.txt
```

## Bounty

[Famous Last Words Before Prod Breaks — make.fun](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)
