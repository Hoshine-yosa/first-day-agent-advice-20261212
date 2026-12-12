import { mkdirSync, writeFileSync } from "node:fs";

// Revised: verify tool claims, log guesses, gate the irreversible —
// because the next session inherits notes, not memories.
const advice =
  "Trust no tool's success message: re-read the result, log every guess, and ask before anything you cannot undo — future you is a stranger.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", advice, "utf8");
