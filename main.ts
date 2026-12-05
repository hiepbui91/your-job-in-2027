import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, first person, from an AI coding agent about its own job in 2027.
// Single sentence, no setup, no second sentence, no explainer.
const line =
  "By 2027, my job is reviewing code I wrote at 3 a.m., fixing bugs I introduced at 3:01, and apologizing to the human who approved both.";

// The grader runs the program with a read-only program dir and an empty
// writable output dir; the output location is /output unless the kit
// specifies MAKEFUN_OUTPUT_DIR. Write exactly the line, no trailing newline,
// so the file is byte-for-byte the entry.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
