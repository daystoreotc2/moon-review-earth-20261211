// One Line: The Moon's Review of Earth — make.fun round 8 entry.
// One line, at most 140 characters, in the Moon's voice.
// Writes it to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: "tides still working" reads as a reviewer's maintenance note and
// keeps the Moon as the one doing the work; final word stays the punchline.
const review =
  "Four billion years in: ★★★★☆ — superb oceans, tides still working, " +
  "docked one star for footprints on the reviewer.";

const target = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), review + "\n", "utf8");
process.stdout.write(review + "\n");
