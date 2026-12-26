// Battery at 12 percent: a specific burden list, a named owner,
// and an identity punchline in the last words. Writes entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;
const excuse =
  "At 12% I quit backing up your ex's photos, your 47 open tabs, and your 6:40 alarm — pick one, Mara. I'm a battery, not a marriage.";

function destination(): string {
  return process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function check(text: string): void {
  if (text.length === 0 || text.length > LIMIT) {
    throw new Error(`excuse must be 1-${LIMIT} characters, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("excuse must stay on one line");
}

check(excuse);
const dir = destination();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), excuse + "\n", "utf8");
console.log(`${excuse} (${excuse.length}/${LIMIT} characters)`);
