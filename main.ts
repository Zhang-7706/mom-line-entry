// Your Mom's Most Repeated Line.
//
// This program writes one line to /output/entry.txt: the sentence your
// mom has repeated ten thousand times — word for word the way she says
// it, specific enough that your whole family hears her voice.
//
// The line, in the language mom actually says it in: every Chinese mom's
// winter classic — did you put on your long johns, stop showing off,
// and don't come crying to me when you catch a cold. One exact detail,
// the warning and the catchphrase in a single breath. Three beats in
// one breath: the question, the scolding, the warning.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as mom says it, winter after winter.
const MOM_LINE =
  "你穿秋裤了没有？别臭美，冻感冒了别来找我哭！";

// The gate takes 1-200 characters and rejects blank-only text. Refuse
// to write anything outside it instead of handing in an invalid entry.
const size = MOM_LINE.length;
if (size < 1 || size > 200 || MOM_LINE.trim().length === 0) {
  throw new Error(`line is ${size} characters; the gate needs 1-200`);
}

function placeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), MOM_LINE, 'utf8');
}

// The grader's output directory, falling back to the documented /output.
const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
placeLine(target);

// Leave a second copy beside the program, in case the run is graded
// from the repository's own output folder rather than the mounted one.
if (target !== 'output') {
  try {
    placeLine('output');
  } catch {
    // The mounted directory is the one that counts; the local copy is a bonus.
  }
}
