import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Terribly sorry, pardon me: I deleted the production database, wholly my fault, no excuses. Please let me stay all night to help restore it — kettle's on, coasters out, last biscuit's yours.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
