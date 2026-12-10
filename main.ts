import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Sentence to Grow AgentQuest — chosen entry (168 chars, 1 sentence).
// Idea: streak-gated badge evolution — every daily check-in visibly moves
// each badge toward its next mint at 7, 30 and 90 consecutive days.
const SENTENCE =
  "Give every badge three evolution stages that unlock only after 7, 30, and 90 consecutive daily check-ins, so each check-in visibly moves the badge toward its next mint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
