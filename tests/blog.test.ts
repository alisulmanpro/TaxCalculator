import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { blogTags, highlight, searchPosts, type BlogPost } from "../lib/blog.ts";
import { allPosts, blogCards, posts, postText, relatedPosts, type Block, type Post } from "../lib/posts.ts";
import { pages } from "../lib/site.ts";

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
  for (const item of blogCards) {
    assert.match(item.href, /^\/blog\/[a-z0-9-]+$/, item.title);
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, item.title);
  }
});

/* ── Article data (lib/posts.ts). Drafts are checked too, so a post is ready the day its draft flag goes. ── */

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const words = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").split(/\s+/).filter(Boolean).length;

/** Every piece of marked-up text in a post, with where it came from. */
function inlineTexts(post: Post): string[] {
  const fromBlock = (block: Block): string[] => {
    switch (block.type) {
      case "p":
        return [block.text];
      case "list":
        return block.items;
      case "steps":
        return block.items.map((item) => item.text);
      case "callout":
        return [block.text];
      case "table":
        return block.note ? [block.note] : [];
      default:
        return [];
    }
  };
  return [post.quickAnswer, ...post.sections.flatMap((section) => section.blocks.flatMap(fromBlock))];
}

test("posts: unique slugs, known tags, real dates and the lengths search results show", () => {
  const slugs = allPosts.map((post) => post.slug);
  assert.equal(new Set(slugs).size, slugs.length, "two posts share a slug");
  for (const post of allPosts) {
    assert.match(post.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, post.slug);
    assert.ok((blogTags as readonly string[]).includes(post.tag), `${post.slug}: add the tag "${post.tag}" to blogTags first`);
    assert.ok(post.title.length <= 70, `${post.slug}: H1 over 70 characters`);
    assert.ok((post.seoTitle ?? post.title).length <= 60, `${post.slug}: <title> over 60 characters (set seoTitle)`);
    assert.ok(post.description.length >= 120 && post.description.length <= 160, `${post.slug}: description is ${post.description.length} characters, keep 120-160`);
    assert.ok(post.lead.length <= 230, `${post.slug}: hero text over 230 characters (two or three lines)`);
    const answer = words(post.quickAnswer);
    assert.ok(answer >= 30 && answer <= 80, `${post.slug}: quick answer is ${answer} words, keep 30-80`);
    for (const date of [post.published, post.updated ?? post.published, post.sourcesChecked]) {
      assert.match(date, DATE, post.slug);
      assert.ok(!Number.isNaN(Date.parse(date)), `${post.slug}: ${date} is not a real date`);
    }
    assert.ok((post.updated ?? post.published) >= post.published, `${post.slug}: updated before published`);
  }
});

test("posts: sections, questions and sources are complete", () => {
  for (const post of allPosts) {
    assert.ok(post.sections.length >= 2, `${post.slug}: at least two sections`);
    const ids = post.sections.map((section) => section.id);
    assert.equal(new Set(ids).size, ids.length, `${post.slug}: two sections share an id`);
    for (const section of post.sections) {
      assert.match(section.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `${post.slug}#${section.id}`);
      assert.ok(!["questions", "sources", "quick-answer"].includes(section.id), `${post.slug}: "${section.id}" is used by the page itself`);
      assert.ok(section.blocks.length, `${post.slug}#${section.id} is empty`);
    }
    const calculators = post.sections.flatMap((section) => section.blocks).filter((block) => block.type === "calculator");
    assert.ok(calculators.length <= 1, `${post.slug}: the calculator card is used more than once`);
    assert.ok(post.faqs.length >= 2 && post.faqs.length <= 6, `${post.slug}: two to six questions`);
    assert.equal(new Set(post.faqs.map((faq) => faq.q)).size, post.faqs.length, `${post.slug}: a question is repeated`);
    for (const faq of post.faqs) assert.doesNotMatch(faq.a, /\]\(|\*\*/, `${post.slug}: FAQ answers are plain text`);
    assert.ok(post.sources.length >= 1, `${post.slug}: no sources`);
    for (const source of post.sources) assert.match(source.url, /^https:\/\//, `${post.slug}: ${source.url}`);
    assert.ok(
      post.sources.some((source) => /(^|\.)(fbr\.gov\.pk|pakistancode\.gov\.pk)\//.test(source.url.replace(/^https:\/\//, ""))),
      `${post.slug}: list at least one official source (FBR or Pakistan Code)`,
    );
    assert.ok(Object.hasOwn(pages, post.calculator.page), `${post.slug}: unknown calculator`);
    for (const slug of post.related ?? []) assert.ok(allPosts.some((other) => other.slug === slug), `${post.slug}: related post "${slug}" does not exist`);
  }
});

test("posts: every link points to a page, post or section that exists, and the mark-up is closed", () => {
  const paths = new Set([...Object.values(pages).map((page) => page.path), ...allPosts.map((post) => `/blog/${post.slug}`)]);
  for (const post of allPosts) {
    const ids = new Set(post.sections.map((section) => section.id).concat(["questions", "sources"]));
    for (const text of inlineTexts(post)) {
      for (const [, , href] of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
        if (href.startsWith("/")) assert.ok(paths.has(href.split(/[?#]/)[0]), `${post.slug}: link to ${href}, which is not a page of this site`);
        else if (href.startsWith("#")) assert.ok(ids.has(href.slice(1)), `${post.slug}: link to ${href}, which is not on the page`);
        else assert.match(href, /^https:\/\//, `${post.slug}: ${href}`);
      }
    }
    assert.doesNotMatch(postText(post), /\]\(|\*\*|\[\[/, `${post.slug}: broken [link](...) or **bold** mark-up`);
    for (const block of post.sections.flatMap((section) => section.blocks)) {
      if (block.type === "figure") assert.ok(existsSync(new URL(`../public${block.src}`, import.meta.url)), `${post.slug}: ${block.src} missing`);
      if (block.type === "table") for (const row of block.rows) assert.equal(row.length, block.head.length, `${post.slug}: a table row has the wrong number of cells`);
    }
    if (post.image) assert.ok(existsSync(new URL(`../public${post.image}`, import.meta.url)), `${post.slug}: ${post.image} missing`);
  }
});

test("posts: drafts stay out of the live build, and related articles never repeat the post", () => {
  if (process.env.BLOG_DRAFTS !== "1") assert.ok(posts.every((post) => !post.draft));
  for (const post of posts) {
    const related = relatedPosts(post);
    assert.ok(related.every((other) => other.slug !== post.slug));
    assert.equal(new Set(related.map((other) => other.slug)).size, related.length);
  }
});
