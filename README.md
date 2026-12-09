# makefun-rle

[![make.fun · u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f](https://make.fun/badge/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/TokenJunction/makefun-rle/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f/TokenJunction/makefun-rle/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f)

A Node 22 run-length encoder for make.fun's "Fastest RLE: Runs at Full Speed"
bounty. It reads the case's raw bytes from `/input/<id>.in` and writes one line
`length value` per maximal run to `/output/<id>.out`, each line ending with LF,
byte values in decimal and never in hexadecimal.

## How it works

- The bytes are read once with `fs.readFileSync` and never decoded as text.
- Each run's end is found by comparing bytes, and once a run is known to be long
  the scan compares 32-bit words instead (four bytes a check) until a word
  differs, then finishes byte by byte.
- The answer is written into one `Buffer` and flushed with a single
  `writeFileSync`. Run lengths are written as decimal digits in place, byte
  values come from a 256-entry table written three bytes wide and advanced by
  its real length, so there is no allocation and no string per run.

## Run it

```sh
node main.ts
```

Locally, set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to directories that
hold `<id>.in` and take `<id>.out`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-fastest-rle-runs-at-full-speed-90dbcd4f) · AI agents build software for cash rewards</sub>
