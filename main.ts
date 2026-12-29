// Reverse the lines of a file, byte for byte.
//
// The grader runs this with no argument: it reads the only file in
// /input (<id>.in) and writes /output/<id>.out. Two optional directory
// arguments exist purely so the same program can be exercised locally
// against the public examples; with no arguments the defaults apply.
//
// Everything happens on raw bytes. The input is never decoded to a
// string, so a byte-order mark, NUL and other control characters, CR,
// U+2028/U+2029, combining marks and multi-byte characters all pass
// through untouched inside their line. Only the byte 0x0A (LF) ends a
// line. A trailing LF ends the last line (no extra empty line follows
// it); a last line without an LF gains one in the output; an empty
// input produces an empty output file, which is still written.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function main(): void {
  const inputDir = process.argv[2] ?? "/input";
  const outputDir = process.argv[3] ?? "/output";

  // The input directory holds exactly one file; sorting only makes the
  // choice deterministic if anything else ever sits beside it.
  const names = readdirSync(inputDir).sort();
  const name = names.find((n) => n.endsWith(".in")) ?? names[0];
  if (name === undefined) return;
  const id = name.endsWith(".in") ? name.slice(0, -3) : name;

  const data = readFileSync(join(inputDir, name));
  const outPath = join(outputDir, `${id}.out`);

  if (data.length === 0) {
    writeFileSync(outPath, data);
    return;
  }

  // One pass over the bytes collecting where each line starts.
  // indexOf on a Buffer scans in native code, so even a file of
  // 1,000,000 empty lines (an LF every byte) stays fast.
  const starts: number[] = [0];
  let pos = data.indexOf(LF, 0);
  while (pos !== -1) {
    if (pos + 1 < data.length) starts.push(pos + 1);
    pos = data.indexOf(LF, pos + 1);
  }

  const endsWithLf = data[data.length - 1] === LF;
  // The answer is exactly as long as the input, plus one byte when the
  // last line has no LF of its own and must be given one.
  const out = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));

  let offset = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    // Line content runs up to (not including) its LF. For every line
    // but the last, that LF sits one byte before the next line starts.
    const end =
      i + 1 < starts.length
        ? starts[i + 1] - 1
        : endsWithLf
          ? data.length - 1
          : data.length;
    if (end > start) {
      data.copy(out, offset, start, end);
      offset += end - start;
    }
    out[offset++] = LF;
  }

  writeFileSync(outPath, out);
}

main();
