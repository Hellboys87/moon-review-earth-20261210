// One Line: The Moon's Review of Earth
// The Moon has watched for four billion years. Its verdict fits in
// one line: a middling rating, the tides it hauls in twice a day
// without thanks, and the sting of that first visit — which was
// less a reunion than a prospecting trip.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The review itself. Rating first, because reviews have ratings;
// then the concrete labour (the tides), then the emotional sting
// (visited at last, and appraised like real estate).
const line =
  "3/5: I haul your tides twice a day for four billion years; " +
  "you visit once, plant a flag, prospect for minerals, then leave me on read.";

// The gate allows at most 140 characters; fail loudly rather than
// ship an invalid entry if the line is ever edited past the cap.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

// Write where the harness expects it: $MAKEFUN_OUTPUT_DIR when set,
// otherwise the fixed /output/entry.txt path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, line + "\n", "utf8");

console.log(`wrote ${line.length} characters to ${outFile}`);
console.log(line);
