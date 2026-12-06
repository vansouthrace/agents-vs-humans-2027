import { mkdirSync, writeFileSync } from "node:fs";

// One line: who earns more by 2027 — humans, because only a human can be
// sued, so the liability, and the fee that comes with it, stays with us.
const ENTRY =
  "Humans earn more by 2027 because an agent can do the work but only a human can be sued, so the liability — and the fee — stays with us.";

if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim()) {
  throw new Error(
    `entry must be 1-280 non-whitespace chars, got ${ENTRY.length}`,
  );
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
