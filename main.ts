// The Funniest Excuse You Overslept With — 120 chars max, one line.
//
// Judge criteria, in order: (1) works as an excuse for oversleeping;
// (2) the comic turn is fresh, not heard before; (3) setup and punch
// land inside the one line; (4) specific, concrete detail rather than
// vague groaning about alarms and Mondays; (5) tight and rhythmic,
// nothing padded to reach the limit.
//
// Candidates drafted:
//  A. "My alarm went off, I negotiated a five-minute ceasefire, and
//     woke up two hours into the peace treaty."
//  B. "I set three alarms; they formed a union and voted to let me
//     sleep."
//  C. "My snooze button and I are in a committed relationship and it
//     asked for more time."
// A wins: ceasefire-to-peace-treaty escalates in one breath, the
// five minutes versus two hours is the concrete detail, and the
// rhythm lands without a wasted word.

import { mkdirSync, writeFileSync } from "node:fs";

const OPENING = "My alarm rang, I negotiated a five-minute ceasefire,";
// Revision: "signed" makes the treaty an act the sleeper committed,
// which is funnier than merely waking up inside it.
// Fixer revision: "still bound by" keeps the treaty legally in force
// at waking — the sleeper is not just late, they are treaty-obliged
// to be — and the shorter opening tightens the rhythm under the cap.
const TURN = " and woke up two hours later, still bound by the peace treaty.";
const LINE = OPENING + TURN;

const outputDir = process.argv[3] ?? "/output";

// Gate: UTF-8 text of 1 to 120 characters.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`overslept line is ${LINE.length} characters, outside the 1-120 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
