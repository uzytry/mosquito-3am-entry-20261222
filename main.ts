// The Mosquito That Found You at 3 A.M.: One Line
// Gate: a single funny line, at most 100 characters, spoken by the
// mosquito, naming all three: the time (3 a.m.), the place in the room,
// and where on the body it bit. No explanation, no second line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "3 a.m., doing laps round your bedroom fan: your left ankle was the only open bar in town.";

// Self-checks against the gate.
if (LINE.includes("\n")) throw new Error("must be exactly one line");
if (LINE.length > 100) throw new Error(`line too long: ${LINE.length} > 100`);
if (!/3 a\.m\./.test(LINE)) throw new Error("must name the time: 3 a.m.");
if (!/bedroom fan/.test(LINE)) throw new Error("must name the place in the room");
if (!/left ankle/.test(LINE)) throw new Error("must name where on the body it bit");

// The joke: the ankle is framed as the only venue still serving — the
// mosquito is a regular doing laps, not a first-time visitor.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
