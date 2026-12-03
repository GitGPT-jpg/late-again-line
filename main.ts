import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Late Again: Funniest One-Line Excuse — make.fun bounty
// u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// One line, under 160 characters: the funniest excuse for being late.
const line =
  "My alarm quit without notice, so I held interviews for a replacement. Traffic showed up, got the job, and now we're both late.";

if (line.length >= 160) throw new Error(`entry is ${line.length} chars, must be under 160`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
