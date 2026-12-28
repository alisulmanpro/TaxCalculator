// ─────────────────────────────────────────────────────────────────────────────
//  SEO & SITE SETTINGS — the one file the person doing SEO needs to edit.
//
//  • Site name, domain, language, social handles  → `site`
//  • Title / description / H1 / keywords per page → `pages`
//  • FAQ questions & answers (also feed the FAQ rich result) → lib/faqs.ts
//  • Step-by-step guide                           → SEO.md
//
//  Everything below is read by: <head> metadata (app/layout.tsx + each page),
//  canonical URLs, sitemap.xml, robots.txt, JSON-LD structured data, the social
//  share image (opengraph-image.tsx) and the web manifest. Change it here once
//  and it changes everywhere.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * "Last updated" dates of the information pages (YYYY-MM-DD). Change a date only when that page's
 * wording changes: it is shown on the page and written to sitemap.xml.
 */
export const pageDates = {
  about: "2026-12-28",
  privacy: "2026-12-28",
  terms: "2026-12-28",
  contact: "2026-12-09",
  faqs: "2026-12-10",
  slabs: "2026-12-29",
  guides: "2026-12-28",
  guideSystem: "2026-12-26",
  guideSlabs: "2026-12-26",
  guideDeductions: "2026-12-26",
  guideFiling: "2026-12-28",
  news: "2026-12-09",
  blog: "2026-12-28",
  sitemap: "2026-12-08",
} as const;

/**
 * Social media profiles shown as icons in the footer. Paste the full address of a profile into `url` when the account
 * exists: the icon then becomes a link and the address is added to the Organization structured data.
 */
export const socialLinks = [
  { id: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/company/find-tax-calculator-pakistan/" },
  { id: "facebook", name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597224077308" },
  { id: "instagram", name: "Instagram", url: "https://www.instagram.com/findtaxcalculator/" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com/@findtaxcalculaor" },
] as const satisfies readonly { id: string; name: string; url: string }[];

export type SocialId = (typeof socialLinks)[number]["id"];

export const site = {
  /** Brand name shown in titles, structured data and the share image. */
  name: "FindTaxCalculator.com",
  /** Short name used by the web manifest / home-screen icon. */
  shortName: "FindTaxCalculator",
  /**
   * Production domain with no trailing slash. The live site is served on www: the hosting redirects
   * findtaxcalculator.com (and http://) to https://www.findtaxcalculator.com, so canonicals, sitemap.xml, robots.txt,
   * structured data and llms.txt must use the www address too (owner's decision, 29 Dec 2026).
   * NEXT_PUBLIC_SITE_URL overrides it (only for a staging site; never set it to the bare domain).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.findtaxcalculator.com").replace(/\/+$/, ""),
  /** Official contact email address. */
  contactEmail: "contact@findtaxcalculator.com",
  /** Shown on the contact page and in the "Message sent" popup. It is a promise to visitors: keep it true. */
  responseTime: "Typically within 24-48 business hours",
  /** Language of the content (html lang attribute + structured data). */
  language: "en",
  /** OpenGraph locale. */
  locale: "en_PK",
  /** Country the content is about. */
  country: "Pakistan",
  /** Theme colour used by the browser UI and the web manifest. */
  themeColor: "#0F6B4C",
  /** Optional: X/Twitter handle without the @ (leave "" if none). */
  twitterHandle: "",
  /** Optional: other profile URLs for the Organization structured data (social profiles go in `socialLinks`). */
  sameAs: [] as string[],
  /**
   * Search Console / Bing verification codes. Prefer setting these as
   * environment variables so they are not committed:
   *   GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION
   */
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION ?? "",
    bing: process.env.BING_SITE_VERIFICATION ?? "",
  },
  /** Fiscal years covered — used in descriptions and structured data. */
  fiscalYearsCovered: "FY 2020–21 to FY 2026–27",
  /**
   * Last verified update date for tax rates and calculator logic.
   * Format: D MMMM YYYY. Update manually only after verified tax schedule changes.
   */
  taxRatesLastUpdated: "14 November 2026",
  /**
   * Last reviewed date for official resources links and government portals.
   * Update manually only when links and authority records are checked.
   */
  officialResourcesLastReviewed: "14 November 2026",
} as const;

export type PageKey =
  | "home"
  | "multiYear"
  | "slabs"
  | "guides"
  | "guideSystem"
  | "guideSlabs"
  | "guideDeductions"
  | "guideFiling"
  | "faqs"
  | "news"
  | "blog"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "sitemap";
/** Pages that are calculators (they get WebApplication structured data). */
export type CalculatorKey = "home" | "multiYear";

export type PageSeo = {
  /** URL path, starting with "/". */
  path: string;
  /** <title> — the site name is added automatically unless `absoluteTitle` is set. Keep the total near 60 characters. */
  title: string;
  /** Use `title` exactly as written, without adding the site name. */
  absoluteTitle?: boolean;
  /** Meta description — aim for 140–160 characters. */
  description: string;
  /** Visible <h1>. */
  h1: string;
  /** Short text under the H1. */
  lead: string;
  /** Title for social cards (defaults to `title`). */
  socialTitle?: string;
  /** Text printed on the social share image. */
  socialImageText: string;
  /** Keywords (Google ignores the tag, but Bing and internal search use it). */
  keywords: string[];
  /** Sitemap hints. Update `lastModified` whenever the page content changes. */
  sitemap: { priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly"; lastModified: string };
  /** Label used in the main navigation and breadcrumbs. */
  navLabel: string;
  /** What the tool does, for WebApplication structured data (calculator pages only). */
  appDescription?: string;
};

export const pages: Record<PageKey, PageSeo> = {
  home: {
    path: "/",
    title: "Salary Tax Calculator Pakistan 2026-27 – FBR Income Tax",
    absoluteTitle: true,
    description:
      "Calculate salary tax in Pakistan for FY 2026-27. Use our free income tax calculator to see monthly tax, annual tax and take-home salary under FBR slabs.",
    h1: "Salary Tax Calculator Pakistan 2026-27",
    lead: "Use this free Pakistan Salary Tax Calculator for FY 2026–27 (Tax Year 2027). Enter your gross monthly salary to calculate your monthly income tax, annual tax liability and take-home salary under FBR salaried tax slabs. Add any bonus, deductions or tax already paid.",
    socialImageText: "Monthly tax, yearly tax and take-home salary",
    keywords: [
      "salary tax calculator Pakistan",
      "income tax calculator Pakistan",
      "FBR salary tax calculator",
      "monthly salary tax calculator Pakistan",
      "take home salary calculator Pakistan",
      "salary tax 2026-27 Pakistan",
    ],
    sitemap: { priority: 1, changeFrequency: "monthly", lastModified: "2026-12-28" },
    navLabel: "Salary tax",
    appDescription:
      "Calculates Pakistan salaried-person income tax, monthly and annual take-home pay, tax slabs and year-to-year comparison.",
  },
  multiYear: {
    path: "/multi-year-calculator",
    title: "Multi-Year Salary Tax Calculator Pakistan – Compare Tax Years",
    absoluteTitle: true,
    description:
      "Compare your salary tax across multiple tax years in Pakistan. Use our free multi-year income tax calculator to compare historical FBR salary tax slabs and annual tax estimates.",
    h1: "Multi-Year Salary Tax Calculator Pakistan",
    lead: "Compare tax for FY 2024–25 to 2026–27 (Tax Years 2025–2027), including salary increases, job changes and part-year salary.",
    socialImageText: "Compare salary tax across financial years",
    keywords: [
      "multi year salary tax calculator Pakistan",
      "multi year income tax calculator Pakistan",
      "compare salary tax across years",
      "income tax comparison 2025-26 vs 2026-27",
      "salary increment tax calculator Pakistan",
      "salary tax after changing jobs Pakistan",
    ],
    sitemap: { priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-28" },
    navLabel: "Multi-year",
    appDescription:
      "Calculates Pakistan salary income tax across several salary periods, splitting each period by fiscal year and adding up gross, tax and net income.",
  },
  slabs: {
    path: "/income-tax-slabs",
    title: "Pakistan Income Tax Slabs 2026-27 – FBR Salary Tax Rates",
    absoluteTitle: true,
    description:
      "FBR salary tax slabs for 2026-27 and earlier years back to 2020-21. See the tax-free salary limit, income tax rates and what changed from 2025-26.",
    h1: "Pakistan Income Tax Slabs 2026-27",
    lead: "Salaried income tax rates for FY 2026–27 (Tax Year 2027), what changed from 2025–26, and every year back to 2020–21.",
    socialImageText: "Salaried income tax slabs, year by year",
    keywords: [
      "Pakistan income tax slabs",
      "FBR salary tax slabs 2026-27",
      "income tax rates Pakistan",
      "tax free salary in Pakistan",
      "historical income tax slabs Pakistan",
    ],
    sitemap: { priority: 0.8, changeFrequency: "monthly", lastModified: pageDates.slabs },
    navLabel: "Income Tax Slabs",
  },
  guides: {
    path: "/tax-guides",
    title: "Pakistan Tax Guides: Slabs, Deductions and Filing",
    absoluteTitle: true,
    description:
      "Plain-English income tax guides for salaried people in Pakistan: the tax system, how slabs work, deductions and credits, and filing your return.",
    h1: "Pakistan Tax Guides",
    lead: "Plain-English guides that help you understand and file income tax in Pakistan.",
    socialImageText: "Pakistan tax guides in plain English",
    keywords: ["Pakistan tax guides", "income tax guide Pakistan", "how to file tax return Pakistan", "salaried tax guide"],
    sitemap: { priority: 0.8, changeFrequency: "monthly", lastModified: pageDates.guides },
    navLabel: "Tax Guides",
  },
  guideSystem: {
    path: "/tax-guides/understanding-tax-system",
    title: "Tax System in Pakistan Explained: 2026-27 Simple Guide",
    absoluteTitle: true,
    description:
      "How the tax system in Pakistan works: FBR and provinces, tax year, residency, five income heads, tax at source and who must file. Simple 2026-27 guide.",
    h1: "Understanding the Tax System in Pakistan",
    lead: "Who collects tax, what income is taxed, how it leaves your salary and when to file, in simple words and pictures.",
    socialImageText: "Pakistan's tax system, explained simply",
    keywords: [
      "tax system in Pakistan",
      "how does tax work in Pakistan",
      "FBR tax system explained",
      "types of taxable income Pakistan",
      "types of taxes in Pakistan",
      "direct and indirect taxes in Pakistan",
      "how to check filer status",
      "tax resident in Pakistan",
    ],
    sitemap: { priority: 0.7, changeFrequency: "monthly", lastModified: pageDates.guideSystem },
    navLabel: "Understanding the Tax System",
  },
  guideSlabs: {
    path: "/tax-guides/income-tax-slabs",
    title: "How Income Tax Slabs Work in Pakistan: Salaried Guide",
    absoluteTitle: true,
    description:
      "How Pakistan's progressive income tax works for salaried people: slabs, tax years, the surcharge and a worked example, with links to the calculators.",
    h1: "Income Tax Slabs & System",
    lead: "How progressive slabs turn a salary into a tax figure, explained step by step with a worked example.",
    socialImageText: "How progressive income tax slabs work",
    keywords: ["how income tax slabs work Pakistan", "progressive tax Pakistan", "salaried person tax system"],
    sitemap: { priority: 0.7, changeFrequency: "monthly", lastModified: pageDates.guideSlabs },
    navLabel: "Income Tax Slabs & System",
  },
  guideDeductions: {
    path: "/tax-guides/tax-deductions-and-credits",
    title: "Tax Deductions and Credits in Pakistan 2026-27 Guide",
    absoluteTitle: true,
    description:
      "Save tax on salary in Pakistan: Zakat, donation, pension, school fee and home loan relief, with limits, examples and how to claim in FBR IRIS.",
    h1: "Tax Deductions & Credits in Pakistan",
    lead: "A simple guide for salaried people: what you can claim, how much it saves and how to claim it.",
    socialImageText: "Deductions, credits and exemptions explained",
    keywords: ["tax deductions in Pakistan", "tax credit for salaried person", "how to save tax on salary in Pakistan"],
    sitemap: { priority: 0.7, changeFrequency: "monthly", lastModified: pageDates.guideDeductions },
    navLabel: "Tax Deductions & Credits",
  },
  guideFiling: {
    path: "/tax-guides/filing-your-tax-return",
    title: "How to File Income Tax Return in Pakistan – FBR IRIS Guide",
    absoluteTitle: true,
    description:
      "Learn how to file income tax return in Pakistan using FBR IRIS. Explore NTN registration, required documents, wealth statement, tax payment and filer status.",
    h1: "How to File an Income Tax Return in Pakistan",
    lead: "Register on FBR’s IRIS portal, declare your income, complete your wealth statement, pay any balance and submit, one step at a time.",
    socialImageText: "Filing your income tax return, step by step",
    keywords: [
      "how to file income tax return in Pakistan",
      "FBR IRIS portal",
      "NTN registration with CNIC",
      "wealth statement Pakistan",
      "check filer status ATL",
      "income tax return last date 2026",
    ],
    sitemap: { priority: 0.8, changeFrequency: "monthly", lastModified: pageDates.guideFiling },
    navLabel: "Filing Your Tax Return",
  },
  faqs: {
    path: "/faqs",
    title: "Pakistan Income Tax FAQs: Slabs, Returns and NTN",
    absoluteTitle: true,
    description:
      "Answers on Pakistan income tax: slabs, fiscal year, tax deduction from salary, NTN, IRIS, the 30 September return due date and take-home pay.",
    h1: "Frequently Asked Questions",
    lead: "Plain answers to common questions about income tax in Pakistan, for salaried people.",
    socialImageText: "Pakistan income tax questions, answered",
    keywords: ["Pakistan income tax FAQ", "what is NTN Pakistan", "salary tax questions Pakistan", "FBR return deadline"],
    sitemap: { priority: 0.6, changeFrequency: "monthly", lastModified: pageDates.faqs },
    navLabel: "FAQs",
  },
  news: {
    path: "/tax-news",
    title: "Pakistan Tax News – FBR and Salary Tax Updates",
    absoluteTitle: true,
    description:
      "Pakistan tax news for salaried people: FBR return forms and deadlines and salary tax changes, each summarised in plain English with a link to its source.",
    h1: "Pakistan Tax News",
    lead: "Recent FBR and salary tax updates in plain English, each with a link to its source.",
    socialImageText: "FBR and salary tax updates",
    keywords: ["Pakistan tax news", "FBR news", "salary tax changes Pakistan", "income tax return deadline Pakistan"],
    sitemap: { priority: 0.7, changeFrequency: "weekly", lastModified: pageDates.news },
    navLabel: "Tax News",
  },
  blog: {
    path: "/blog",
    title: "Salary Tax Blog Pakistan: Articles",
    absoluteTitle: true,
    description:
      "Read articles about salary tax in Pakistan in simple English. Search by title or tag to find the topic you need.",
    h1: "Pakistan Salary Tax, Explained in Plain Words",
    lead: "Short, simple answers about salary tax, each linked to the calculator that does the maths for you.",
    socialImageText: "Salary tax articles in simple English",
    keywords: ["salary tax blog Pakistan", "salary tax articles Pakistan"],
    sitemap: { priority: 0.6, changeFrequency: "weekly", lastModified: pageDates.blog },
    navLabel: "Blog",
  },
  about: {
    path: "/about",
    title: "About FindTaxCalculator | Pakistan Income Tax Calculators",
    absoluteTitle: true,
    description:
      "Learn about FindTaxCalculator, our mission, Pakistan income tax calculators and our approach to helping users understand salary tax and take-home pay.",
    h1: "Making Pakistan Income Tax Easier to Understand",
    lead: "Why we built this site, how it works and how our calculators help you understand salary income tax and take-home pay in Pakistan.",
    socialTitle: "About FindTaxCalculator",
    socialImageText: "Salary tax and take-home pay, made easier to understand",
    keywords: ["about FindTaxCalculator", "Pakistan income tax calculators", "salary tax Pakistan"],
    sitemap: { priority: 0.5, changeFrequency: "yearly", lastModified: pageDates.about },
    navLabel: "About Us",
  },
  contact: {
    path: "/contact",
    title: "Contact Us",
    description:
      "Contact FindTaxCalculator with the contact form or by email about the calculators, a figure that looks wrong or an idea. Please send no tax documents.",
    h1: "Contact Us",
    lead: "Questions about a calculator, a figure that looks wrong or an idea for improving the site? Send us a message.",
    socialImageText: "Questions or feedback? Write to us",
    keywords: ["contact FindTaxCalculator", "tax calculator feedback"],
    sitemap: { priority: 0.4, changeFrequency: "yearly", lastModified: pageDates.contact },
    navLabel: "Contact Us",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "Read the FindTaxCalculator Privacy Policy to understand how we handle calculator inputs, website information, cookies, analytics and advertising.",
    h1: "Your Privacy Matters to Us",
    lead: "See how FindTaxCalculator handles your visit, calculator inputs, cookies and related information.",
    socialImageText: "How calculator inputs, cookies and website data are handled",
    keywords: ["FindTaxCalculator privacy policy", "calculator privacy", "cookies and advertising"],
    sitemap: { priority: 0.4, changeFrequency: "yearly", lastModified: pageDates.privacy },
    navLabel: "Privacy Policy",
  },
  terms: {
    path: "/terms-of-use",
    title: "Terms of Use",
    description:
      "Review the terms of use for FindTaxCalculator, including calculator estimates, user responsibilities, tax information and website limitations.",
    h1: "Terms of Use",
    lead: "Read the terms and conditions for using FindTaxCalculator and its tax calculation tools.",
    socialImageText: "Estimates, responsibilities and limits of our calculators",
    keywords: ["FindTaxCalculator terms of use", "tax calculator disclaimer"],
    sitemap: { priority: 0.4, changeFrequency: "yearly", lastModified: pageDates.terms },
    navLabel: "Terms of Use",
  },
  sitemap: {
    path: "/sitemap",
    title: "Sitemap",
    description:
      "The calculators and key pages of FindTaxCalculator.com in one place. Open a page, copy its link or scan a QR code to share it.",
    h1: "Sitemap",
    lead: "Our calculators and key pages in one place. Open one, copy its link or scan its QR code.",
    socialImageText: "Our calculators and key pages in one place",
    keywords: ["FindTaxCalculator sitemap", "Pakistan tax calculator pages"],
    sitemap: { priority: 0.3, changeFrequency: "monthly", lastModified: pageDates.sitemap },
    navLabel: "Sitemap",
  },
};

/** Absolute URL for a path on this site. */
export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** Full <title> text including the site name (used in social cards and the JSON-LD name). */
export const fullTitle = (page: PageSeo) => (page.absoluteTitle ? page.title : `${page.title} | ${site.name}`);

/** "2026-11-30" → "30 November 2026" (the same on every server and browser). */
export const longDate = (isoDate: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
