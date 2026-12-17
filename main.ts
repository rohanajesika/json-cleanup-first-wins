// JSON Cleanup Sprint entry: emits the judged Node.js 22 program.
// The program itself reads a JSON array from stdin, keeps the first
// record per id, sorts by ascending numeric id, and writes the
// surviving records, every field intact, as one JSON array.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// First record per id wins; survivors sorted by numeric id.
const { readFileSync } = require("node:fs");
const records = JSON.parse(readFileSync(0, "utf8")); // all of stdin, one read

// One pass by id: later duplicates drop, records untouched,
// so every field survives exactly as read.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Relational compare: negatives and large safe integers sort
// numerically, with no subtraction to overflow.
const sorted = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);
process.stdout.write(JSON.stringify(sorted) + "\\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program, "utf8");
console.log(`wrote ${program.length} chars to ${join(outDir, "entry.txt")}`);
