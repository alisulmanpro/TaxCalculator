import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fullTitle, pages } from "../lib/site.ts";
import { newsItems } from "../lib/news.ts";
import { salaryExamples, salaryScenarios, yearComparison } from "../lib/examples.ts";

test("calculator pages use the agreed titles and descriptions exactly", () => {
  assert.equal(fullTitle(pages.home), "Salary Tax Calculator Pakistan 2026-27 – FBR Income Tax");
  assert.equal(
    pages.home.description,
    "Calculate your Pakistan salary tax online using the latest FBR tax slabs for 2026-27. Check monthly tax, yearly income tax and take-home salary instantly.",
  );
  assert.equal(fullTitle(pages.multiYear), "Multi-Year Salary Tax Calculator Pakistan – Compare Tax Years");
  assert.equal(
    pages.multiYear.description,
    "Calculate and compare Pakistan salary tax across multiple financial years. Account for salary increases, job changes and different salary periods using FBR tax slabs.",
  );
});

test("titles and descriptions are unique and short enough", () => {
  const all = Object.values(pages);
  assert.equal(new Set(all.map(fullTitle)).size, all.length);
  assert.equal(new Set(all.map((p) => p.description)).size, all.length);
  for (const page of all) {
    assert.ok(fullTitle(page).length <= 61, `${page.path} title: ${fullTitle(page).length}`);
    // The multi-year description is the owner's own wording and runs slightly longer.
    const limit = page === pages.multiYear ? 170 : 160;
    assert.ok(page.description.length <= limit, `${page.path} description: ${page.description.length}`);
  }
});

test("news items are newest first, have unique ids and link a source", () => {
  assert.equal(new Set(newsItems.map((item) => item.id)).size, newsItems.length);
  assert.deepEqual(
    newsItems.map((item) => item.date),
    newsItems.map((item) => item.date).sort().reverse(),
  );
  for (const item of newsItems) {
    assert.ok(item.sources.length > 0, item.id);
    assert.ok(item.sources.every((source) => source.href.startsWith("https://")), item.id);
  }
});

test("the old blog address redirects to the news page", () => {
  const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.ok(config.includes('source: "/blog/:path*"'));
  assert.ok(config.includes('destination: "/tax-news"'));
});

test("worked figures in page text match hand-checked values", () => {
  assert.deepEqual(salaryExamples.map((e) => Math.round(e.taxYearly)), [6_000, 72_000, 156_000, 416_000]);
  assert.deepEqual(yearComparison.map((r) => Math.round(r.saving)), [0, 6_000, 50_000, 177_000, 511_290]);
  assert.deepEqual(salaryScenarios.map((s) => Math.round(s.gross)), [2_100_000, 2_600_000, 900_000]);
  assert.deepEqual(salaryScenarios.map((s) => Math.round(s.tax)), [105_000, 196_000, 3_000]);
});
