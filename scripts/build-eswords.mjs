/**
 * Curates data/eswords.txt from the an-array-of-spanish-words package, in the
 * same shape as the committed data/engwords.txt: one lowercase word per line,
 * ASCII a-z only, deduped and sorted.
 *
 * Words with accents or ñ are dropped — the board's keyboard input only
 * recognizes a-z, so an answer that needed one of those letters could never
 * be typed.
 *
 * This is a one-off generator, not part of the build. Run with:
 *   node scripts/build-eswords.mjs
 */

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import spanishWords from "an-array-of-spanish-words" with { type: "json" };

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const words = new Set();
for (const w of spanishWords) {
  const s = w.trim().toLowerCase();
  if (/^[a-z]+$/.test(s)) words.add(s);
}

const sorted = [...words].sort();
writeFileSync(join(ROOT, "data", "eswords.txt"), sorted.join("\n") + "\n");
console.log(`wrote data/eswords.txt with ${sorted.length} words`);
