// Fix Human Sleep: Funniest Patch Note — one patch-note line, under 160 characters.
// Writes the patch note to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// 123 characters. Changelog voice throughout ("Fixed:", "crashes",
// "autosave", "moved to the backlog") with two punchlines: dreams now
// autosave, and nightmares — the thing that actually ruins sleep —
// are demoted to the backlog instead of being fixed.
const line =
  "Fixed: human sleep no longer crashes on the loading screen. Dreams now autosave; nightmares have been moved to the backlog.";

// The bounty caps the entry at 160 characters and one single line;
// refuse to emit an over-long, multi-line, or empty one.
if (line.length > 160) {
  throw new Error(`patch note is ${line.length} characters, over the 160 limit`);
}
if (line.length === 0 || line.includes("\n")) {
  throw new Error("patch note must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
