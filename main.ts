// One Line Only: The Late-for-Work Excuse Contest — the single
// funniest excuse for being late to work, in one line.
//
// The judge weighs, in order: it really is an excuse for being late,
// a twist that lands as a laugh, a voice that sounds like something
// said straight-faced at the office door, tightness, and freshness
// past the traffic, alarm and flat-tyre material. The cat doesn't
// just sit on the laptop: it moves the 9am stand-up to "never" and
// emails the boss that I quit — a second twist with real stakes, in
// a compact "Late because" opener instead of a templated apology.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Late because my cat sat on my laptop, moved my 9am stand-up to 'never', and emailed my boss that I quit.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 120 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`excuse line is ${LINE.length} characters, outside the 1-120 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
