// Pets Complain: One Line, One Laugh
// One line, in a cat's voice, airing a grievance about its human.
// The program writes that single line to /output/entry.txt (1-140 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a cat complaining about being locked out of the bathroom.
// Specific to one cat's day, a real joke on the first read, no walks,
// no dinner, no vacuum — just the closed door and the screaming.
const LINE =
  "You lock me out of the bathroom, then act surprised when I scream like you're dying in there.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate is strict: 1-140 UTF-8 chars, not only whitespace. Fail loudly
// here instead of shipping an entry the scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  console.error(`entry.txt would be invalid: ${LINE.length} chars`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
