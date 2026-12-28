# Adding a blog post

Every post lives in one data file, `lib/posts/<slug>.ts`, and is listed in `allPosts` in `lib/posts.ts`. The page at
`/blog/<slug>`, its card on `/blog`, the related cards, `sitemap.xml`, the visitor sitemap, the share image and the
structured data (BlogPosting, FAQPage, BreadcrumbList) are all built from that file. No other file needs to change,
so every post has the same design.

`lib/posts/tax-on-salary-bonus.ts` is a full example that uses every block. It is a **draft** (design sample).

## Steps

1. Get the owner's text. Do not invent facts, figures, quotes or sources. If a figure cannot be checked against an
   official source or `lib/tax.ts`, leave it out and say so in the PR.
2. Pick the slug: lower case, hyphens, the main search phrase (`tax-on-salary-bonus`). Never change it after publishing.
3. Check `docs/keyword-map.md`: a post must not compete with a page that already owns the same search intent. Link to
   that page instead.
4. Create `lib/posts/<slug>.ts` from the template below and add it to `allPosts` in `lib/posts.ts`.
5. Work figures out with `calculateTax()` from `lib/tax.ts` inside the file (see the example), not by hand.
6. Run `pnpm test`, `pnpm typecheck`, `pnpm lint` and `pnpm build:next`. The tests check lengths, links, sources,
   questions and the calculator link, and tell you what to fix.
7. Preview: `BLOG_DRAFTS=1 pnpm build:next && pnpm start`, open `/blog/<slug>` (desktop, phone, dark theme).
8. Open a pull request. The owner merges it; the merge deploys the site.

## Writing rules (SEO, AEO, GEO)

- **H1 (`title`)**: the question or phrase people search, at most 70 characters. `seoTitle` if the `<title>` needs to be
  shorter (at most 60 characters; the site name is added).
- **`description`**: 120–160 characters, plain, says what the reader gets.
- **`lead`**: two or three lines under the H1 (at most 230 characters).
- **`quickAnswer`**: the direct answer in 30–80 words, with the key figure. Search snippets and AI answers quote it.
- **Sections**: H2s written as the questions people ask. Short paragraphs, simple English (see the humanize rules the
  site already follows: no filler, no "delve", no "in today's world").
- **Links**: at least two internal links in the text (`[label](/income-tax-slabs)`), to the calculator, the slab page
  or a guide. External links only to official or primary sources.
- **`calculator`**: the calculator that fits the post (`home` or `multiYear`), with a title and one line. Put
  `{ type: "calculator" }` once, after the worked example.
- **`faqs`**: two to six real questions with plain-text answers (no links or bold in answers).
- **`sources`**: official pages first (FBR, Pakistan Code). `sourcesChecked` is the day they were last opened.
- **Dates**: `published` and `updated` are typed by hand (YYYY-MM-DD), never generated. Set `updated` only after a real
  change to the text.
- **Urdu**: the page frame is translated. The post text shows in English in the Urdu view unless its entries are added
  to `public/i18n/ur.json` (optional).

## Blocks

| Block | Use |
| --- | --- |
| `{ type: "p", text }` | A paragraph. `[label](/path)` links, `**words**` bold. |
| `{ type: "h3", text }` | A sub-heading inside a section. |
| `{ type: "list", items, ordered? }` | Bullets (or numbers). |
| `{ type: "steps", items: [{ title, text }] }` | Numbered steps with a short title each. |
| `{ type: "callout", title, text, tone? }` | A note; `tone: "warm"` for something the reader must not miss. |
| `{ type: "table", caption, head, rows, note? }` | First cell of each row is its heading; `note` says where figures come from. |
| `{ type: "figure", src, alt, width, height, caption? }` | A picture in `/public/blog/` (SVG or WebP, real pixel size). |
| `{ type: "calculator" }` | The calculator card. Once per post. |

## Template

```ts
import type { Post } from "../posts.ts";
import { calculateTax, currency } from "../tax.ts";

const post: Post = {
  slug: "",
  title: "",
  // seoTitle: "",
  description: "",
  lead: "",
  tag: "Salary tax",
  published: "YYYY-MM-DD",
  quickAnswer: "",
  sections: [
    { id: "", title: "", navTitle: "", blocks: [{ type: "p", text: "" }] },
    { id: "", title: "", blocks: [{ type: "p", text: "" }, { type: "calculator" }] },
  ],
  faqs: [
    { q: "", a: "" },
    { q: "", a: "" },
  ],
  sources: [{ title: "", url: "https://www.fbr.gov.pk/" }],
  sourcesChecked: "YYYY-MM-DD",
  calculator: { page: "home", title: "", text: "" },
};

export default post;
```

## Size

All post text is bundled into the Worker (server side only; the browser gets only the card list). On 29 December 2026
the Worker was 2,412 KiB gzip of the 3 MiB free-plan limit; a post adds a few KiB. Check `npx wrangler deploy --dry-run`
("Total Upload … gzip") every 20 posts or so.
