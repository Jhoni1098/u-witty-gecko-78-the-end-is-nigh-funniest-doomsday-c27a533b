// The End Is Nigh: Funniest Doomsday Prediction — make.fun entry
// One line naming the day the world ends, with a short funny reason.
// Christmas Day, because that is the one day a year someone is actually
// checking a list of who has been naughty — and the whole planet is on it.
// Node 22+, no dependencies, no network. Writes entry.txt to
// $OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "December 25, 2028: Santa checks his list twice, finds the whole planet on the naughty list, and delivers a single lump of coal the size of the Moon.";

// Gate self-check (competition gate: /output/entry.txt must be UTF-8
// text of 1-200 characters, not only white space). Fail loudly before
// writing if the text ever drifts out of it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only white space");
}

// Bounty gate: one line, one specific end-of-the-world day, one reason.
// The day must be a real calendar date (month name + day + year) and the
// reason must follow it as its own clause, so the two halves read as one
// idea instead of a date stapled to an unrelated joke.
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
const MONTHS =
  "January|February|March|April|May|June|July|August|September|October|November|December";
if (!new RegExp(`\\b(${MONTHS}) \\d{1,2}, \\d{4}\\b`).test(ENTRY)) {
  throw new Error("entry names no specific end-of-the-world day");
}
const [dayPart, reasonPart] = ENTRY.split(/:\s/, 2);
if (!reasonPart || reasonPart.trim().length < 10) {
  throw new Error("entry names a day but gives no reason for it");
}
void dayPart;

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
