import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your 900-line diff renames data to data2, and the fact that all 412 tests still pass is now the scariest part of this review.";

const outDir = existsSync("/output") ? "/output" : join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
