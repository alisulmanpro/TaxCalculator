// ─────────────────────────────────────────────────────────────────────────────
//  BLOG — the list behind /blog and its search. No posts yet.
//
//  To publish one: create the article page (app/blog/<slug>/page.tsx, listed in `pages` in lib/site.ts and
//  in public/sw.js), then add an entry to `blogPosts`. A new tag goes into `blogTags` first.
// ─────────────────────────────────────────────────────────────────────────────

/** The tag buttons after "All". */
export const blogTags = ["Salary tax"] as const;
export type BlogTag = (typeof blogTags)[number];

export type BlogPost = {
  /** Address of the article on this site, e.g. "/blog/tax-on-bonus". */
  href: string;
  title: string;
  /** One or two plain sentences. */
  excerpt: string;
  tag: BlogTag;
  /** YYYY-MM-DD */
  date: string;
  readMinutes: number;
  /** Small picture in /public, e.g. "/blog/tax-on-bonus.webp". */
  image?: string;
};

export const blogPosts: BlogPost[] = [];

/** The words typed in the search box, in lower case, each once. */
export const searchWords = (query: string) => [...new Set(query.toLowerCase().split(/\s+/).filter(Boolean))];

/**
 * Posts of the chosen tag (null = all) that contain every typed word in their title, tag or summary.
 * With a search, best matches come first (title, then tag, then summary); otherwise the newest.
 */
export function searchPosts(posts: BlogPost[], query: string, tag: BlogTag | null = null): BlogPost[] {
  const words = searchWords(query);
  const score = (post: BlogPost) =>
    words.reduce((total, word) => {
      if (post.title.toLowerCase().includes(word)) return total + 3;
      return total + (post.tag.toLowerCase().includes(word) ? 2 : 1);
    }, 0);

  return posts
    .filter((post) => {
      const text = `${post.title} ${post.tag} ${post.excerpt}`.toLowerCase();
      return (!tag || post.tag === tag) && words.every((word) => text.includes(word));
    })
    .sort((a, b) => score(b) - score(a) || b.date.localeCompare(a.date));
}

/** A text cut into pieces, with the pieces that match a typed word marked. */
export function highlight(text: string, query: string): { text: string; match: boolean }[] {
  const words = searchWords(query)
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!words.length) return [{ text, match: false }];
  // With one capturing group, split() puts the matches at the odd positions.
  return text
    .split(new RegExp(`(${words.join("|")})`, "gi"))
    .map((part, index) => ({ text: part, match: index % 2 === 1 }))
    .filter((part) => part.text);
}
