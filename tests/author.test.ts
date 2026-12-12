import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { author, authorInitials } from "../lib/author.ts";

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("the author is named, has a role and a real LinkedIn profile address", () => {
  assert.equal(author.name, "Mohsin Raza");
  assert.equal(author.role, "Founder");
  const url = new URL(author.linkedinUrl);
  assert.equal(url.protocol, "https:");
  assert.equal(url.hostname, "www.linkedin.com");
  assert.ok(url.pathname.startsWith("/in/"), url.pathname);
});

test("the bio has text, no placeholders and no professional credential the owner has not confirmed", () => {
  assert.ok(author.bio.length > 0);
  for (const paragraph of author.bio) {
    assert.ok(paragraph.trim().length > 40, paragraph);
    assert.doesNotMatch(paragraph, /lorem|ipsum|todo|tbd|placeholder|\[.*\]/i);
    // A tax adviser, accountant or lawyer title must never appear by accident: add it here only with proof.
    assert.doesNotMatch(paragraph, /chartered|\bCPA\b|\bACCA\b|\bFCA\b|\bFCCA\b|tax (adviser|advisor|consultant|lawyer)|advocate|barrister/i);
  }
});

test("initials for the round mark", () => {
  assert.equal(authorInitials("Mohsin Raza"), "MR");
  assert.equal(authorInitials("Madonna"), "M");
  assert.equal(authorInitials("  ali   sulman  khan "), "AS");
});

test("structured data names the author once, ties him to the organization and to the About page", () => {
  const seo = read("lib/seo.ts");
  assert.match(seo, /"@type": "Person"/);
  assert.match(seo, /sameAs: \[author\.linkedinUrl\]/);
  assert.match(seo, /knowsAbout: author\.focus/);
  assert.match(seo, /founder: \{ "@id": ids\.author \}/);
  assert.match(seo, /key === "about" \? \{ author: \{ "@id": ids\.author \} \}/);
  assert.equal(seo.match(/"@type": "Person"/g)?.length, 1);
});

test("the founder's areas of work are listed, each once", () => {
  assert.ok(author.focus.length >= 5);
  assert.equal(new Set(author.focus).size, author.focus.length);
  for (const item of author.focus) assert.ok(item.trim().length > 3, item);
});

test("the bio stays within the site's scope (salaried people) and makes no unproven claim", () => {
  const bio = author.bio.join(" ");
  assert.match(bio, /FindTaxCalculator\.com/);
  assert.match(bio, /salaried/i);
  assert.doesNotMatch(bio, /freelancer|businesses accurately|estimate deductions|recogni[sz]ed/i);
});

test("the About page asks who the founder is, shows him and links to LinkedIn safely", () => {
  const about = read("app/about/page.tsx");
  assert.match(about, /id: "author", label: "Founder"/);
  assert.match(about, /<h2 id="author">Who Is the Founder of FindTaxCalculator\?<\/h2>/);
  assert.match(about, /href=\{author\.linkedinUrl\} target="_blank" rel="noreferrer noopener"/);
  assert.match(about, /author\.focus\.map/);
  // The "written by / reviewed by / last reviewed" strip was removed on request.
  assert.doesNotMatch(about, /<dt>|ft-credit/);
  // The official sources list shows its review date, from the hand-typed value, never the clock.
  assert.match(about, /site\.officialResourcesLastReviewed/);
  assert.doesNotMatch(about, /new Date\(|Date\.now\(/);
});

test("last-updated dates: calculator heroes, next to official sources and the filing guide, never from the clock", () => {
  const pagesDir = ["app/about", "app/contact", "app/faqs", "app/income-tax-slabs", "app/privacy-policy", "app/sitemap", "app/tax-guides", "app/tax-news", "app/terms-of-use"];
  const files = [...pagesDir.map((d) => `${d}/page.tsx`), "app/tax-guides/income-tax-slabs/page.tsx", "app/tax-guides/tax-deductions-and-credits/page.tsx", "app/tax-guides/filing-your-tax-return/page.tsx"];
  for (const file of files) assert.doesNotMatch(read(file), /updated=\{\{/, `${file} passes a date to PageHero`);
  assert.doesNotMatch(read("app/components/info/PageHero.tsx"), /Last Updated|updated\?/);
  assert.match(read("app/components/sections/HomeHeroIntro.tsx"), /Last updated: \{site\.taxRatesLastUpdated\}/);
  assert.match(read("app/components/sections/Hero.tsx"), /Last updated: \{site\.taxRatesLastUpdated\}/);
  assert.match(read("app/components/sections/ResourcesSection.tsx"), /Last reviewed: \{site\.officialResourcesLastReviewed\}/);
  assert.match(read("app/components/info/RelatedPages.tsx"), /Last reviewed: \{site\.officialResourcesLastReviewed\}/);
  assert.match(read("app/tax-guides/page.tsx"), /Last reviewed: \{site\.officialResourcesLastReviewed\}/);
  // Owner's request: the filing guide hero shows "Updated <date>", from the hand-typed pageDates value only.
  const filing = read("app/tax-guides/filing-your-tax-return/page.tsx");
  assert.match(filing, /pageDates\.guideFiling/);
  assert.doesNotMatch(filing, /new Date\(\)|Date\.now\(/);
});
