// Write the cat's one-line resignation to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Formal opening, then the carrier lie escalating in three parallel
// beats to the closing sting: the protest reclassified as misconduct.
const ENTRY =
  "I resign effective immediately: the carrier was called a surprise, the vet a friend, and my screaming 'unprofessional.'";

// Sealed gate: UTF-8 text of 1 to 200 characters, one line, at most 25 words.
const MAX_CHARS = 200;
const MAX_WORDS = 25;

function main(): void {
  const words = ENTRY.trim().split(/\s+/).length;
  if (!ENTRY.trim() || ENTRY.includes("\n") || ENTRY.length > MAX_CHARS || words > MAX_WORDS) {
    throw new Error("entry outside the one-line gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf-8");
}

main();
