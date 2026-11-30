// Fortune in One Breath — make.fun entry (program/v1, Node stdlib only).
// Writes one fortune-cookie line to /output/entry.txt. No network,
// deterministic: the same bytes on every run. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Craft note: a real fortune for 2026 has to name the reader's actual
// temptation — the endless scroll — and answer it with a boundary that
// still holds a week later. The turn lands in the second clause, where
// the evening, unlike the feed, runs out.
const ENTRY =
  "The scroll never ends, but your evening does — spend it where it counts.";

// Gate, mirroring the competition rules: UTF-8 text, 1-80 characters,
// not only whitespace, a single line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 80 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-80 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
// Read back what was written so a silent short write can never pass quietly.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote entry.txt (${chars} characters)`);
