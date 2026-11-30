// One Word Monday — my Monday in exactly one word.
// The entry is the word itself; nothing else belongs in entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "snooze";

// Gate: exactly one word — 1–16 characters, no whitespace, no newline.
// (The kit gate allows 1–16 UTF-8 characters; we hold the stricter single-word rule.)
if (!/^\S{1,16}$/.test(WORD)) {
  throw new Error(
    `entry must be a single word of 1-16 non-space characters, got: ${JSON.stringify(WORD)}`,
  );
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // uid-65534-safe: create the dir if needed, then clear only its CONTENTS —
  // never delete the directory itself (the grader runs on a read-only fs).
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
