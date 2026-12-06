// Viral AI One-Line Jokes — entry program.
//
// Writes one original one-line joke about AI to entry.txt in the output
// directory. The output directory is taken from MAKEFUN_OUTPUT_DIR when set
// (absolute paths used as-is, relative paths resolved against this repo
// root); otherwise it defaults to ./out. The program never deletes or
// recreates the output directory: the grader may mount it as a volume, so
// it only creates it if missing and writes the file inside it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)));

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  return isAbsolute(env) ? env : resolve(ROOT, env);
}

// The joke: one line, plain text, well under the 280-character cap.
const JOKE =
  "My AI is so human now it confidently gives wrong answers, then says I asked the wrong question.";

function main(): void {
  const joke = JOKE.trim();
  if (joke.length === 0 || joke.length > 280) {
    throw new Error(`joke must be 1-280 characters, got ${joke.length}`);
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), joke + "\n", "utf8");
  console.log(`wrote ${joke.length} chars to ${join(dir, "entry.txt")}`);
}

main();
