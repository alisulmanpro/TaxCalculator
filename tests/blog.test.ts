import { test } from "node:test";
import assert from "node:assert/strict";
import { blogPosts, highlight, searchPosts, type BlogPost } from "../lib/blog.ts";

const post = (href: string, title: string, excerpt: string, date: string): BlogPost => ({
  href,
  title,
  excerpt,
  tag: "Salary tax",
  date,
  readMinutes: 3,
});

// Test data only: nothing here is published.
const sample = [
  post("/blog/a", "Tax on a bonus", "How a bonus changes what you pay.", "2026-01-01"),
  post("/blog/b", "Reading your pay slip", "Where the bonus and the tax show up.", "2026-02-01"),
];

test("search needs every word and puts title matches first", () => {
  assert.deepEqual(searchPosts(sample, "bonus").map((p) => p.href), ["/blog/a", "/blog/b"]);
  assert.deepEqual(searchPosts(sample, "BONUS slip").map((p) => p.href), ["/blog/b"]);
  assert.deepEqual(searchPosts(sample, "zakat"), []);
});

test("a tag name finds its posts, and an empty search lists the newest first", () => {
  assert.equal(searchPosts(sample, "salary tax").length, 2);
  assert.equal(searchPosts(sample, "", "Salary tax").length, 2);
  assert.deepEqual(searchPosts(sample, "  ").map((p) => p.href), ["/blog/b", "/blog/a"]);
});

test("matches are marked without changing the text, special characters included", () => {
  const parts = highlight("Tax (2026) on a bonus", "(2026) bon");
  assert.equal(parts.map((p) => p.text).join(""), "Tax (2026) on a bonus");
  assert.deepEqual(parts.filter((p) => p.match).map((p) => p.text), ["(2026)", "bon"]);
});

test("every published post has a link under /blog and a date", () => {
  for (const item of blogPosts) {
    assert.match(item.href, /^\/blog\/[a-z0-9-]+$/, item.title);
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, item.title);
  }
});
