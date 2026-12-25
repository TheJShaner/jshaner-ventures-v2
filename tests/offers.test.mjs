import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("services page does not sell missed-call text-back before the texting tools run", () => {
  assert.doesNotMatch(read("src/app/services/page.tsx"), /missed-call text-?back/i);
});

test("services page says a Data Audit comes before any Sprint", () => {
  assert.match(read("src/app/services/page.tsx"), /Every Sprint needs a \$350 Data Audit first/);
});

test("audit form accepts a website typed without https://", () => {
  const page = read("src/app/free-audit/page.tsx");
  const pattern = new RegExp(`^(?:${page.match(/pattern="([^"]+)"/)[1]})$`, "v");
  for (const ok of ["yoursite.com", "www.yoursite.com/about", "https://yoursite.com", "yoursite.com "]) assert.match(ok, pattern);
  for (const bad of ["none", "my site"]) assert.doesNotMatch(bad, pattern);
});
