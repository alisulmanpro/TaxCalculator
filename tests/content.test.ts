import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { getPageEntries } from "../lib/content.ts";

test("pages: calculators, information pages and the sitemap itself are listed with full URLs", () => {
  const entries = getPageEntries();
  assert.deepEqual(
    entries.map((e) => e.path),
    [
      "/",
      "/multi-year-calculator",
      "/income-tax-slabs",
      "/tax-guides",
      "/tax-guides/understanding-tax-system",
      "/tax-guides/income-tax-slabs",
      "/tax-guides/tax-deductions-and-credits",
      "/tax-guides/filing-your-tax-return",
      "/faqs",
      "/tax-news",
      "/blog",
      "/about",
      "/contact",
      "/privacy-policy",
      "/terms-of-use",
      "/sitemap",
    ],
  );
  assert.ok(entries.every((e) => e.url.startsWith("http") && e.title && e.description));
  assert.equal(entries[0].url.endsWith("/"), false); // home is the bare domain
});

test("every listed page has a page file", () => {
  for (const { path } of getPageEntries()) {
    assert.ok(existsSync(new URL(`../app${path === "/" ? "" : path}/page.tsx`, import.meta.url)), path);
  }
});
