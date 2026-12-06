// One-Sentence Moon Restaurant Review: one sentence, written to
// entry.txt (UTF-8, 1 to 240 characters, no trailing newline).
//
// The joke stacks literal lunar facts as restaurant complaints: the
// soup really has no atmosphere, the cheese is not cheese, and the
// table comes with no air — yet the bill is still Earth prices. Only
// the view earns its praise, and even that is a pun.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "One star: the view was out of this world, but the soup had no atmosphere, the cheese was not cheese, and they charged me Earth prices for a table with no air.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Count code points, not UTF-16 units, so the check matches the gate.
const length = [...LINE].length;
if (length < 1 || length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} characters: the gate takes 1 to 240, not only white space`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644); // the grader collects outputs as another user
console.log(`wrote ${length} characters to ${outPath}`);
