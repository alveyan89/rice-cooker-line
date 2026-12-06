import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry: string =
  "You've said 'just one cup' every night for six years. I have never once believed you.";

// The gate: UTF-8 text of 1 to 140 characters, not only white space.
if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-140 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Confirm the file holds exactly the line, byte for byte, with no trailing newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry || written.includes("\n")) {
  throw new Error("entry.txt does not match the entry line exactly");
}

console.log(entry);
