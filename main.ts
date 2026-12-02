import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

const ENTRY =
  "You watered the succulents and walked past me. My third leaf folded at dawn. Soil moisture: zero percent. I have filed this under betrayal.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(resolve(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
