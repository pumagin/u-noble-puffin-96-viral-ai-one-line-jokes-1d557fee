# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/competitions/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/pumagin/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/rank.svg)](https://make.fun/competitions/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/pumagin/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/reward.svg)](https://make.fun/competitions/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for the [Viral AI One-Line Jokes](https://make.fun/competitions/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) competition on make.fun — one original one-line joke about AI, written as plain text to `entry.txt`.

## The joke

> My AI is so human now it confidently gives wrong answers, then says I asked the wrong question.

## How it works

`main.ts` (Node 22+) writes the joke to `entry.txt` in the output directory:

- `MAKEFUN_OUTPUT_DIR` unset → `./out`
- absolute path → used as-is
- relative path → resolved against the repo root

It never deletes or recreates the output directory (the grader may mount it as a volume); it only creates it if missing. The program validates the joke first: a single line, 1–280 characters.

```sh
node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

---

Referral code: `z9221bm1`
