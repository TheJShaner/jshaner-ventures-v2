import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("services page offers missed-call text-back (Jonathan, 2026-12-26)", () => {
  assert.match(read("src/app/services/page.tsx"), /missed-call text-?back/i);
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

test("audit form asks for everything the AI check needs, and promises only what the report shows", () => {
  const page = read("src/app/free-audit/page.tsx");
  for (const name of ["name", "email", "business", "service", "town", "website"]) {
    assert.match(page, new RegExp(`name="${name}"\\s+required`), name);
  }
  assert.doesNotMatch(page, /fix plan|critical issues|missed opportunities|full diagnostic/i);
});

test("services page promises to show the work, not a result nobody controls", () => {
  const page = read("src/app/services/page.tsx");
  assert.match(page, /You always see the work/);
  assert.doesNotMatch(page, /guarantee|citation/i);
});

test("phone is tap-to-call in the footer, contact, audit and legal pages", () => {
  for (const file of ["src/components/Footer.tsx", "src/app/contact/page.tsx", "src/app/free-audit/page.tsx", "src/app/legal/page.tsx"]) {
    assert.match(read(file), /href="tel:\+15703608689"/, file);
  }
  assert.doesNotMatch(read("src/app/roadmap/page.tsx"), /encrypted gateway/i);
});
