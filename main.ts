import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Stop saving the good shoes for a special day. The special day is today, and the shoes are already falling apart in the box.";

const args = process.argv.slice(2);
let outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  const flagIndex = args.indexOf("--output");
  if (flagIndex !== -1 && args[flagIndex + 1]) {
    outputDir = args[flagIndex + 1];
  }
}
if (!outputDir) {
  outputDir = "/output";
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
