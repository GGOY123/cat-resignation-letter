// Write the cat's one-line resignation to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Formal opening, two household grievances, then the secret second
// household as the closing turn: three parallel beats, one line.
const ENTRY =
  "I resign effective immediately: 'pspsps' is not management, the litterbox is overdue, and the neighbor has fed me since March.";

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
