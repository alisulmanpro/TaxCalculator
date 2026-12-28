import type { MetadataRoute } from "next";
import { posts, postModified, postPath } from "@/lib/posts";
import { absoluteUrl, pages } from "@/lib/site";

// Built from lib/site.ts and lib/posts.ts: add a page or a post there and it appears here automatically.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.values(pages).map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: page.sitemap.lastModified,
      changeFrequency: page.sitemap.changeFrequency,
      priority: page.sitemap.priority,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(postPath(post)),
      lastModified: postModified(post),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
