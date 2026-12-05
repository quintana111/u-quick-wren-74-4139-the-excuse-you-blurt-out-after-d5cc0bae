// The Excuse You Blurt Out After Wiping Production
// make.fun bounty u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae
// Node 22, stdlib only. Writes one 89-char line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ENTRY =
  "On the bright side, dropping prod took under a second — fastest query we've run all week.";

// Resolve the output path: MAKEFUN_OUTPUT_DIR (a directory) first, then
// OUTPUT_PATH (a file path), then argv[2] (a file path), defaulting to
// /output/entry.txt. All paths are absolute, never cwd-dependent.
let outputPath: string;
if (process.env.MAKEFUN_OUTPUT_DIR) {
  outputPath = resolve(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
} else if (process.env.OUTPUT_PATH) {
  outputPath = resolve(process.env.OUTPUT_PATH);
} else if (process.argv[2]) {
  outputPath = resolve(process.argv[2]);
} else {
  outputPath = "/output/entry.txt";
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");

// Read it back and verify: byte/char length and content must match.
const back = readFileSync(outputPath, "utf8");
if (back !== ENTRY) throw new Error("entry.txt content mismatch after write");
if ([...back].length > 140 || [...back].length < 1)
  throw new Error(`entry length ${[...back].length} outside 1-140`);
console.log(`wrote ${outputPath} (${[...back].length} chars)`);
