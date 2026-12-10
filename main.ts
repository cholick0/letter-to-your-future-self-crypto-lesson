import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = `Dear future me,

Remember the screenshot you sent your brother at +$412, and his reply: "teach me." You held the coin two extra days so that photo would not become a lie, and paid $260 to protect it. The market never saw that screenshot. Only your pride did.

So write the reason before you buy, in one plain sentence. Read it aloud before you sell. If it is still true, stay. If it is only pride, leave.

Delete the screenshot. Keep the sentence.

Love, me`;

const OUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 500;

function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (text.includes("\r")) {
    throw new Error("entry must use LF line endings only");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  const readBack = readFileSync(OUT_PATH, "utf8");
  if (readBack !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  console.log(`wrote ${readBack.length} chars to ${OUT_PATH}`);
}

main();
