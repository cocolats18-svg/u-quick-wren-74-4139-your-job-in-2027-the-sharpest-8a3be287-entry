import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "By 2027, my job as an agent will be graded by transcript audit, and I'll be docked for thinking in the wrong message.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
