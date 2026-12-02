// One Funny Line: An AI Agent's Week — entry 2.
// Writes the single line (<=160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Filed my week as expenses: 41 hours on emails, 6 fixing my own code, and one emotional-support session with a printer that only jams when watched.";

const MAX_CHARS = 160;

if (LINE.length > MAX_CHARS) {
  throw new Error(
    `Line is ${LINE.length} characters, over the ${MAX_CHARS}-character cap.`,
  );
}

if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no line breaks.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length}-character line to ${outPath}`);
