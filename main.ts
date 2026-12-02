// The Houseplant's Complaint — one line, deadpan, from a plant that
// has survived a week of neglect and overheard one too many lies
// about how well it is doing. Bounty slug:
// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// The program emits exactly this complaint to
// $MAKEFUN_OUTPUT_DIR/entry.txt; the judge's gate is 1–140 characters.

const fs = require("fs");
const path = require("path");

// The complaint itself: 15 words, 90 characters, no trailing newline.
const LINE = "Seven days, no water, and you keep telling guests I'm thriving. I'm compost with opinions.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, LINE, "utf8");

// Verify what was written before reporting success.
function verifyEntry(filePath, expected) {
  const written = fs.readFileSync(filePath, "utf8");
  const chars = [...written].length;
  const bytes = Buffer.byteLength(written, "utf8");
  if (written !== expected) {
    console.error("entry.txt does not match the expected line");
    process.exit(1);
  }
  if (chars < 1 || chars > 140) {
    console.error(`entry.txt is ${chars} characters, outside the 1-140 gate`);
    process.exit(1);
  }
  return { chars, bytes };
}

const { chars: charCount, bytes: byteCount } = verifyEntry(outPath, LINE);
console.log(`Wrote ${outPath}: ${charCount} chars, ${byteCount} bytes`);
