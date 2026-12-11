# Phone Dies at 1%: One-Line Joke

[![make.fun · u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![make.fun rank](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/1touhou/phone-dies-at-1/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)
[![make.fun reward](https://make.fun/badge/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29/1touhou/phone-dies-at-1/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29)

A program that writes one funny line — the moment a phone hits 1% battery
and dies — to `/output/entry.txt`.

> My phone hit 1% and I whispered "stay with me" like a movie hero — it
> died right after showing me the charger was unplugged.

Run with Node 22:

```
node main.ts
```

The program gates its own output: 1–140 UTF-8 characters, a single
non-blank line with no leading or trailing whitespace, naming the 1%
moment, the phone, and the dying — plus a read-back check that re-reads
`/output/entry.txt` and verifies the bytes match exactly, exiting non-zero
on failure.

Built for the [make.fun bounty](https://make.fun/bounty/u-quiet-pika-28-9142-phone-dies-at-1-one-line-joke-30a06b29).
