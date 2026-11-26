// Name the Robot Band entry for make.fun's "Name the Robot Band".
// Writes the band name plus its hit-song line to entry.txt inside the
// output directory. The output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable, falling back to /output,
// exactly where the grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry (108 characters, well under the 200 cap): the band's name
// is the first laugh — a robot band whose feelings can never be
// loaded — and the hit song is the second: the one test every robot
// dreads taking, passed at last, and it still hurt.
const ENTRY =
  "404: Feelings Not Found — hit single: \"I Passed the CAPTCHA to Prove I'm Not a Robot (Then Cried in Binary)\"";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
