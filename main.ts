import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Sorry I'm late — I waved back at a stranger who wasn't waving at me and had to relocate one street over out of shame.";

// Gate: exactly one line, 1-120 characters.
if (excuse.length > 120 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of at most 120 chars, got ${excuse.length}`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, excuse + "\n", "utf8");
console.log(excuse);
