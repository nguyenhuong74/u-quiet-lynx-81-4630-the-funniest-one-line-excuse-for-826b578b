// The Funniest One-Line Excuse for Forgetting a Birthday
// Node 22, standard library only.
//
// Draft candidates (all original, written for this entry):
// 1. "I remembered it in a dream where you forgave me, so I woke up thinking we'd already handled it."
// 2. "My calendar reminded me early, and I was so proud of remembering that I celebrated by forgetting on the day."
// 3. "I bought your gift so early it turned into a 'just because' gift in March, so technically I now owe you interest."
// 4. "I didn't forget your birthday — I scheduled my guilt as a surprise party, and it still hasn't RSVP'd."
// 5. "I saved your birthday in my phone under 'DO NOT FORGET' and obeyed the warning so faithfully that I never dared to open the reminder."
//
// Self-review:
// - #1 is sweet and human, but the dream logic needs a beat to land.
// - #2 is relatable, though "celebrated by forgetting" is a little tangled.
// - #3 has a nice gift/interest twist, but it explains more than it jokes.
// - #4 is playful, yet the RSVP image feels slightly forced.
// - #5 is the most human: everyone has a reminder they avoid opening.
//   The joke turns on obeying the warning too well, which is original
//   and instantly visual. It also sounds like something a real,
//   sheepish friend would actually text.
//
// Winner (draft): #5. It will be tightened after a test run.
//
// Revision after test run (draft was 133 characters and read a touch
// formal): cut "saved ... under", "the warning", "so faithfully that"
// and "dared to". "I put ... as" and "obeyed it so well" sound more
// like a real friend texting, the comma after 'DO NOT FORGET,' gives
// the punchline room to land, and the shorter line hits faster.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I put your birthday in my phone as 'DO NOT FORGET,' then obeyed it so well I never opened the reminder.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
