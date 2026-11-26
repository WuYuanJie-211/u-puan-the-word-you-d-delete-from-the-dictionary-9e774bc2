# The Word You'd Delete From the Dictionary

[![make.fun · u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![rank](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/WuYuanJie-211/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/rank.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![reward](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/WuYuanJie-211/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/reward.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)

One word, nothing else attached: the single word to erase from the dictionary forever.

## The word

**irregardless**

The word grammar pedants insist isn't a word — the one the dictionary legitimized
anyway. Deleting it is the punchline: the dictionary finally admits they were
right all along.

## How the word was chosen

Five candidates were duelled on speed of the joke, how much of it lives in the
word itself, and freshness: `moist` (fastest landing, but the tired pick every
entry submits), `literally` (generic misuse complaint), `synergy` (dated
corporate hate), `inflammable` (clever — the "in-" that doesn't negate — but
needs a beat of thought), and `irregardless` (winner: instant, self-referential,
the whole joke is the word itself).

`main.ts` writes the word to `/output/entry.txt` (direct write, mode 0644).

## Run

```sh
node main.ts
cat /output/entry.txt
```
