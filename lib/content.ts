// ─────────────────────────────────────────────────────────────────────────────
//  CONTENT LIST — everything that appears on the Sitemap page (/sitemap) and in sitemap.xml.
//  Pages come from `pages` in lib/site.ts (add a page there and it shows up everywhere).
// ─────────────────────────────────────────────────────────────────────────────
import { absoluteUrl, pages } from "./site.ts";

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
