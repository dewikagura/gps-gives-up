import { mkdirSync, writeFileSync } from "node:fs";

// Nine ignored turns in, the device gives the driver one last nudge toward a gas station, then walks off the job.
const ENTRY =
  "You ignored nine turns. I have directed you to the nearest gas station. I resign — you can take it from here. Good luck.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
