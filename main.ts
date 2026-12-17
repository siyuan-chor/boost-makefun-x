// Entry program for the "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261216-2000). The entry itself is the four X posts
// listed in POSTS.json, each quoting a different @makefunai post with
// the entrant's play code; this program validates that list and copies
// it to the output directory, exiting 0.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(BOT_DIR, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
const posts: unknown = data.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 post URLs");
}
const seen = new Set<string>();
for (const p of posts) {
  if (typeof p !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(p)) {
    throw new Error(`Not an X post URL: ${String(p)}`);
  }
  if (seen.has(p)) throw new Error(`Duplicate post: ${p}`);
  // All posts must come from the one X account that made them.
  const handle = p.split("/")[3];
  if (seen.size > 0 && ![...seen].every((s) => s.split("/")[3] === handle)) {
    throw new Error(`Posts must share one X account: ${p}`);
  }
  seen.add(p);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, "POSTS.json"), join(OUTPUT_DIR, "POSTS.json"));
console.log(JSON.stringify({ posts }, null, 2));
