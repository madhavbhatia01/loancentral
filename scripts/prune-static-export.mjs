import { readdir, rm, stat } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve("out");

async function pruneFlightTxtFiles(directory) {
  let removed = 0;
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      removed += await pruneFlightTxtFiles(entryPath);
    } else if (entry.name.endsWith(".txt") && entry.name !== "robots.txt" && entry.name !== "llms.txt") {
      await rm(entryPath);
      removed += 1;
    }
  }
  return removed;
}

const stats = await stat(outputDirectory);
if (!stats.isDirectory()) {
  throw new Error("out directory not found after next build.");
}
const removed = await pruneFlightTxtFiles(outputDirectory);
console.log(`Pruned ${removed} Next.js static flight .txt payloads from out/ for Cloudflare Pages.`);
