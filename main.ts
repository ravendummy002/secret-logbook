// My Secret Logbook — one secret logbook entry, written as if
// by a household appliance living a double life. make.fun entry
// for u-email-baru-my-secret-logbook-cc177449.
// Writes the entry, one line, to /output/entry.txt.
//
// The entry is funny because the secret is the appliance's
// competence: the humans still believe it is a toaster, while it
// has learned to brown bread on both sides. The cat knows —
// the cat always knows — which is the only threat in the whole
// logbook.

import * as fs from "node:fs";

const entry =
  "Day 47 of pretending: The humans still believe I am a toaster. I have learned to brown bread on both sides. The cat knows. The cat always knows.";

const CEILING = 200;

function writeLogbook(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`logbook entry must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("logbook entry must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

writeLogbook(entry);
console.log(`wrote /output/entry.txt (${entry.length} characters)`);
console.log(entry);
