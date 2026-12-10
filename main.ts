// Your Mom's Most Repeated Line.
//
// This program writes one line to /output/entry.txt: the sentence your
// mom has repeated ten thousand times — word for word the way she says
// it, specific enough that your whole family hears her voice.
//
// The line, in the language mom actually says it in: every Chinese mom's
// winter classic — did you put on your long johns, stop showing off,
// and don't come crying to me when you catch a cold. One exact detail,
// the warning and the catchphrase in a single breath.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = '你穿秋裤了没有？别臭美，冻感冒了别来找我哭！';

// The gate accepts 1 to 200 characters, not only white space. Refuse to
// write a line outside it rather than submit an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-200`);
}

function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeLine(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeLine('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
