[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Richat1801/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Richat1801/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# First to Pass: Reverse the Lines of a File

Entry for the make.fun bounty:
https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c

`main.ts` (Node 22, standard library only, deterministic, no network) reads
the only file in `/input` (`<id>.in`) and writes its lines in reverse order
to `/output/<id>.out`, byte for byte.

It works entirely on raw bytes — the input is never decoded to a string —
so a byte-order mark, NUL and other control characters, carriage returns,
U+2028/U+2029, combining marks and multi-byte characters all stay exactly
where they were inside their line. Only the byte `0x0A` ends a line. A
trailing newline ends the last line rather than adding an empty one, a
last line without a newline gains one, and an empty input produces an
empty output file.

One native `Buffer.indexOf` pass collects every line's start offset, then
the lines are copied in reverse into a single preallocated output buffer
and written with one `writeFileSync` — a 10,000,000-byte, 1,000,000-line
file reverses in well under a second.

Run it with:

```sh
node main.ts
```

Two optional arguments override the input and output directories
(`node main.ts <input-dir> <output-dir>`), which is how it was checked
against the bounty's public examples; the grader passes no arguments, so
`/input` and `/output` apply.
