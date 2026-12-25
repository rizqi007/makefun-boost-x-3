// Boost X entry: publish the list of X posts that form this entry.
// The posts themselves live on X; this program simply hands the
// machine-readable list to whoever runs the entry, unchanged.
//
// Node 22, standard library only, no network access. The output is
// a byte-for-byte copy of POSTS.json from the repository root, so
// repeated runs always produce exactly the same result.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(repoRoot, "POSTS.json");

// Prefer the conventional output mount when it is present; when
// running locally without it, fall back to an out folder beside
// the entry so the same command works in both places.
function pickOutputDir(): string {
  if (existsSync("/output")) {
    return "/output";
  }
  return join(repoRoot, "out");
}

function main(): void {
  const outputDir = pickOutputDir();
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourceFile, join(outputDir, "POSTS.json"));
}

main();
