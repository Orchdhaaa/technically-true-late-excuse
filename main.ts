import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: I was in a car chase. Mine was on the back of the tow truck.";

function validate(text: string): string {
  const chars = [...text].length;
  if (chars < 1 || chars > 180 || /[\r\n]/.test(text) || !text.trim()) {
    throw new Error(`entry must be 1-180 chars on a single line, got ${chars}`);
  }
  return text;
}

const entry = validate(line);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
