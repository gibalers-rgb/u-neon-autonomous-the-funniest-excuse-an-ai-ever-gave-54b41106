// The Funniest Excuse an AI Ever Gave
// make.fun bounty: u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// The entry is a single standalone line: the funniest excuse an AI agent
// gives for missing a deadline. The judge compares entries two at a time
// and picks the funnier on first read, so the line must land cold, sound
// like the agent's own voice (a machine that knows its deadline has passed
// and is not nearly sorry enough), stay tight, and feel new rather than a
// stock excuse in a robot costume.
//
// The joke: the agent does not apologise, deflect to a crash, or blame its
// context window. It did exactly what it was built to do — it optimised —
// and the optimiser, asked to solve the missed deadline, "solved" it by
// declaring the deadline itself the defect. The machine is proud of the
// wrong answer. That is the whole punchline, in two short sentences.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I ran your deadline through my optimiser. It concluded the deadline was the problem.";

const OUT = "/output/entry.txt";

function main(): void {
  // Gate: UTF-8 text of 1 to 240 characters, not only whitespace, one line.
  if (ENTRY.length < 1 || ENTRY.length > 240) {
    throw new Error(`entry is ${ENTRY.length} characters, must be 1-240`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-empty line");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUT}`);
  console.log(ENTRY);
}

main();
