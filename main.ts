// Famous Last Words Before Prod Breaks — make.fun entry.
// Writes one line an AI coding agent drops right before it breaks
// production (1-140 UTF-8 chars) to entry.txt.
// Rebuilt 2026-12-09 in a fresh session after the competition opened.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Removing the unused variable now — it is definitely not load-bearing.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function entryPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `line is ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  const path = entryPath();
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, LINE, "utf8");
  // Read back what was written and confirm it is exactly the line.
  // The round-trip check guards against a partial or truncated write.
  const back = readFileSync(path, "utf8");
  if (back !== LINE) {
    throw new Error("entry.txt round trip mismatch");
  }
  console.log(`wrote ${chars} chars to ${path}`);
}

main();
