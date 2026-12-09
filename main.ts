// The Funniest Lazy One-Liner — make.fun bounty entry.
// Writes one lazy joke to /output/entry.txt (no trailing newline).
// Gate: 1-200 chars, exactly one line, no links, no wallet addresses.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My to-do list filed a missing-person report. I was on the couch the whole time.";

const len = [...LINE].length;
if (len < 1 || len > 200) {
  throw new Error(`entry must be 1-200 characters, got ${len}`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be a single clean line");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry must not contain links or wallet addresses");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
