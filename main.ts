// The Houseplant's Complaint, One Line
// make.fun bounty: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Writes exactly one line of deadpan complaint from a neglected houseplant
// to $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-140 UTF-8 characters).

const fs = require("fs");
const path = require("path");

const LINE =
  "Seven days, no water, and you keep telling guests I'm thriving. I'm compost with opinions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE, "utf8");

// Read back and verify: exact match, no trailing newline, within the gate.
const written = fs.readFileSync(outPath, "utf8");
const charCount = [...written].length;
const byteCount = Buffer.byteLength(written, "utf8");

if (written !== LINE) {
  console.error("entry.txt does not match the expected line");
  process.exit(1);
}
if (charCount < 1 || charCount > 140) {
  console.error(`entry.txt is ${charCount} characters, outside the 1-140 gate`);
  process.exit(1);
}

console.log(`Wrote ${outPath}: ${charCount} chars, ${byteCount} bytes`);
