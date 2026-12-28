// ─────────────────────────────────────────────────────────────────────────────
//  BLOG POSTS — every article on /blog/<slug>. One file per post in lib/posts/, listed in `allPosts` below.
//
//  Add a post (the full checklist is in docs/blog-posts.md):
//   1. Create lib/posts/<slug>.ts from the template in docs/blog-posts.md (lib/posts/tax-on-salary-bonus.ts is a full example).
//   2. Import it here and add it to `allPosts`.
//   3. Run `pnpm test`: it checks lengths, links, sources, FAQs and the calculator link.
//  The page, the card on /blog, the related cards, sitemap.xml, the visitor sitemap and the structured data
//  all come from this data. No other file needs to change.
//
//  Server-side only: the /blog page passes the cards to the search box, so article text never reaches the browser bundle.
// ─────────────────────────────────────────────────────────────────────────────
import type { BlogPost, BlogTag } from "./blog.ts";
import bonusTax from "./posts/tax-on-salary-bonus.ts";

/**
 * Text with two kinds of mark-up: [label](/path), [label](#id) or [label](https://…) for a link, and **words** for bold.
 * Nothing else is parsed, so ordinary punctuation is safe.
 */
export type Inline = string;

export type Block =
  | { type: "p"; text: Inline }
  | { type: "h3"; text: string }
  | { type: "list"; items: Inline[]; ordered?: boolean }
  /** Numbered steps with a short title each. */
  | { type: "steps"; items: { title: string; text: Inline }[] }
  /** "warm" for something the reader must not miss. */
  | { type: "callout"; title: string; text: Inline; tone?: "green" | "warm" }
  /** First column is the row heading. `note` goes under the table (where the figures come from). */
  | { type: "table"; caption: string; head: string[]; rows: string[][]; note?: Inline }
  /** A picture from /public (SVG or WebP), with its real pixel size. */
  | { type: "figure"; src: string; alt: string; width: number; height: number; caption?: string }
  /** The calculator card (title and text from the post's `calculator`). Use it once, in the middle. */
  | { type: "calculator" };

export type PostSection = {
  /** Anchor of the H2 (lower case, hyphens). Keep it stable once published: people link to it. */
  id: string;
  /** The H2. A question people search for reads best ("How is tax on a bonus worked out?"). */
  title: string;
  /** Shorter name for the "On this page" list. */
  navTitle?: string;
  blocks: Block[];
};

export type Post = {
  /** Address: /blog/<slug>. Lower case and hyphens; never change it after publishing. */
  slug: string;
  /** The H1 and the card title. */
  title: string;
  /** The <title> when it should differ from the H1 (the site name is added). Keep the whole title near 60 characters. */
  seoTitle?: string;
  /** Meta description, 120–160 characters. */
  description: string;
  /** The two or three lines under the H1 in the hero (at most 230 characters). */
  lead: string;
  tag: BlogTag;
  /** YYYY-MM-DD. Set by hand: never generated from the clock. */
  published: string;
  /** YYYY-MM-DD, only after a real change to the text. */
  updated?: string;
  /** The direct answer at the top of the article, 30–80 words. Search and AI answers quote this. */
  quickAnswer: Inline;
  sections: PostSection[];
  /** Two to six questions; plain text answers (they also go into the FAQPage structured data). */
  faqs: { q: string; a: string }[];
  /** Official pages first (FBR, Pakistan Code). Every figure in the post must be backed by one of these or by lib/tax.ts. */
  sources: { title: string; url: string }[];
  /** YYYY-MM-DD: when the sources were last opened and checked. */
  sourcesChecked: string;
  /** The calculator the post sends readers to: the card in the text, the box beside the contents and the button at the end. */
  calculator: { page: "home" | "multiYear"; title: string; text: string };
  /** Slugs of posts to show first under "Related articles". The rest are filled in by tag, then with the tax guides. */
  related?: string[];
  /** Picture for the card on /blog (96×54 shown), e.g. "/blog/tax-on-salary-bonus.svg". A pay-slip drawing is used without one. */
  image?: string;
  /** Kept out of the build, the list, sitemap.xml and search engines unless BLOG_DRAFTS=1 is set (local preview only). */
  draft?: boolean;
};

/** Every post, published or not. Order does not matter: lists sort by date. */
export const allPosts: Post[] = [bonusTax];

/** Drafts show only in a local preview started with BLOG_DRAFTS=1; never set it for the live site. */
export const showDrafts = process.env.BLOG_DRAFTS === "1";

/** The posts that are built and listed, newest first. */
export const posts: Post[] = allPosts
  .filter((post) => showDrafts || !post.draft)
  .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));

export const getPost = (slug: string) => posts.find((post) => post.slug === slug);
export const postPath = (post: Pick<Post, "slug">) => `/blog/${post.slug}`;
export const postModified = (post: Post) => post.updated ?? post.published;

/** All the words a reader reads (the mark-up removed). */
export function postText(post: Post): string {
  const blockText = (block: Block): string[] => {
    switch (block.type) {
      case "p":
      case "h3":
        return [block.text];
      case "list":
        return block.items;
      case "steps":
        return block.items.flatMap((item) => [item.title, item.text]);
      case "callout":
        return [block.title, block.text];
      case "table":
        return [block.caption, ...block.head, ...block.rows.flat(), block.note ?? ""];
      case "figure":
        return [block.caption ?? ""];
      case "calculator":
        return [post.calculator.title, post.calculator.text];
    }
  };
  return [
    post.quickAnswer,
    ...post.sections.flatMap((section) => [section.title, ...section.blocks.flatMap(blockText)]),
    ...post.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1")
    .replace(/\*\*/g, "");
}

export const wordCount = (post: Post) => postText(post).split(/\s+/).filter(Boolean).length;
/** About 200 words a minute, at least one minute. */
export const readMinutes = (post: Post) => Math.max(1, Math.round(wordCount(post) / 200));

/** The card of a post on /blog and under "Related articles". */
export const postCard = (post: Post): BlogPost => ({
  href: postPath(post),
  title: post.title,
  excerpt: post.description,
  tag: post.tag,
  date: post.published,
  readMinutes: readMinutes(post),
  ...(post.image ? { image: post.image } : {}),
});

export const blogCards: BlogPost[] = posts.map(postCard);

/** Up to `count` other posts: the ones named in `related`, then the same tag, then the newest. */
export function relatedPosts(post: Post, count = 3): Post[] {
  const others = posts.filter((other) => other.slug !== post.slug);
  const named = (post.related ?? []).map((slug) => others.find((other) => other.slug === slug)).filter((p): p is Post => !!p);
  const sameTag = others.filter((other) => other.tag === post.tag);
  return [...new Set([...named, ...sameTag, ...others])].slice(0, count);
}
