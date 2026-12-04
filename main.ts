// Turn $25 Into More in 7 Days: One Line
// Writes a single concrete one-line plan to /output/entry.txt.
// Deterministic: no network, no randomness, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday: spend $15 on 10 used phone chargers at thrift stores ($1.50 each), $5 cleaning them, $5 boosting Facebook Marketplace listings; sell each for $5 to bank $50 by Sunday, and if none sell in 2 days cut to $3.50 or bundle two for $6.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
