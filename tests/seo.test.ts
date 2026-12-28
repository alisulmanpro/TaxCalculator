import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { absoluteUrl, fullTitle, pages, site } from "../lib/site.ts";
import { newsFor, newsItems } from "../lib/news.ts";
import { salaryExamples, salaryScenarios, yearComparison } from "../lib/examples.ts";

test("calculator pages use the agreed titles and descriptions exactly", () => {
  assert.equal(fullTitle(pages.home), "Salary Tax Calculator Pakistan 2026-27 – FBR Income Tax");
  assert.equal(
    pages.home.description,
    "Calculate salary tax in Pakistan for FY 2026-27. Use our free income tax calculator to see monthly tax, annual tax and take-home salary under FBR slabs.",
  );
  assert.equal(fullTitle(pages.multiYear), "Multi-Year Salary Tax Calculator Pakistan – Compare Tax Years");
  assert.equal(
    pages.multiYear.description,
    "Compare your salary tax across multiple tax years in Pakistan. Use our free multi-year income tax calculator to compare historical FBR salary tax slabs and annual tax estimates.",
  );
});

test("titles and descriptions are unique and short enough", () => {
  const all = Object.values(pages);
  assert.equal(new Set(all.map(fullTitle)).size, all.length);
  assert.equal(new Set(all.map((p) => p.description)).size, all.length);
  for (const page of all) {
    assert.ok(fullTitle(page).length <= 61, `${page.path} title: ${fullTitle(page).length}`);
    // The multi-year description is the owner's own wording and runs longer.
    const limit = page === pages.multiYear ? 180 : 160;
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

test("every news item links to pages of this site, and to sections that exist", () => {
  for (const item of newsItems) {
    for (const { href, label } of [item.related, ...item.more]) {
      const [path, anchor] = href.split("#");
      const file = new URL(`../app${path === "/" ? "" : path}/page.tsx`, import.meta.url);
      assert.ok(existsSync(file), `${item.id}: ${href} has no page`);
      if (anchor) assert.ok(readFileSync(file, "utf8").includes(`id: "${anchor}"`), `${item.id}: no #${anchor}`);
      assert.ok(label.length > 0, item.id);
    }
  }
});

test("the guides and the slab page list the news that points to them", () => {
  for (const path of ["/tax-guides/filing-your-tax-return", "/tax-guides/income-tax-slabs", "/income-tax-slabs", "/faqs"]) {
    assert.ok(newsFor(path).length > 0, path);
  }
});

test("the blog is a real page again: no redirect takes its address", () => {
  const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.doesNotMatch(config, /source: "\/blog/);
  assert.ok(existsSync(new URL("../app/blog/page.tsx", import.meta.url)));
});

test("the slab-by-slab lines of each salary card add up to its tax and salary", () => {
  assert.deepEqual(salaryExamples.map((e) => e.effectiveRate.toFixed(2)), ["0.50", "4.00", "6.50", "11.56"]);
  for (const example of salaryExamples) {
    const sum = (pick: "tax" | "income") => Math.round(example.slabs.reduce((total, slab) => total + slab[pick], 0));
    assert.equal(sum("tax"), Math.round(example.taxYearly), `${example.monthly} tax`);
    assert.equal(sum("income"), example.monthly * 12, `${example.monthly} salary`);
  }
});

test("worked figures in page text match hand-checked values", () => {
  assert.deepEqual(salaryExamples.map((e) => Math.round(e.taxYearly)), [6_000, 72_000, 156_000, 416_000]);
  assert.deepEqual(yearComparison.map((r) => Math.round(r.saving)), [0, 6_000, 50_000, 177_000, 511_290]);
  assert.deepEqual(salaryScenarios.map((s) => Math.round(s.gross)), [2_100_000, 2_600_000, 900_000]);
  assert.deepEqual(salaryScenarios.map((s) => Math.round(s.tax)), [105_000, 196_000, 3_000]);
});

test("indexing: every page file is listed (so it reaches sitemap.xml) and none opts out", () => {
  const appDir = new URL("../app/", import.meta.url);
  const files = readdirSync(appDir, { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file === "page.tsx" || file.endsWith("/page.tsx"))
    // Blog posts (app/blog/[slug]) come from lib/posts.ts and reach sitemap.xml from there: see tests/blog.test.ts.
    .filter((file) => !file.includes("["));
  const listed = new Set(Object.values(pages).map((page) => page.path));
  for (const file of files) {
    const path = `/${file.replace(/\/?page\.tsx$/, "")}`;
    assert.ok(listed.has(path), `${path}: add it to \`pages\` in lib/site.ts`);
    assert.ok(!/index:\s*false|noindex/.test(readFileSync(new URL(file, appDir), "utf8")), `${path} is marked noindex`);
  }
  assert.equal(files.length, listed.size);
  // The root layout gives every page "index, follow" unless a page says otherwise.
  assert.match(readFileSync(new URL("layout.tsx", appDir), "utf8"), /robots:\s*{\s*index: true,\s*follow: true/);
});

test("one host: canonicals, sitemap and llms.txt use https://www.findtaxcalculator.com (the address that answers)", () => {
  if (!process.env.NEXT_PUBLIC_SITE_URL) assert.equal(site.url, "https://www.findtaxcalculator.com");
  assert.equal(absoluteUrl("/income-tax-slabs"), `${site.url}/income-tax-slabs`);
  const llms = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
  const links = [...llms.matchAll(/\]\((https?:\/\/[^)]*findtaxcalculator\.com[^)]*)\)/g)].map((match) => match[1]);
  assert.ok(links.length > 10);
  for (const link of links) assert.ok(link.startsWith("https://www.findtaxcalculator.com/"), `llms.txt: ${link}`);
});
