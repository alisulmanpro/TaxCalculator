import { test } from "node:test";
import assert from "node:assert/strict";
import { filingFaqs, singleYearFaqs } from "../lib/faqs.ts";
import { calculateTax } from "../lib/tax.ts";

test("the slab answers state the rates the calculator uses", () => {
  const [now, previous] = singleYearFaqs;
  for (const part of ["1% on Rs. 600,001–1,200,000", "20% on Rs. 2,200,001–3,200,000", "35% above Rs. 7,000,000", "No surcharge"]) {
    assert.ok(now.a.includes(part), part);
  }
  for (const part of ["23% on Rs. 2,200,001–3,200,000", "35% above Rs. 4,100,000", "surcharge of 9%"]) {
    assert.ok(previous.a.includes(part), part);
  }
});

test("the home page questions are unique and the Rs. 100,000 answer matches the calculator", () => {
  assert.equal(new Set(singleYearFaqs.map((faq) => faq.q.toLowerCase())).size, singleYearFaqs.length);
  const { tax } = calculateTax({ income: 1_200_000, year: "2026" });
  const answer = singleYearFaqs.find((faq) => faq.q.includes("Rs. 100,000"))!.a;
  assert.ok(answer.includes(`Rs. ${tax.toLocaleString("en-US")}, or Rs. ${(tax / 12).toLocaleString("en-US")} per month`));
});

test("the filing guide questions are unique, answered in plain text and carry no broken link", () => {
  assert.equal(filingFaqs.length, 15);
  assert.equal(new Set(filingFaqs.map((faq) => faq.q)).size, filingFaqs.length);
  for (const faq of filingFaqs) {
    assert.ok(faq.q.endsWith("?"), faq.q);
    // The same text goes into the FAQPage structured data, so no markup.
    assert.doesNotMatch(faq.a, /[<>]/, faq.q);
    assert.ok(faq.a.length > 30, faq.q);
    if (faq.more) assert.match(faq.more.href, /^(\/|#)/, faq.q);
  }
});
