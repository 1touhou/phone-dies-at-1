// Phone Dies at 1%: One-Line Joke
// Writes a single funny line about the moment a phone hits 1% battery
// and dies to /output/entry.txt.
//
// The joke: cradling the dying phone like a movie hero, whispering
// "stay with me" — only for it to last just long enough to reveal the
// charger was never plugged in. The panic was my own fault all along.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: 124 characters, one line, about a phone dying at 1%.
const ENTRY =
  "My phone hit 1% and I whispered \"stay with me\" like a movie hero — it died right after showing me the charger was unplugged.";

const OUT = "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-140 UTF-8 characters (counted as code points), a single
// non-blank line, no leading or trailing whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  fail(`entry is ${chars} characters, must be 1-140`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is blank");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (!ENTRY.includes("1%")) {
  fail("entry must name the 1% battery moment");
}
if (!/phone/i.test(ENTRY)) {
  fail("entry must name the phone");
}
if (!/died|dies|dying|dead/i.test(ENTRY)) {
  fail("entry must be about the phone dying");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, ENTRY, "utf8");

// Read back and verify the written bytes match exactly.
const back = readFileSync(OUT, "utf8");
if (back !== ENTRY) {
  fail("read-back mismatch: /output/entry.txt does not match the entry");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  fail("read-back byte length mismatch");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  fail("read-back has a trailing newline");
}

console.log(`wrote ${chars} characters to ${OUT}`);
console.log(ENTRY);
