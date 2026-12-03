// late-for-work-excuse
// Writes one original line — the funniest excuse for being late to work —
// to /output/entry.txt for the make.fun bounty
// "One Line Only: The Late-for-Work Excuse Contest".
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — a goose stole my left shoe and I spent twenty minutes negotiating its return.";

// Gate guard: the sealed scorer requires 1–120 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 120 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${chars} characters (must be 1–120, non-blank).`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to /output/entry.txt`);
