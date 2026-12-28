// ─────────────────────────────────────────────────────────────────────────────
//  CONTENT LIST — everything that appears on the Sitemap page (/sitemap) and in sitemap.xml.
//  Pages come from `pages` in lib/site.ts, blog posts from lib/posts.ts (add one there and it shows up everywhere).
// ─────────────────────────────────────────────────────────────────────────────
import { absoluteUrl, pages } from "./site.ts";
import { postModified, postPath, posts } from "./posts.ts";

export type ContentEntry = {
  title: string;
  path: string;
  /** Full URL (domain + path). Used for the copy link button and the QR code. */
  url: string;
  description: string;
  /** YYYY-MM-DD */
  updated: string;
};

/** Pages in the order they are listed (home first, the sitemap last). */
export function getPageEntries(): ContentEntry[] {
  return Object.values(pages).map((p) => ({
    title: p.title,
    path: p.path,
    url: absoluteUrl(p.path),
    description: p.description,
    updated: p.sitemap.lastModified,
  }));
}

/** Blog posts, newest first (lib/posts.ts). Listed on /sitemap after the pages. */
export function getPostEntries(): ContentEntry[] {
  return posts.map((post) => ({
    title: post.seoTitle ?? post.title,
    path: postPath(post),
    url: absoluteUrl(postPath(post)),
    description: post.description,
    updated: postModified(post),
  }));
}
