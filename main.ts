// Famous Last Words Before Prod Breaks — u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01
// Writes one line (at most 140 characters) an AI coding agent says in the
// instant before it breaks production, to /output/entry.txt.
// Deterministic: no network, no clock, no randomness.
//
// Why the joke lands: the smallest possible change (one rename) causes the
// most expensive possible bug (real customers charged in the wrong currency),
// and the last clause is the real punchline: the automated tests failed at
// their one job, so a human in finance noticed before the safety net did.

import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I renamed one variable and now the payment page charges in yen — finance found out before the tests did.";

// Gate: one line, 1-140 characters.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself (the grader hands /output as a mount point we cannot remove).
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
