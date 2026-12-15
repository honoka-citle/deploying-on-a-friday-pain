// One Line, Real Pain: Deploying on a Friday — make.fun entry.
// Writes the one-liner to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Deploying on a Friday is just scheduling your weekend plans with the incident channel. Bring snacks. You live there now.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), TEXT + "\n", "utf8");
