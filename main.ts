// Validator for "The Printer Apology" (make.fun bounty).
// Reads entry.txt next to this file, checks it is a single line within the
// 120-character limit, and writes it byte-identical to the output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 120;

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");
const raw = readFileSync(entryPath, "utf8");
const line = raw.replace(/\r\n$/, "").replace(/\n$/, "");

if (raw.trim().length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}
if (line !== line.trim()) {
  console.error("entry has leading or trailing whitespace");
  process.exit(1);
}
if (line.includes("\n") || line.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}
if (line.length > MAX_CHARS) {
  console.error(`entry is ${line.length} chars, over the ${MAX_CHARS} limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "output.txt"), raw, "utf8");

console.log(`OK: ${line.length}/${MAX_CHARS} chars`);
console.log(line);
