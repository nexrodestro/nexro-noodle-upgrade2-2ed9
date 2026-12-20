// Entry: 134 chars / 134 UTF-8 bytes, no trailing newline.
// Measured output sha256: 1feb1779db54ad912ce5e7e675fde5aa04ebaa0f7e036eb3524663462e7ca31e
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Whisk a spoonful of mayonnaise into the steaming broth and it turns milky, savory and tonkotsu-rich, clinging silkily to every noodle.";

if (line.length !== 134) {
  throw new Error(`entry length gate: expected 134 chars, got ${line.length}`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
