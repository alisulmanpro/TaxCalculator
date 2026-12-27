import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildDarkTheme, darken } from "../scripts/dark-theme.mjs";
import { keepOrder, toKey, translate } from "../lib/urdu/dom.js";
import { filingFaqs, generalTaxFaqs, multiYearFaqs, singleYearFaqs } from "../lib/faqs.ts";
import { pages } from "../lib/site.ts";

const dictionary: Record<string, string> = JSON.parse(readFileSync(new URL("../public/i18n/ur.json", import.meta.url), "utf8"));

test("app/dark.css matches the light style sheets (run `pnpm theme` after a colour change)", () => {
  assert.equal(readFileSync(new URL("../app/dark.css", import.meta.url), "utf8"), buildDarkTheme());
});

test("light surfaces turn dark, dark text turns light, dark green stays", () => {
  assert.notEqual(darken("#ffffff", "background"), "#ffffff");
  assert.notEqual(darken("#111111", "text"), "#111111");
  assert.equal(darken("#0f5c45", "background"), "#0f5c45");
  assert.equal(darken("#ffffff", "text"), "#ffffff");
});

test("one dictionary entry serves every number, and spaces around the text are kept", () => {
  assert.deepEqual(toKey("Showing 10 of 16 pages"), { key: "Showing {0} of {1} pages", numbers: ["10", "16"] });
  assert.equal(toKey("Rs. 1,200"), null);
  assert.equal(translate(" Show 5 more ", { "Show {0} more": "مزید {0}" }), " مزید 5 ");
  assert.equal(translate("Unknown words", {}), null);
  assert.equal(keepOrder("2026–27"), "\u20662026–27\u2069");
});

test("every Urdu entry keeps the numbers of its English text", () => {
  for (const [english, urdu] of Object.entries(dictionary)) {
    const marks = (text: string) => (text.match(/\{\d+\}/g) ?? []).sort().join();
    assert.equal(marks(urdu), marks(english), english);
  }
});

test("page headings, intros and FAQs have Urdu text (add it to public/i18n/ur.json when the English changes)", () => {
  const faqs = [...singleYearFaqs, ...multiYearFaqs, ...generalTaxFaqs, ...filingFaqs];
  const texts = [...Object.values(pages).flatMap((page) => [page.h1, page.lead]), ...faqs.flatMap((faq) => [faq.q, faq.a])];
  const missing = texts.filter((text) => {
    const found = toKey(text);
    // A heading that ends in a year or a country name is split so that the last word can be coloured.
    return found && !dictionary[found.key] && !/(\d{4}-\d{2}|Pakistan)$/.test(text);
  });
  assert.deepEqual(missing, []);
});
