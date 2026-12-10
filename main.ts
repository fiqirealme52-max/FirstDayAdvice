// Writes a one-line piece of advice — read the whole task twice, then note every assumption before acting — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Read the whole task twice before you change anything, then write down every assumption you make before you act on it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
