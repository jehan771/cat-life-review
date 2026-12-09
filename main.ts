// Your Cat's One-Line Review of Your Life Choices.
// Entry program: writes the frozen one-line cat review to /output/entry.txt.
// The line was chosen by local pairwise evaluation (see LOCAL_EVAL.md):
// 14 candidates, rubric-scored on the judge brief, iterated until two
// consecutive rounds of new mechanisms failed to improve the incumbent.
// Winner: a two-star review. The cat judges the human's night-shift hours
// against its own schedule — the turn lands on "I keep office hours".
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars. He works nights, sleeps days, then wonders why I'm distant. " +
  "I'm not distant. I'm disappointed, and I keep office hours.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate allows 1-199 characters of UTF-8, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`line fails gate: ${LINE.length} chars`);
}

function main(): void {
  // Clear only the CONTENTS of /output — never remove, move or chmod the
  // folder itself. Then write the single frozen line, deterministically.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  console.log(`wrote ${OUTPUT_FILE} chars=${LINE.length}`);
}

main();
