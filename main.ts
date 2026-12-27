// Cumulative step 2: POSTS.json currently lists 2 posts.
// A tiny checker for the list of Boost X post links kept in POSTS.json.
// It reads the file sitting next to this script, makes sure the list holds
// between one and four distinct web addresses, and prints them back in
// order. Anything malformed is reported on stderr with a non-zero exit.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(postsPath, "utf8");
} catch {
  fail(`could not read ${postsPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || !("posts" in data)) {
  fail('POSTS.json must be an object with a "posts" array');
}

const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
const cleaned: string[] = [];

for (const entry of posts) {
  if (typeof entry !== "string" || entry.trim() === "") {
    fail("every post must be a non-empty string");
  }
  const link = entry.trim();
  let parsed: URL;
  try {
    parsed = new URL(link);
  } catch {
    fail(`not a valid URL: ${link}`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    fail(`only http(s) URLs are allowed: ${link}`);
  }
  // Compare the normalized form so trivial spelling differences
  // (host casing, a trailing slash) still count as the same post.
  const key = parsed.href;
  if (seen.has(key)) {
    fail(`duplicate post: ${link}`);
  }
  seen.add(key);
  cleaned.push(link);
}

cleaned.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
console.log(`total: ${cleaned.length}`);
