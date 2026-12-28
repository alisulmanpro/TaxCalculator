import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { slabExample, yearComparison } from "../lib/examples.ts";
import { pages } from "../lib/site.ts";
import { FISCAL_YEARS } from "../lib/tax.ts";

const page = readFileSync(new URL("../app/income-tax-slabs/page.tsx", import.meta.url), "utf8");

test("the slab page is written for the newest tax year (see the checklist at the top of the page)", () => {
  const newest = FISCAL_YEARS[0];
  assert.match(page, new RegExp(`const CURRENT: FiscalYear = "${newest}"`));
  const label = `${newest}-${String(Number(newest) + 1).slice(-2)}`;
  assert.ok(pages.slabs.title.includes(label), "title");
  assert.ok(pages.slabs.h1.includes(label), "H1");
});

// Worked out by hand from the FBR rate card for Tax Year 2027: Rs. 116,000 + 20% above Rs. 2,200,000.
test("the worked example matches the official slabs", () => {
  assert.equal(slabExample.annual, 2_400_000);
  assert.equal(slabExample.tax, 116_000 + 0.2 * 200_000);
  assert.equal(slabExample.monthlyTax, 13_000);
  assert.equal(slabExample.bands.reduce((sum, band) => sum + band.tax, 0), slabExample.tax);
  assert.equal(slabExample.taxWithBonus, 116_000 + 0.2 * 400_000);
});

test("the rupee comparison shows last year, this year and the difference", () => {
  const find = (monthly: number) => yearComparison.find((row) => row.monthly === monthly);
  assert.deepEqual(find(100_000), { monthly: 100_000, previous: 6_000, current: 6_000, saving: 0 });
  assert.deepEqual(find(200_000), { monthly: 200_000, previous: 162_000, current: 156_000, saving: 6_000 });
  assert.deepEqual(find(500_000), { monthly: 500_000, previous: 1_281_000, current: 1_104_000, saving: 177_000 });
});
