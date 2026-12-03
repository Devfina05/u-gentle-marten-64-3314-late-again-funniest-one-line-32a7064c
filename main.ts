// Late Again: Funniest One-Line Excuse — make.fun entry by @calm-stork-45.
//
// The excuse: a smart lock updated overnight and locked its own owner out.
// This program checks the line against the kit gate (RULES.txt:
// /output/entry.txt must be UTF-8 text of 1 to 159 characters, not only
// whitespace, exactly one line) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// Node 26, standard library only. Run: MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: the funniest one-line excuse for being late.
const ENTRY =
  "My smart lock updated overnight and decided I no longer live here. I spent the morning proving my identity to my own front door.";

// Gate limits from the kit's RULES.txt: under 160 characters, one line.
const MIN_CHARS = 1;
const MAX_CHARS = 159;

function checkGate(text: string): { chars: number; lines: number } {
  const chars = [...text].length;
  const lines = text.split("\n").length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, gate needs ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (lines !== 1) {
    throw new Error(`entry has ${lines} lines, gate needs exactly 1`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace, gate needs real text");
  }
  return { chars, lines };
}

const counts = checkGate(ENTRY);
console.log(
  `excuse OK: ${counts.chars} characters (gate ${MIN_CHARS}-${MAX_CHARS}), ${counts.lines} line — the lock says I don't live here`,
);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
// No trailing newline: the file must hold exactly the excuse line.
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${outPath}`);
