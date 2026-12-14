// The Funniest One-Line Late Excuse — entry point.
// Running this file writes the one-line entry to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a single sentence a person could actually say out loud,
// opening with the apology so it reads as a real excuse, then one
// fresh image instead of the traffic clichés. The joke is that the
// snooze button's five-minute increments become labour negotiations:
// the alarm clock did not fail, it organised. Keeping it to one
// clause after the dash lets the beat land once, tight.
const entry: string =
  "Sorry I'm late — my alarm clock unionized overnight, and the snooze button insisted on negotiating in five-minute increments.";

// Gate: entry.txt must be 1-160 characters; fail loudly instead of
// shipping an invalid line.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, gate allows 1-160`);
}
// It is a one-line, single-sentence contest: refuse any line break or
// padding whitespace so the judged text is exactly the line above.
if (entry !== entry.trim() || /[\r\n]/.test(entry)) {
  throw new Error("entry must be a single unpadded line");
}
// Single-sentence gate: exactly one sentence-ending mark, at the end,
// so a second sentence can never sneak in during a later edit.
if (!entry.endsWith(".") || (entry.match(/[.!?]/g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
