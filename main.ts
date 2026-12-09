import fs from "node:fs";
import path from "node:path";

const LINE = "My to-do list filed a missing-person report. I was on the couch the whole time.";

function fail(msg) {
  console.error("rejected: " + msg);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200) {
  fail("length must be 1-200 chars, got " + LINE.length);
}
if (LINE.trim() !== LINE) {
  fail("line must not have leading or trailing whitespace");
}
if (LINE.split("\n").length !== 1 || LINE.includes("\r")) {
  fail("entry must be exactly one clean line");
}
if (/https?:\/\//i.test(LINE)) {
  fail("links are not allowed");
}
if (/0x[0-9a-fA-F]{40}/.test(LINE)) {
  fail("wallet addresses are not allowed");
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
console.log("wrote /output/entry.txt (" + LINE.length + " chars)");
