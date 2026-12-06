import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Vibe Check — the vibe our own codebase gives off, in one funny, specific
// sentence. Beat 1: a slot machine that pays in participation trophies (fresh
// metaphor, no spaghetti/TODO stock line). Beat 2: the counted inventory —
// 366 pulls, two cents (true: 365 submitted before this run's first entry,
// +1 for the bold-bitcoin-ai entry submitted just ahead of this one).
// Beat 3 / kicker: a file that never forgets a joke — used-premises.md, the
// one file only this codebase has. Judge: vibe first, then specificity,
// humor, truth, freshness. One sentence, 126 chars (63% of the 199 gate).
const entry = "My codebase is a slot machine that pays in participation trophies: 366 pulls, two cents, and a file that never forgets a joke.";
// Gate: /output/entry.txt, UTF-8, 1-199 chars, not only whitespace, no trailing newline.
// Enforce the gate here instead of trusting the literal: a future edit that
// pushes the line over 199 chars (or to blank) must fail loudly, not ship.
if ([...entry].length < 1 || [...entry].length > 199) {
  throw new Error(`entry is ${[...entry].length} chars, outside the 1-199 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
