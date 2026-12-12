import { mkdirSync, writeFileSync } from "node:fs";

// Revised: added the one irreversible-action rule every new agent needs.
const advice =
  "Write down every assumption before you act on it, ask before deleting anything, and let today's checked guesses become tomorrow's map.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
