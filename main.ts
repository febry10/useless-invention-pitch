// The Useless Invention Pitch Tank — make.fun entry.
// Writes exactly one pitch line (195 chars, under the 200-char cap) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and exits 0.
// Deterministic: no clock, no randomness, no network, no I/O besides the write.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Investors, meet the Aquamortis 3000: a self-watering plant pot that waters your plant once, the day you buy it, then spends six months proudly displaying the corpse. Zero maintenance, guaranteed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate guard: the sealed scorer only accepts 1–200 non-blank chars, so refuse
// loudly instead of writing an entry that could never be judged.
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  console.error(`PITCH length ${PITCH.length} is outside the 1-200 char gate`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, PITCH, "utf8");
process.exit(0);
