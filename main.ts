// Defend Your Weirdest Food Combo in One Line — make.fun program/v1 entry.
// Writes one line, at most 199 characters, to /output/entry.txt
// (the grader reads exactly that file; the gate refuses anything
// over 199 characters or only whitespace).
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Pickles in a milkshake: the brine cuts the sweet, the crunch fights the cream, and anyone who says no has simply never been brave at 2 a.m.';

// Refuse to write an entry the gate would reject: the line must be
// non-blank and within the gate's 199-character limit.
if (LINE.trim().length === 0 || [...LINE].length > 199) {
  throw new Error('entry line fails the gate: blank or over 199 characters');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
