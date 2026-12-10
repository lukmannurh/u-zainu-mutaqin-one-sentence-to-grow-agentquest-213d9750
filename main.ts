// One Sentence to Grow AgentQuest
//
// Writes the chosen entry — a single sentence proposing streak-gated badge
// evolution — to entry.txt in the output directory.
//
// The sentence (168 chars, exactly one sentence, one line):
//   "Give every badge three evolution stages that unlock only after 7, 30,
//    and 90 consecutive daily check-ins, so each check-in visibly moves the
//    badge toward its next mint."
//
// The scorer gate: entry.txt must be UTF-8 text, 1-240 characters long,
// and not whitespace-only. This program checks those rules itself before
// writing, so a bad entry fails loudly here instead of silently scoring 0.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Give every badge three evolution stages that unlock only after 7, 30, and 90 consecutive daily check-ins, so each check-in visibly moves the badge toward its next mint.";

// Gate limits from the competition rules.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

// The entry must be one sentence on one line: no line breaks, no leading
// or trailing whitespace, and it must contain a real (non-space) character.
if (ENTRY.length < MIN_CHARS || ENTRY.length > MAX_CHARS) {
  throw new Error(
    `entry is ${ENTRY.length} chars, outside the ${MIN_CHARS}-${MAX_CHARS} range`,
  );
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry is whitespace-only");
}
if (/[\r\n\u2028\u2029]/.test(ENTRY)) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// Exactly one sentence: one terminal full stop, at the very end, and no
// other sentence-ending punctuation hiding mid-sentence.
const terminators = (ENTRY.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !ENTRY.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence (found ${terminators} terminators)`);
}

// Round-trip through UTF-8: the bytes written must decode back to the same
// string, so no replacement characters can slip into entry.txt.
if (new TextDecoder("utf-8", { fatal: true }).decode(new TextEncoder().encode(ENTRY)) !== ENTRY) {
  throw new Error("entry is not valid UTF-8");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
