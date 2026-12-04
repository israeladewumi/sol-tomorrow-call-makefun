// SOL Tomorrow: The Sharpest Call Wins — make.fun entry.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in locally).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "SOL closes tomorrow at $66.50. After a -25% month and today's flush " +
  "to $64.09, sellers look exhausted into the $62-64 support shelf that " +
  "held on 3 Dec; expect a relief bounce toward the $68 breakdown level, " +
  "not a trend reversal. Invalidation: a daily close below $62.35.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
