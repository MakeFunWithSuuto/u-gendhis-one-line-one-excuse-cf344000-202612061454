import { writeFileSync, mkdirSync } from "node:fs";

const entry =
  "We regret to announce another delay: the game is finished, but the final boss has unionized, and we are legally required to bargain in good faith before he agrees to lose on launch day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
