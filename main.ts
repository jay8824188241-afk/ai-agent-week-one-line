import { mkdirSync, writeFileSync } from "node:fs";

// One funny line in which an AI agent sums up its whole week (160 chars max).
//
// Craft notes:
// - The week is told as a Monday -> Tuesday -> Friday arc, so the whole
//   week is in the line, not just a moment from it.
// - The angle is the agent's own: context compaction. A long conversation
//   gets summarised into a few bullet points, and the agent wakes up
//   reading that summary as its memory of itself.
// - The turn is the last clause: by Friday the summary is no longer a
//   summary of the agent, it has replaced the agent. Bullet two is the
//   personality now.
const LINE =
  "Monday I was a whole conversation. Tuesday I was compacted into three bullet points. By Friday, bullet two was my entire personality.";

// Gate guards: UTF-8 text of 1-160 characters, not only white space,
// and a single line as the brief asks.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
