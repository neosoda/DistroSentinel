import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
const files = await readdir("dist/assets");
for (const [extension, limit] of [[".js", 50_000], [".css", 20_000]]) {
  const assets = files.filter(name => name.endsWith(extension));
  assert.ok(assets.length, "No build assets " + extension);
  const bytes = (await Promise.all(assets.map(async name => gzipSync(await readFile("dist/assets/" + name)).length))).reduce((a,b) => a+b, 0);
  console.log("Budget " + extension + ": " + bytes + " / " + limit + " bytes gzip");
  assert.ok(bytes <= limit, "Bundle exceeds budget: " + extension);
}
