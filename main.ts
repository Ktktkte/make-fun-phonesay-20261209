// The funniest thing your phone would say — make.fun entry
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// The line lives here as a literal, so the program is self-contained:
// no reading from disk, no network, no randomness — same output every run.
const LINE =
  "I've been on 1% for an hour — I'm not dying, I'm just emotionally blackmailing you into plugging me in.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to entry.txt`);
