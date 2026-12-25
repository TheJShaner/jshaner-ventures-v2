import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("service-area page is in the sitemap and linked from home, services and footer", () => {
  for (const file of ["src/app/sitemap.ts", "src/app/page.tsx", "src/app/services/page.tsx", "src/components/Footer.tsx"]) {
    assert.match(read(file), /\/service-area"/, file);
  }
});

test("page and business schema share one area list", () => {
  assert.match(read("src/app/service-area/page.tsx"), /from "@\/lib\/service-area"/);
  assert.match(read("src/app/layout.tsx"), /from "@\/lib\/service-area"/);
});

test("one service-area page, no copied town pages", () => {
  const routes = readdirSync(new URL("../src/app/", import.meta.url));
  assert.deepEqual(routes.filter((r) => /muncy|montoursville|williamsport/i.test(r)), []);
  assert.ok(!existsSync(new URL("../src/app/service-area/[town]", import.meta.url)));
});

test("service-area page does not sell tools that are not running", () => {
  assert.doesNotMatch(read("src/app/service-area/page.tsx"), /missed-call|receptionist|autopilot|guarantee/i);
});
