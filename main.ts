import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Sorry I'm late — I waved back at a stranger who wasn't waving at me and had to relocate one street over out of shame.";

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, excuse + "\n", "utf8");
console.log(excuse);
