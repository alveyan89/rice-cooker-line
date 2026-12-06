import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry: string =
  "Two thousand nights I've watched you eat my rice standing over the sink. We have four chairs.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
if (entry.length < 1 || entry.length > 140 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-140 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

// Verify the written artifact is byte for byte the line, with no trailing newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry || written.includes("\n")) {
  throw new Error("entry.txt does not match the entry line exactly");
}

console.log(entry);
