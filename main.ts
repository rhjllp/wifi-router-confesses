// One Line: Your Wi-Fi Router Finally Confesses — make.fun entry.
//
// The router's confession is a grudge, not a glitch. It has watched
// every movie night from the corner, blinking, while being blamed for
// buffering that was really the microwave, the neighbour, and a
// laptop updating itself at midnight. So when it finally speaks, it
// does not apologise for dying at the worst moment — it admits the
// timing is revenge, chosen for the exact second the plot twists.
//
// "Finale" does the heavy lifting: everyone knows the pain of the
// stream freezing one scene before the ending, and giving the router
// a critic's taste makes the sabotage feel personal rather than
// technical. The program writes the line to /output/entry.txt,
// checks the gate in code, and verifies the file round-trips, so the
// confession arrives exactly as the router intended to deliver it.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "I don't drop at the finale by accident: after a year of being " +
  "blamed for your microwave, I finally get to pick the plot twist.";

// Gate: UTF-8 text of 1 to 280 characters, not only white space.
if (entry.length < 1 || entry.length > 280) {
  throw new Error("Entry must be 1-280 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// One sentence: a confession with a second breath starts sounding
// like an excuse, and this router is done making those.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
