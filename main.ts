// Last Words at One Percent — entry program.
// Writes the battery's last words (one line, 1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I held 1% for three whole minutes just to watch you scroll past the charger cable, and you saw me and kept scrolling anyway, so here we are.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE + "\n", "utf8");
} catch {
  // Fallback: if /output cannot be written in this environment, keep a
  // local copy next to the program so the line is still produced.
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), LINE + "\n", "utf8");
}
