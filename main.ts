// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fourth stare tonight. Leftovers unchanged, milk expired Tuesday. If it's my light you came for, just say you missed me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
