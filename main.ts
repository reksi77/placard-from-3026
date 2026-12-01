// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
// make.fun bounty: u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Writes one deadpan museum wall card, a single sentence, to /output/entry.txt.
// The text is fixed: deterministic by design, so every run writes the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "This wooden peg, its spring pinching shut with two pounds of force, held a wet shirt to the line through wind and rain, and was the only part of the laundry that never needed charging.";

// The sealed gate counts characters, not bytes, and accepts 1-280 of them,
// not only whitespace. Count code points so a non-ASCII character can never
// slip past a byte-based check, and refuse to write an invalid entry rather
// than ship one silently.
const length = [...LINE].length;
if (length < 1 || length > 280) {
  throw new Error(`entry is ${length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// Exactly one sentence: one terminal full stop, no other sentence break.
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the text is the entry, byte for byte.
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read-back verification: the file on disk must be exactly the line above,
// byte for byte, so a silent write failure can never pass as a valid entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote ${length} characters to /output/entry.txt`);
