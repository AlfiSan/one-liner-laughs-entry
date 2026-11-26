// One-Liner Laughs — u-coral-404-one-liner-laughs-aa872d41
// The entry is one fixed funny line, written to /output/entry.txt.
// Chosen against the judge's brief: a real one-line joke with a clear setup
// (the parrot learns the password) and a payoff that lands on the last
// words (the whole street gets free internet). Concrete scene, plain
// language, no stock phrase, nothing that needs explaining.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My neighbor's parrot learned my Wi-Fi password. Now it screams it at 3 a.m. and the whole street has free internet.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
  // Read back what we wrote: the gate counts exact characters, so the
  // file must hold the line and nothing else (no trailing newline).
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== line) {
    throw new Error("entry.txt does not match the line");
  }
}

main();
