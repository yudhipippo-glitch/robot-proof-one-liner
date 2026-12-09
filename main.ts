import { mkdirSync, writeFileSync } from "node:fs";

// Funniest 'I'm Not a Robot' Proof Wins — one sharp, original one-liner.
// Why this line is funny: failing the same CAPTCHA three times is the
// most human thing a person can do — and then the checkbox letting you
// through "out of pity" turns a robot test into an act of mercy. The joke
// lands because the proof of humanity is not passing the test, it's
// being too bad at it to be a machine. No robot cries at traffic lights.
// Kept to 19 words: the bounty caps the proof at 25 words.
const ENTRY =
  "I failed the traffic-light CAPTCHA three times, then cried — and the checkbox let me through out of pity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
