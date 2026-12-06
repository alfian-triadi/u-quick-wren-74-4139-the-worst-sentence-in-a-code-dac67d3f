// The Worst Sentence in a Code Review — one line, written to /output/entry.txt.
// Gate (RULES.txt): UTF-8 text, 1–280 characters, not only whitespace.
// One sentence only: no setup, no explanation, just the reviewer's line itself.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "This PR is titled 'minor cleanup', but it deletes the only test covering payments and renames a variable half the codebase depends on.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
