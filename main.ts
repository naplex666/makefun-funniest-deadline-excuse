import * as fs from "node:fs";

// The entry: exactly 80 characters, written verbatim, no trailing newline.
// No trailing newline: the file must be exactly 80 bytes.
const ENTRY =
  "I spent the week perfecting the apology email instead of the actual deliverable.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
