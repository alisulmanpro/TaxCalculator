<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Development Instructions for Tax Calculator

## Project Architecture & Tech Stack
- Framework: Next.js 16.4.6 (App Router, Turbopack; Cache Components is off because Cloudflare/OpenNext does not support it yet), React 19.3.0, TypeScript.
- Styling: hand-written CSS (`tailwindcss` is installed and imported, but no loader is configured: utility classes do not work) using design tokens (CSS variables): `app/globals.css` (all pages), `app/calculator-theme.css` and `app/components/calculator/calculator.css` (the two calculator pages), `app/components/info/*.css` (Privacy, Terms, About).
- Fonts: self-hosted in `app/fonts/` via `next/font/local` (no request to Google). Inter everywhere; Space Grotesk headings on the older placeholder pages and the sitemap only; Amiri (400, both calculator pages) for the Quran verse.
- Charts: Recharts (`app/components/calculator/charts.tsx`). PDF: `@react-pdf/renderer`, loaded with `import()` only when "Download PDF" is clicked (`calculator/pdf/reports.tsx`).
- Calculations: standalone TypeScript modules in `lib/` (`tax.ts`, `salary-history.ts`). **Do not change tax logic without tests.**
- Design reference: the two calculator pages follow "Calculator Pages Design" below. Privacy, Terms and About follow "Information Pages". Other pages follow `design-ref/` (read `design-ref/README.md`).

## Component Organization
```
app/
  layout.tsx, page.tsx, not-found.tsx, robots.ts, sitemap.ts, manifest.ts, opengraph-image.tsx
  multi-year-calculator/page.tsx (+ opengraph-image.tsx)
  about/, terms-of-use/, privacy-policy/ (page.tsx + opengraph-image.tsx), income-tax-slabs/, faqs/, contact/, tax-news/ (page.tsx)
  tax-guides/
    understanding-tax-system/page.tsx, income-tax-slabs/page.tsx, tax-deductions-and-credits/page.tsx, filing-your-tax-return/page.tsx
  components/
    calculator/  SingleYearCalculator, MultiYearCalculator, charts, ui, pdf/reports, calculator.css
    layout/      Header, Footer, SocialIcons, CurrentYear, Logo, NavLinks, OfflineSupport, ScrollObserver, RiseOnScroll
    sections/    Hero, SectionHeader, DataSectionHeader, HomeHeroIntro, SectionNav, WhoWeAreSection, HelpSection, FaqSection, HowItWorks, CalculationMethodSection, ResourcesSection, QuranReflection, CommonSalariesSection, SalaryExampleCard, TaxSlabsSection, ExploreCalculatorsSection
    info/        PageHero, PageArt, LegalDocument, parts, icons, info.css, page-hero.css, author.css
    news/        NewsFeed, NewsDate, NewsTopics, RelatedNews, news.css
    blog/        BlogSearch (client), PostCard, ArticleBlocks, blog.css, article.css
    contact/     ContactForm, SentPopup, contact.css
    seo/         JsonLd
    sitemap/     SitemapBrowser, QrDialog, icons, sitemap.css
lib/  tax.ts, salary-history.ts, examples.ts, news.ts, blog.ts, posts.ts (+ posts/<slug>.ts), format.ts, share.ts, contact.ts, author.ts, site.ts, content.ts, faqs.ts, seo.ts, og.tsx, tools-directory.ts, navigation.ts
tests/
```

## Routes
- `/`: Single Year calculator. `/multi-year-calculator`: Multi-Year calculator. The mode tabs are real links.
- `/about`, `/terms-of-use`, `/privacy-policy`, `/contact`, `/faqs`, `/income-tax-slabs`: information pages (see "Information Pages").
- `/tax-news`: items from `lib/news.ts`, newest first, each with a category, a source link, a "Read more" link to the page of this site that explains it (`related`) and other pages on the topic (`more`). State only what the source says; never publish placeholder or invented news. A blue notice at the top points to the FBR and says the site is independent; `NewsTopics` groups the guides below the list. `RelatedNews` on the guides, `/income-tax-slabs` and `/faqs` links back to the items that point to that page, so a new item appears there by itself.
- `/blog`: article list with tag buttons and a search box (owner's request). Tags, card type and search: `lib/blog.ts` (small, sent to the browser). UI: `app/components/blog/`. Search matches title, tag and summary; matches are marked. The page passes only the cards (`blogCards`) to the search box, plus an ItemList in the JSON-LD.
- `/blog/<slug>`: one post, built by `app/blog/[slug]/page.tsx` from its data file in `lib/posts/` (listed in `allPosts`, `lib/posts.ts`). How to add one: `docs/blog-posts.md`. Layout (owner's request, every post the same): `PageHero` (breadcrumb Home / Blog / title, tag, H1, two- or three-line lead, Published or Updated date, read time, "By FindTaxCalculator") with the `article` drawing; then `LegalDocument` with the contents list on the left, the calculator box under it (`aside`), the quick answer (`intro`), the sections, Questions (open/close list) and Sources with the last-checked date; then "Related articles" cards (other posts by `related`, then tag, then newest; tax guides fill up to three) and two buttons: the post's calculator on the left, "All articles" on the right. Styles: `article.css` (`.bp-`). Structured data: BlogPosting, FAQPage, BreadcrumbList (`blogPostJsonLd`). Share image: `opengraph-image.tsx` beside the page. Posts reach `sitemap.xml` and `/sitemap` from the same data. `draft: true` keeps a post out of the build unless `BLOG_DRAFTS=1` (local preview only). `tests/blog.test.ts` checks every post. Never publish placeholder or invented posts; the owner supplies the text.
- **Keyword ownership:** `docs/keyword-map.md` says which page serves which search intent. Check it before changing titles, headings or adding pages.
- `/income-tax-slabs` shows the rate tables read from `lib/tax.ts`; the guide `/tax-guides/income-tax-slabs` explains how the system works. Keep them different so they do not duplicate each other.
- `/tax-guides/understanding-tax-system`, `/tax-guides/income-tax-slabs`, `/tax-guides/tax-deductions-and-credits`, `/tax-guides/filing-your-tax-return`: Tax guide pages.
- `/sitemap`: visitor sitemap. Data: `getPageEntries()` in `lib/content.ts` (pages from `lib/site.ts`). Each entry: Open, Copy link, QR dialog (`qrcode` package, made in the browser; copy image / download PNG / copy link). `app/sitemap.ts` (sitemap.xml) reads the same pages. New page → add to `PAGES` in `public/sw.js` for offline use.
- All pages are statically prerendered. Calculator state is client-side only.

## Calculator Behavioral & Visibility Rules
- **Initial salary state:** both calculators start with an empty salary (`""`). No fake salaries. Placeholders: single `"Enter your Salary"`, multi `"Enter your monthly salary"`.
- **Single year:** results (hero figure, table, comparison banner, stats, insights) are hidden until a valid positive salary (≤ Rs. 1,000,000,000) is entered; the result column shows an empty-state panel. Results update live. Insights are hidden by default (`insightsOpen: false`); the Show/Hide button lives in the Insights header.
- **Multi-year:** starts with exactly one empty period. Calculation needs "Calculate taxes". Results hidden until calculated; editing any input marks results stale and hides them. Insights are visible by default after calculation.
- **Shared links (`lib/share.ts`):** "Copy shareable link" encodes the on-screen state in the query string; opening a link restores it (multi-year recalculates automatically from the restored periods). Decoding validates every value. Reset clears the query string. The canonical URL is always the clean path.
- **PDF:** generated client-side from numbers already computed by the calculators. The PDF code never calculates tax.
- **Charts:** Recharts, fed from the engine results; each chart has an `aria-label` summary and a table/legend with the same numbers.
- Tables are wrapped in `.table-scroll` / `.rtable-scroll` (horizontal scroll on mobile, no page-wide overflow).

## Calculator Pages Design (`/` and `/multi-year-calculator`)
- **Scope:** only these two routes use this design. Global CSS stays loaded after client-side navigation, so every rule in `app/calculator-theme.css` is scoped to `.fx-theme` (the page's `<main>`), `.fx-` classes, or `body:has(> main.fx-theme)`.
- **Header / footer:** one `Header` and one `Footer` on every page, styled in `app/chrome.css`. The footer has no newsletter or email form; list only links and contact details that exist (`lib/site.ts`). Footer column titles are H2. Design (`chrome.css`): dark panel gradient, orange top line, ruled link rows, boxed Contact Us, decorative step bars; two columns on phones, four from 960px. Under the logo: one paragraph, then the social icons (`SocialIcons.tsx`, brand shapes from Simple Icons, CC0). The networks are LinkedIn, Facebook, Instagram and YouTube (no X or WhatsApp: removed on request); a profile address goes into `socialLinks` in `lib/site.ts`, and `public/llms.txt` lists the same addresses. Hover and focus fill the tile with the network's colour. The bottom bar holds only the copyright line and the step bars (no "Designed with" line: removed on request). The page background is `#D6E4DC` (`--page`).
- **Colors:** green `#0F5C45`, orange `#F28C28` (decoration only; orange text uses `#7D4300`), page background `#D6E4DC`, light green surface `#EAF3EE`, text `#24352E`, secondary `#384840`, borders `#DCE7E0`. Single-year calculator result (owner's colours): the annual figure keeps its orange, tax numbers and "Tax still due" are red, net income numbers deep yellow. Home page tax figures are coloured by level (`lib/tax-level.ts`): tax share of salary under 5% green, 5% to under 12% yellow, 12% and above red; slab rates 0–1% green, up to 20% yellow, above that red; salary amounts blue. A legend (`LevelLegend.tsx`) or a text label goes with the colour. Footer is dark green.
- **Layout:** `.fx-wrap` (1120px) for every block; sections are `.fx-section` with no background of their own (the body colour shows through; owner's request); `SectionHeader` for headings (side rail from 1000px with `.fx-split`).
- **Type:** Inter only. Sentence-level hierarchy via `.fx-title` / `.fx-lead`; inputs at least 52px high.
- **Motion:** one hero entrance, one reveal per section (`.scroll-reveal` on the section's wrapper, not on each card), short hover/open transitions. All inside `prefers-reduced-motion: no-preference`. Exception: the two home table sections raise their pieces one at a time as you scroll (`.fx-rise` + `RiseOnScroll.tsx`).
- **Headings:** black (`#111111`) on the light surfaces of both calculator pages; text on dark green stays white.
- **Hero surface:** `.hero-surface` in `app/globals.css` (dark green gradient with a CSS grid pattern) is the background of every hero: home, multi-year and `PageHero`.
- **Home hero (`HomeHeroIntro.tsx`, `HeroArt.tsx`):** the hero surface, white text, the "Last updated" line (`site.taxRatesLastUpdated`), year accent `#FFC47D`. The illustration is original inline SVG (no image request, no real logos or emblems) and never sits behind text: beside the year card below 860px and from 1060px, hidden between the two. The H1 words come from `lib/site.ts` unchanged.
- **Link icon (owner's request):** the text links of every page are followed by the external-link icon (CSS mask in `app/globals.css`; add a selector there for a new kind of text link). Navigation, buttons and link cards have none. No share icon after links.
- **Icons:** one set, Lucide, through `Icon` in `app/components/info/icons.tsx`, which draws the shapes of the data-only `lucide` package as plain SVG. Use it in Server Components. Do not switch to `lucide-react`: its base icon is a client component and it was sent to the browser. Card icons sit in a light green tile.
- **Hover and focus:** cards that are links fill green with white text (keyboard focus too); cards that only inform fill just the icon or step number; official resource cards stay white (the logos need it) with a green top line and filled link. Movement only inside `prefers-reduced-motion: no-preference`.
- **No `content-visibility: auto` on whole home sections:** it made the jump links land hundreds of pixels off. (The Quran section keeps it.)

## Dark Panels (`.dk-panel`)
- **What:** the dark green gradient container of "FY 2026–27 at a glance", shared in `app/globals.css` (`body .dk-panel`; tokens `--dk-soft`, `--dk-warm`, `--dk-line`, `--dk-fill`). Page-specific rules sit in `calculator-theme.css`, `info.css`, `news.css` and `sitemap.css`.
- **A few per page, not all:** home (both tables), multi-year (year comparison), `/income-tax-slabs` (FY 2026–27 table), the guides (worked example; deductions/credits/exemptions; deadline), Terms (no professional advice), Privacy (at a glance), About (steps), Contact ("Connect With Us" column and the popup), Tax News (newest item), FAQs (related news), Sitemap (search bar), Tax Guides (its own panel). The 404 page has none.
- **How:** `panel: true` on a `LegalDocument` section; `panel` on `RelatedNews`; otherwise add the class.
- **Contrast:** text stays at least 7:1, on hover too: darken a hovered area, do not lighten it. Keep the focus ring orange.

## Main Navigation (`NavLinks.tsx`, `lib/navigation.ts`, styles in `app/chrome.css`)
- **Items, in order, and no others:** Home, Calculators (dropdown only), Tax Guides (link plus dropdown), Blog, FAQ, About Us, Contact Us.
- **Calculators dropdown:** "All Tax Calculators" (`/#explore-calculators`), then every category and tool of `lib/tools-directory.ts`.
- **Tax Guides dropdown:** Tax Guides, Tax Slabs (`/income-tax-slabs`), Terms and Conditions, Privacy Policy. The label opens the `/tax-guides` index page.
- **FAQ:** the `/faqs` page. (The home and multi-year pages keep their own `#faqs` section.)
- **Behaviour:** disclosure pattern (`aria-expanded`, no `role="menu"`). On the menu bar a mouse over an item opens its dropdown and moving away closes it after a short delay; a click on a hover-opened dropdown keeps it open. Also opens on click, tap, Enter, Space or arrow keys (hover does nothing below 1024px or for touch); one open at a time; closes on Escape, outside press, navigation and (menu bar only) tabbing away. Below 1024px it is a toggled panel with expanding groups. All links are in the server HTML.
- `tests/navigation.test.ts` fails if a menu link has no page or section.

## Information Pages (`/privacy-policy`, `/terms-of-use`, `/about`, `/contact`, `/faqs`, `/income-tax-slabs`, tax guides)
- **Hero:** every information page, the sitemap and the 404 page start with `PageHero` (`app/components/info/PageHero.tsx`): the hero surface of the home page, white text, a rounded breadcrumb bar (home icon, chevrons, current page highlighted), eyebrow pill, title, description, actions and feature points (no date: see "Dates"), and a drawing for that page (`art` prop, `PageArt.tsx`: inline SVG, no real logos, below the text on phones and beside it from 860px). Do not animate the text in from opacity 0: it is the page's LCP. Reuse it for new pages and draw them their own art. Breadcrumb names must match `infoPageJsonLd(key, "Home")`.
- **Guide heroes and disclaimer (owner's request):** no read time, fact tags or disclaimer in the filing and deductions guide heroes. Both end their content with `GuideDisclaimer` (light red box) above the FAQs. The deductions guide shows its facts as graphics (cards, formulas, bars, timeline) with the `.fr-` classes.
- **Documents:** pass `sections` (id, title, body) to `LegalDocument`; numbering and the contents list follow the array (`numbered={false}` for sections that are not a sequence). Keep ids stable. `LinkCards` lists links to other pages.
- **Dates (owner's decision):** a "last updated" date is shown only in the hero of the two calculator pages (`site.taxRatesLastUpdated`) and next to a list of official sources ("Last reviewed", `site.officialResourcesLastReviewed`: home/multi-year `ResourcesSection`, `/tax-guides` Official Resources, About, and the sources line of `RelatedPages`). `PageHero` adds no date by itself, so do not add one to other pages. Exceptions (owner's request): the tax system guide shows the same hero line as the deductions guide; the deductions guide shows "Updated <pageDates.guideDeductions>", the law's amendment date and the author, with Print checklist and Share buttons, in the design of the filing guide (it imports `filing-guide.css`; FAQs in their own band); and the filing guide passes "Updated <pageDates.guideFiling>", "Official IRIS workflow" and "By FindTaxCalculator" (link to `/about`) through the `meta` prop. Blog posts show their own Published/Updated date and read time in the hero (from the post's data, typed by hand). `pageDates` in `lib/site.ts` is otherwise not shown: it feeds `lastmod` in sitemap.xml and `dateModified` in the JSON-LD. Change it by hand when a page's wording changes.
- **Accuracy rule:** the Privacy Policy describes the code. Before adding analytics, ads (AdSense also needs a certified consent tool for EEA/UK/Swiss visitors), cookies, forms, accounts, browser storage or another third party, update that text, the summary and highlight cards, the Terms and the About page.
- **Style:** everything scoped to `.ph` (hero) or `.ft-page` / `.ft-` classes. Inter and the calculator colours. The pages are server-rendered HTML with no client code of their own: `ScrollObserver` (layout) tags their blocks (`INFO_BLOCKS`) with `.scroll-reveal` so they rise as you scroll, and the hover motion is CSS in `info.css`, all inside `prefers-reduced-motion: no-preference`. Add a new block type to `INFO_BLOCKS` to animate it.
- **Tax Guides index (`/tax-guides`):** the four guides as picture cards in reading order (small hand-drawn SVGs in `public/guides/`, plain `<img>` with width and height), an "FY 2026–27 at a glance" panel (facts and a step for each slab rate, read from `lib/tax.ts`; links to `/income-tax-slabs` and to the Finance Act PDF, `financeAct2026Url`), popular questions from `generalTaxFaqs` in two columns that do not move on hover (`app/components/info/guides-index.css`), official resources, a disclaimer and the contact band. The "Tax Guides" menu item opens it, and the guides show `Home / Tax Guides / <guide>` breadcrumbs (`infoPageJsonLd(key, "Home", [], "guides")`).
- **Official source logos:** the owner supplied them; the files are in `public/sources/` and their paths and pixel sizes are in `lib/official-sources.ts` (no file-system lookup: the Worker has none, so a lookup shows no logo in production). Shown on the calculator pages, About and Tax Guides. Do not draw or recreate logos. Keep the "independent, not part of the FBR" notices next to them.
- **Calculator pages:** the intro and the calculator block are separate sections; the calculator no longer overlaps the intro.
- **Compact boxes (owner's request):** cards put the icon beside the title, padding is about 13–18px, bands about 40px; card text stays at least 15px. From 1000px a document's contents list is a sticky column beside the text.
- **FAQs page (`/faqs`):** general Pakistan income tax questions (`generalTaxFaqs` in `lib/faqs.ts`), no rates or amounts. The calculator questions (`singleYearFaqs`, `multiYearFaqs`) stay only on their calculator pages.
- **Performance:** charts load through `app/components/calculator/lazy-charts.tsx` (Recharts is not in the first bundle); the PDF code is warmed only after the first touch/click/key; the Arabic font section uses `content-visibility: auto`; Inter uses `display: optional`.
- **Contrast:** body and secondary text are at least 7:1 on their background (muted text `#384840`, orange text `#7D4300`). Check with a computed-contrast scan before lightening a grey.
- **Tax guides** state no percentages, caps or penalty amounts that are not in `lib/tax.ts` or checked against the law or the FBR; they point to the official sources instead.
- **Tax system guide (`/tax-guides/understanding-tax-system`, `system-guide.css`, `.sg-` classes):** the big picture (who collects tax, tax year, residency, five heads of income, tax at source, who files). Same frame as the deductions guide. Its diagrams are HTML with inline SVG. It does not repeat slab tables or IRIS steps: it links to them.
- **Filing guide (`/tax-guides/filing-your-tax-return`, styles `filing-guide.css`, `.fr-` classes):** notice and overview under the hero, then `LegalDocument` with `numbered={false}`, section `icons`, `tocExtra` (FAQs) and `aside` (official links), then the FAQ band (`filingFaqs`, also the FAQPage JSON-LD), related news and pages. Keep the section ids: news items link to `#complete` and `#deadline`. The two checklists are plain checkboxes with a CSS counter and nothing is saved. `GuideActions.tsx` (print checklist, share) is the one client component on an information page. The late-filing notice and the reduction steps name dates: update them after 31 December 2026 and 31 January 2027. Penalty amounts were checked against secondary reports quoting section 182, not the Ordinance text itself: confirm there before changing them.
- **404:** `app/not-found.tsx`, `noindex`, links to the main pages.
- **Claims:** no government affiliation, team history or credentials.
- **Author (`/about#author`, `lib/author.ts`):** the one named person (Mohsin Raza, Founder, his own LinkedIn link) as a card under the question heading "Who Is the Founder of FindTaxCalculator?" (name, role, bio, areas of work as tags, LinkedIn button); no written by / reviewed by strip (removed on request). In "How We Keep Information Accurate" the source-check and "Who reviews the pages" cards stay. Put in `bio` and `focus` only what he has confirmed (his LinkedIn profile cannot be fetched by tools: he pastes it). The bio was adjusted to the site's scope: the calculators cover salaried people only, so it does not say "freelancers and businesses" or "estimate deductions", and it does not say "recognized"; never invent a degree, employer or a tax adviser/accountant/lawyer credential (`tests/author.test.ts` blocks the usual titles). The page says no qualified tax professional reviews the pages: if one does, name them here, with proof. The Person (`founder` of the Organization, `author` of the About page) is built in `lib/seo.ts` from the same file.

## Contact Form (`/contact`)
- **Layout:** one white card; left "Connect With Us" (dark panel: email, location, `site.responseTime`), right the form. Stacked on phones.
- **Delivery (`lib/contact.ts`, tested):** the browser posts to Web3Forms with `NEXT_PUBLIC_WEB3FORMS_KEY` (set at build time). No API route: Web3Forms takes browser requests only on the free plan. Without a key, "Send Message" opens the visitor's email app and never claims the message was sent.
- **States:** `idle`, `submitting`, `success`, `error`. Success clears the fields and shows `SentPopup` (6 s, pauses on hover/focus, close button and Escape). Errors stay on screen with the text kept and an email link.
- The Privacy Policy names Web3Forms: change the provider or the fields there too. Hidden `botcheck` box = honeypot.

## Dark Theme and Urdu (header buttons, `HeaderTools.tsx`)
- **Choices:** kept in local storage (`lib/preferences.ts`); the Privacy Policy says so. An inline script in `<head>` applies the theme before the first paint.
- **Dark theme:** `app/dark.css` is generated from every other style sheet by `scripts/dark-theme.mjs`. After changing a colour run `pnpm theme` (a test fails until you do). Hand fixes go in `app/dark-extra.css`.
- **Urdu:** `UrduTranslator.tsx` + `lib/urdu/dom.js` swap the text of the page for `public/i18n/ur.json` (keys are the English text with numbers as `{0}`); pages stay English for search engines. New or changed English text needs its Urdu entry, or it shows in English. Text split by a link is several entries. Button names of the IRIS portal and brand names stay in English. The PDF is English only.

## Home Page Section Order
The cookie notice (`CookieNotice.tsx`, in the layout) sits at the bottom of the screen on every page until the visitor presses Accept; it stores only that it was accepted. It spans the full width of the screen. Ads or analytics need a consent tool instead, not this notice.
Hero + calculator, How to use, "On this page" links, Common salaries (with salary examples), How to calculate (with the Rs. 150,000 example), Tax slabs, What the calculation includes, Compare tax years, Explore calculators, FAQ, Official sources and methodology (`methodologySources` in `lib/official-sources.ts`), Official resources, Learn more, Who we are, Quran reflection, Need help, footer (owner's order).
- **Who we are (`WhoWeAreSection.tsx`):** one white card; list only things the site really does, no credentials or services.
- **Need help (`HelpSection.tsx`):** a link to `/contact`. No form here.
- These two sections and the extra space under the jump links are home only (`.fx-home`). The warm Ayah card is on both calculator pages.

## Section A & B: Tax on Common Salaries & Income Tax Slabs Sections
- **Placement:** Homepage (`app/page.tsx`) directly below the Hero / SingleYearCalculator and before `FaqSection`.
- **Salary example cards (`SalaryExampleCard.tsx`):** below the table, one card per example: H3, monthly salary and effective rate, tax a month and a year, how each slab adds up, take-home. Every figure comes from `lib/examples.ts` (tested against the tax engine).
- **Section A (`CommonSalariesSection.tsx`):** H2 `Tax on common salaries, FY 2026–27` (small line) + `What does your salary look like after tax?`; 4 left-aligned columns (`Monthly gross salary`, `Monthly income tax`, `Monthly take-home`, `Annual income tax`); dark panel with the take-home column as a white key column (`th.col-key`), all four columns fit a phone screen without side scrolling. Server Component.
- **Section B (`TaxSlabsSection.tsx`):** H2 `Income tax slabs in Pakistan`; 2 columns (`Annual taxable income`, `Income tax calculation`); dark panel with ruled rows and left bars (orange on the top slab), a ladder of one bar per slab rate drawn from `TAX_RULES` (`.fx-ladder`, `data-many` above 8 rates); year buttons for the three newest years and an `Earlier years` `<select>` for the rest of `lib/tax.ts` (small client component).
- The two tables stay visibly different from each other while sharing the theme.

## Trust Indicators & Verification Date Management
- **Central Configuration:** All verification and trust dates are strictly maintained in `lib/site.ts`:
  - `site.taxRatesLastUpdated`: Last verified date for tax calculation rules and rates (e.g. `"14 November 2026"`).
  - `site.officialResourcesLastReviewed`: Last reviewed date for official government links and portals (e.g. `"14 November 2026"`).
- **Date Accuracy Rule:** Dates must NEVER be automatically generated (no `Date.now()`, no `new Date()`, no build/deployment time auto-stamps). They must reflect actual human/agent verification activity against official FBR sources.
- **Hero dates:** `Hero.tsx` (multi-year) has the home hero's design (tagline pill, last word of the H1 in `#FFC47D`, four-line introduction) with two points (`"Updated for FY 2026–2027 (Tax Year 2027) FBR tax slabs"`, the free/private note) and the line `"Last updated: [site.taxRatesLastUpdated]"`; the home hero shows `"Last updated: [site.taxRatesLastUpdated]"`; `PageHero` shows no date (except the filing and deductions guides, see "Dates").
- **Official Resources Badge (`ResourcesSection.tsx`):**
  - Displays `"Last reviewed: [site.officialResourcesLastReviewed]"` under the section heading.

## Official Resources Section Styling
- Light themed section (see "Calculator Pages Design"); white cards. Card text and URLs come from `ResourcesSection.tsx`.

## FAQ Section Architecture & Accessibility
- **Home FAQ count:** seven questions show at first; "Show more questions" reveals the rest (`initialCount` on `FaqSection`). Hidden items stay in the HTML.
- **Structure:** H2 section heading with semantic H3 headings (`.faq-question-heading`) wrapping each accordion trigger. Styling lives in `app/calculator-theme.css` (one card per question, green border on the open card).
- **Accessibility:** Trigger uses `<button type="button" className="faq-trigger">` with `aria-expanded`, `aria-controls={panelId}`, and unique `id`. Panel uses `role="region"` with `aria-labelledby`. Full keyboard navigation (Tab, Enter, Space) with visible focus ring.
- **Single-expand model:** One question expanded at a time. Clicking an open question closes it; clicking another question expands it while collapsing the previous one.
- **+ / − State indicator:** Right-aligned responsive SVG inside a styled circle badge (`.faq-icon-wrapper`). Vertical bar rotates and scales to 0 when expanded, transitioning smoothly between `+` and `−`.
- **Transitions:** Pure CSS grid transition (`grid-template-rows: 0fr -> 1fr`) with `var(--ease-out)`, avoiding layout shifts, external libraries, and JavaScript height calculations. Fully respects `prefers-reduced-motion: reduce`.

## Multi-Year Calculator Page Content Sections Architecture
- **Placement:** Multi-Year Calculator page (`app/multi-year-calculator/page.tsx`) beneath `Hero` / `MultiYearCalculator`.
- **Flow & Order (owner's order):**
  1. `<Hero><MultiYearCalculator /></Hero>` (one short introduction from `page.tsx`, four lines on desktop), `<MultiYearCompareSection />`, the "On this page" links
  2. `<YearComparisonSection />` and `<SalaryScenariosSection />` (figures from `lib/examples.ts`)
  3. `<CalculationMethodSection />`, `<WhyTaxChangesSection />`, `<TaxYearsSection />` (the last two and the compare text are in `MultiYearContent.tsx`)
  4. `<ExploreCalculatorsSection />`, `<FaqSection initialCount={5} />`
  5. `<MethodologySection title="Official FBR Sources and Calculation Methodology" logos />` (the source boxes show the FBR emblem and IRIS logo in the 44px icon tile; the home page keeps icons), `<LearnMoreSection />`, `<ResourcesSection />`, `<QuranReflection />`
- **Copy and the tool:** the calculator has no "select a tax year" control. Text must describe adding a salary period with dates for each year, and monthly salary only.
- **Section 1: Calculation Method (`CalculationMethodSection.tsx`):**
  - Eyebrow pill: `"CALCULATION METHOD"` with calculator icon.
  - Heading (H2): `"How Does the Multi-Year Salary Tax Calculator Work?"`.
  - 4 cards `01`–`04`: Enter Your Salary, Select the Tax Years, Apply the Relevant FBR Tax Slabs, Review the Comparison (two columns from 640px, four from 1040px).
- **Section 2: Multi-Year FAQ (`FaqSection.tsx`):**
  - Eyebrow badge: `"COMMON QUESTIONS"`.
  - Heading (H2): `"Frequently Asked Questions About Multi-Year Salary Tax"`.
  - Content: the multi-year specific FAQs (`multiYearFaqs` in `lib/faqs.ts`), the owner's eight first; five show until "Show more questions". All feed the `FAQPage` JSON-LD.
- **Section 3: Official Resources (`ResourcesSection.tsx`):**
  - Eyebrow: `"OFFICIAL TAX REFERENCES"`.
  - Heading (H2): `"Official Pakistan Tax Resources"`.
  - Lead: `"Use these official government and FBR pages to check tax slabs, income tax rules and other tax information."`.
  - Shows the `"Last reviewed: [site.officialResourcesLastReviewed]"` indicator.
- **Section 4: Quranic Ayah (`QuranReflection.tsx`):**
  - Same design as the home page (`variant="warm"`, no eyebrow).
  - Ayah: Surah Al-Ma'idah (5:1) in Arabic (`يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ`).
  - English translation: `"O you who have believed, fulfill all contracts and obligations."`.
  - Citation: `"Surah Al-Ma'idah • 5:1"`. Theme of financial integrity, contracts, and fulfilling civic/employment obligations.

## Quran Reflection Section Architecture
- **Placement:** Homepage (`app/page.tsx`) below `ResourcesSection` and above `HelpSection`.
- **Content:** Surah Ibrahim (14:7) in Arabic (`لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ`) with `dir="rtl"` and `lang="ar"`, English translation ("If you are grateful, I will surely increase you."), and attribution badge (`Surah Ibrahim • 14:7`).
- **Typography & Styling:** home uses `variant="warm"` (card `#FFF8ED`, border `#F0D7B0`, Arabic `#111111` at weight 400, translation `#36443D`; side by side from 860px, stacked below). The multi-year page uses the same card with its own verse. Arabic uses self-hosted Amiri (`app/fonts/`, OFL licence beside it) through `next/font/local` with `preload: false`, with local Arabic fallbacks; bold, generous line-height for diacritics.

## Section Spacing & Visual Rhythm
- Calculator pages: set by `.fx-section` in `app/calculator-theme.css` (smaller padding from 760px down). Adjacent sections alternate between the soft background and the light green surface.

## Reusable Explore Calculators Section Architecture
- **Placement & Flow:** Embedded inline immediately after `FaqSection` on BOTH existing calculator pages (`app/page.tsx` and `app/multi-year-calculator/page.tsx`). No standalone tools directory page or route exists.
- **Data Configuration:** `lib/tools-directory.ts` provides a typed, scalable schema (`CalculatorTool`, `ToolCategory`).
- **Initial Category:** Exactly 1 category (`SALARY & INCOME`) with SVG wallet icon.
- **Dynamic Count Badge:** Category header renders dynamic count badge (`${count} ${count === 1 ? "Calculator" : "Calculators"}`) displaying `2 Calculators`.
- **Calculators Displayed (2 active tools):**
  1. `Salary Tax Calculator` (Description: `"Calculate your Pakistan salary income tax and take-home pay."`, Destination: `/`).
  2. `Multi-Year Income Tax Calculator` (Description: `"Calculate your salary tax across multiple fiscal years, including salary changes and job transitions."`, Destination: `/multi-year-calculator`).
- **Visual Design:** themed section with a category header (dot, icon, title, count badge) and tool cards in 2 columns on desktop, 1 on mobile.

## Deployment (Cloudflare Workers via OpenNext)
- `pnpm run build` runs `opennextjs-cloudflare build` (which runs a plain `next build` first, see `buildCommand` in `open-next.config.ts`; `pnpm build:next` = plain Next build only). Then `pnpm run deploy` or `npx wrangler deploy` uploads it. The deploy step needs the `.open-next` folder from the build.
- Config: `wrangler.jsonc` (Worker name `taxcaclculator`), `open-next.config.ts`, `public/_headers` (headers for static files; keep in sync with `next.config.ts`).
- `pnpm-workspace.yaml` `allowBuilds` must allow `esbuild` and `workerd`, or pnpm blocks their install scripts.
- Local check: `pnpm preview` (runs the Worker in workerd).
- **Page cache:** pages are prerendered and served from the Worker's static assets (`staticAssetsIncrementalCache` in `open-next.config.ts`); `pnpm run build` copies them there (`populateCache`). Nothing revalidates at runtime, so a content change needs a new deploy; add a real cache (R2/KV) before using ISR. Check: response header `x-nextjs-cache: HIT`. Do not add `enableCacheInterception` (it broke prefetch requests with Next.js 16).
- Worker size: the free plan allows 3 MiB gzip. `@react-pdf` (~4 MB) is kept out of the server bundle with `turbopack.resolveAlias` (`pdf-reports` → real file in the browser, `lib/pdf-reports-server-stub.ts` on the server). Always import the PDF code as `import("pdf-reports")`. Check the size with `npx wrangler deploy --dry-run` ("Total Upload ... gzip").
- Don't re-enable `cacheComponents` / `partialPrefetching` without checking Cloudflare support: pages returned HTTP 500 on Workers.
- No `fs`/file reads at runtime (no file system on Workers). The OG logo is embedded in `lib/og-logo.ts`.

## Offline Mode
- `public/sw.js` (service worker) + `app/components/layout/OfflineSupport.tsx` (registration in production, PDF chunk warm-up, offline notice). Mounted in `app/layout.tsx`.
- Pages are network-first with a saved fallback matched by path (query strings ignored, so shared links work offline). `/_next/static/*` is cache-first. RSC/data requests and other origins are not touched.
- New page → add its path to `PAGES` in `public/sw.js`. Keep `/sw.js` headers in `next.config.ts` (no-cache).
- Never cache calculation results or user input in the service worker.

## Motion (animations)
- One-shot scroll reveal for `.scroll-reveal` elements, triggered by `ScrollObserver.tsx` (`IntersectionObserver`) and styled in `app/globals.css`.
- Strictly no continuous scroll-linked opacity binding or `animation-timeline: view()`: prevents bottom-of-screen content fading. Once an element enters the viewport, it transitions in once and remains fully visible permanently.
- Above-the-fold content is immediately marked revealed on initial render to prevent blank flashes.
- Time-based animations use `backwards` fill (not `both`), so hover `transform`s keep working afterwards.
- The home hero illustration draws its line and drops the coins and badge once on load; the hero text is not animated (it is the LCP).
- Results/insights animate when they mount, not on every keystroke (they update in place). Charts use `animationDuration={450}`.
- Everything sits inside `@media (prefers-reduced-motion: no-preference)`. Users with reduced motion preferences get immediate, still layouts.

## Styling Rules
- Calculator pages: see "Calculator Pages Design". Other pages: follow `design-ref/` (green `#0F6B4C`, forest `#0B3D2E`, amber `#B7791F`; tokens in `app/globals.css`). Logo, OG images, PDF and `theme-color` still use these older colors.
- Breakpoints used: 1000px, 760px, 600px, 540px, 480px, 400px, 360px. No horizontal page scroll at 360px on the calculator pages.
- Inputs are at least 52px high, body text at least 16px, visible focus ring.

## Security Requirements
- Bounds checking for numeric fields (0 to Rs. 1,000,000,000), also when decoding shared links.
- HTTP security headers in `next.config.ts`.
- No external scripts; client-only calculation privacy.
- External links use `target="_blank" rel="noreferrer noopener"`.
- The header and footer use `public/logo-header.webp` (small copy of the logo). `public/logo.png` stays for the PDF and JSON-LD; change both together.
- JSON-LD is serialised with `<` escaped (`app/components/seo/JsonLd.tsx`).

## SEO
- All SEO text/settings: `lib/site.ts` and `lib/faqs.ts` (the body text of the information pages is in their `page.tsx`). Builders: `lib/seo.ts`. Guide: `SEO.md`.
- Per page: title, description, canonical, Open Graph/Twitter, JSON-LD (WebPage, WebApplication, FAQPage, BreadcrumbList). Site-wide: Organization + WebSite, robots, sitemap, manifest, icons.
- One H1 per page (Hero), H2 for sections, H3 for cards/FAQ items.

## Indexing
- **One host: `https://www.findtaxcalculator.com`** (owner's decision). The hosting redirects the bare domain and http:// to it; `site.url` (`lib/site.ts`) and `public/llms.txt` use it, so every canonical, sitemap URL, JSON-LD id and robots.txt line matches the address that answers. `tests/seo.test.ts` checks this. Do not set `NEXT_PUBLIC_SITE_URL` to the bare domain in the Cloudflare build variables.
- Every page is indexable by default: `app/layout.tsx` sets `robots: index, follow`; only `not-found.tsx` opts out.
- New page → add it to `pages` in `lib/site.ts` (that puts it in `sitemap.xml`; robots.txt points there). `tests/seo.test.ts` fails if a `page.tsx` is missing or marked noindex.
- `lastModified` dates in the sitemap are real edit dates (see "Dates"); Google uses them only while they stay accurate.
- No tag or ping can force Google to index a page. Google retired the sitemap ping, and its Indexing API is for job postings and livestreams only: do not add either. The owner submits the sitemap in Search Console (`GOOGLE_SITE_VERIFICATION`).

## Numeric Input Formatting Rules
- All amount inputs use live thousands separators via `lib/format.ts` (`MoneyInput` in `calculator/ui.tsx`).
- Values are cleaned to numbers before calculation; calculations never receive formatted strings.
- Cursor position is preserved while typing. Empty input stays empty (never becomes 0). Reset clears all fields.

## Verification Commands
- Type check: `node node_modules/typescript/bin/tsc --noEmit` (or `pnpm typecheck`)
- Lint: `pnpm lint`
- Tests: `pnpm test`
- Build: `pnpm run build` (OpenNext/Cloudflare) or `pnpm build:next` (plain Next build)
- Dev server: `node node_modules/next/dist/bin/next dev`
