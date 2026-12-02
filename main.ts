// Entry program for the make.fun bounty "The Most Honest Warning Label
// for Humans" (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6).
//
// The whole entry is one warning label printed on the box of a human
// being: the WARNING prefix, the fuel it runs on, and the bluff it hopes
// nobody spots. It has to read as a warning label, not as a description:
// a hazard everyone recognises in themselves, stated plainly. The
// grader runs this program and reads the single line it writes to
// entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Draft line: the first version said "caffeine, confidence, and the
// hope that nobody notices it has no idea what it is doing". That is
// close, but "confidence" on its own is flat — everyone claims it.
// The revision says "borrowed confidence", which is the honest part:
// the confidence is not owned, it is borrowed for the day, and the
// hope is that nobody checks. That one word makes the label specific
// and quotable instead of generic.
// Second revision: "and the hope nobody notices" stalls on a noun
// phrase — the label reads faster as a verb, "and hopes nobody
// notices", one word shorter and closer to how a warning label talks.
// The fuel stays the same: caffeine, borrowed confidence, bluff.
export const ENTRY_LINE =
  'WARNING: This human runs on caffeine, borrowed confidence, and hopes nobody notices it has no idea what it is doing.';

// Self-check against the gate before writing anything: the entry must be
// one line of plain text, at most 25 words, 1 to 180 characters, not
// only white space. Failing loudly here beats shipping an entry the
// sealed scorer would list as invalid.
const wordCount = ENTRY_LINE.trim().split(/\s+/).length;
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 180 ||
  wordCount > 25 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry must be one line of at most 25 words and 1 to 180 characters, got ${wordCount} words and ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters, ${wordCount} words)`);
