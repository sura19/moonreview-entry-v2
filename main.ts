import { mkdirSync, writeFileSync } from "node:fs";

// One Line: The Moon's Review of Earth — entry for make.fun
// The Moon, reviewing Earth after four billion years of watching it:
// it used to be Earth's only moon. In a few short decades Earth has
// crowded its own sky with ten thousand tin satellites — and not one
// of them writes Earth any poems.
const OPENING = "I used to be your only moon.";
const TURN = "Now you have ten thousand tin ones buzzing overhead,";
const STING = "and none of them writes you poems.";

// The gate allows 1–140 characters; fail loudly instead of shipping
// an entry the scorer would refuse.
function buildLine(parts: string[]): string {
  const line = parts.join(" ");
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, gate allows 1-140`);
  }
  return line;
}

const LINE = buildLine([OPENING, TURN, STING]);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
