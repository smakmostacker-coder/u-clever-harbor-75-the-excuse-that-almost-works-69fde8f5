// The Excuse That Almost Works — make.fun entry
// Writes exactly one line to /output/entry.txt: the text a gamer sends
// their boss to skip work on GTA 6 launch week.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, my dentist moved my root canal to 9am and the waiting room TV is stuck on GTA 6.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function validate(line: string): void {
  if (line.length === 0) throw new Error("entry is empty");
  if (line.trim().length === 0) throw new Error("entry is only whitespace");
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  const words = line.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, over the ${MAX_WORDS} limit`);
  }
  if (line.includes("  ")) {
    throw new Error("entry contains a double space");
  }
  // The excuse has to read like a hurried text: plain words, no setup,
  // no signature — so it must end on the sentence itself, not trail off.
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with terminal punctuation");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
validate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
