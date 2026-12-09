// ─────────────────────────────────────────────────────────────────────────────
//  TAX NEWS — the items of /tax-news. Add the newest item at the top, then change `pageDates.news` and
//  `pages.news.sitemap.lastModified` in lib/site.ts.
//
//  Rules: write the summary in your own words, state only what the source says, and link every item to its source.
//  Never publish placeholder or invented news: visitors rely on it. Dates are the date of the event, typed by hand.
//  `related` is where "Read more" goes; `related` and `more` also decide on which pages the item is listed under
//  "Tax news on this topic" (RelatedNews).
// ─────────────────────────────────────────────────────────────────────────────

export type NewsCategory = "Tax collection" | "Return forms" | "Late returns" | "Filing deadline" | "Salary tax rates";

/** A page of this site. `label` says what the reader finds there. */
export type NewsLink = { href: string; label: string };

export type NewsItem = {
  /** Anchor on the page (/tax-news#id). Keep it stable. */
  id: string;
  /** Date of the event, YYYY-MM-DD. */
  date: string;
  category: NewsCategory;
  title: string;
  paragraphs: string[];
  sources: { name: string; href: string }[];
  /** The page that explains the topic of the item. */
  related: NewsLink;
  /** Other pages on the same topic. */
  more: NewsLink[];
};

export const newsItems: NewsItem[] = [
  {
    id: "salaried-tax-collection-jul-nov-2026",
    date: "2026-12-04",
    category: "Tax collection",
    title: "Salaried people paid Rs. 234 billion in income tax from July to November",
    paragraphs: [
      "FBR figures reported in early December put the income tax paid by salaried people at Rs. 234 billion in the first five months of FY 2026–27, against Rs. 216 billion in the same months a year earlier. That is Rs. 18 billion, or about 8.3%, more.",
      "The rise came although rates for some salary bands were lowered from 1 July 2026. These are totals for all salaried people, not a change in what any one person pays.",
    ],
    sources: [
      {
        name: "ProPakistani",
        href: "https://propakistani.pk/2026/12/04/salaried-tax-up-property-tax-down-fbr-data-shows-where-the-money-is-really-coming-from/",
      },
      { name: "Samaa", href: "https://www.samaa.tv/2087361543-salaried-class-pays-rs234bn-in-tax-fbr-collection-rises" },
    ],
    related: { href: "/tax-guides/income-tax-slabs", label: "how salary tax is worked out" },
    more: [
      { href: "/", label: "Salary tax calculator" },
      { href: "/income-tax-slabs", label: "Income tax slabs 2026–27" },
    ],
  },
  {
    id: "draft-return-forms-tax-year-2027",
    date: "2026-12-02",
    category: "Return forms",
    title: "FBR issues draft return forms for Tax Year 2027",
    paragraphs: [
      "The Federal Board of Revenue has issued draft electronic income tax return forms for Tax Year 2027 through S.R.O. 2340(I)/2026. The drafts cover individuals (including salary income), associations of persons, companies, SMEs and small shopkeepers.",
      "Comments can be sent for 30 days from publication in the official Gazette. These are drafts, so the final forms may differ.",
    ],
    sources: [{ name: "PkRevenue", href: "https://pkrevenue.com/fbr-tax-year-2027-income-tax-return-forms/" }],
    related: { href: "/tax-guides/filing-your-tax-return", label: "how to file your income tax return" },
    more: [
      { href: "/tax-guides/tax-deductions-and-credits", label: "Deductions and tax credits" },
      { href: "/faqs", label: "Income tax FAQs" },
    ],
  },
  {
    id: "ombudsman-late-returns-2026",
    date: "2026-12-02",
    category: "Late returns",
    title: "Tax Ombudsman tells FBR to help people who missed the Tax Year 2026 deadline",
    paragraphs: [
      "The Federal Tax Ombudsman has directed the FBR to process extension and relief applications quickly, including under section 119 of the Income Tax Ordinance, 2001, for taxpayers who could not file by 31 October 2026 because of the late return form and problems with the IRIS portal.",
      "This is about applications from taxpayers. It is not a new deadline for everyone.",
    ],
    sources: [
      {
        name: "ProPakistani",
        href: "https://propakistani.pk/2026/12/04/tax-ombudsman-orders-fbr-to-help-taxpayers-who-missed-2026-return-deadline/",
      },
    ],
    related: { href: "/tax-guides/filing-your-tax-return#complete", label: "completing your return on IRIS" },
    more: [{ href: "/faqs", label: "Questions about returns" }],
  },
  {
    id: "return-deadline-extended-2026",
    date: "2026-10-15",
    category: "Filing deadline",
    title: "Tax Year 2026 return deadline was extended to 31 October 2026",
    paragraphs: [
      "The FBR first moved the 30 September deadline to 15 October 2026, and then to 31 October 2026 through Circular No. 04 of 2026-27. Both extensions were made under section 214A of the Income Tax Ordinance, 2001.",
      "The extended date has now passed. Check the FBR website for the position that applies to you.",
    ],
    sources: [
      { name: "Business Recorder (31 October)", href: "https://www.brecorder.com/news/40444487" },
      { name: "Dawn (15 October)", href: "https://www.dawn.com/news/2033868/fbr-extends-return-filing-deadline-to-oct-15" },
    ],
    related: { href: "/tax-guides/filing-your-tax-return#deadline", label: "the usual filing deadline" },
    more: [{ href: "/faqs", label: "Questions about the deadline" }],
  },
  {
    id: "salary-tax-changes-2026-27",
    date: "2026-07-01",
    category: "Salary tax rates",
    title: "Salary tax changes for FY 2026–27: new slabs and no surcharge for salaried people",
    paragraphs: [
      "The Finance Act, 2026 took effect on 1 July 2026. For salaried people the rate on the band from Rs. 2.2 million to Rs. 3.2 million fell from 23% to 20%, and on the band from Rs. 3.2 million to Rs. 4.1 million from 30% to 25%.",
      "The top 35% rate now starts above Rs. 7 million, with 29% and 32% bands below it. The 9% surcharge on salaried income above Rs. 10 million no longer applies. Annual salary up to Rs. 600,000 is still taxed at 0%.",
    ],
    sources: [
      { name: "Finance Act, 2026 (FBR, PDF)", href: "https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf" },
      { name: "PwC Tax Summaries", href: "https://taxsummaries.pwc.com/pakistan/individual" },
    ],
    related: { href: "/income-tax-slabs#what-changed", label: "the old and new slabs side by side" },
    more: [
      { href: "/tax-guides/income-tax-slabs", label: "How income tax slabs work" },
      { href: "/multi-year-calculator", label: "Multi-year tax calculator" },
    ],
  },
];

/** The items that belong to a page of this site, newest first. */
export const newsFor = (path: string) =>
  newsItems.filter((item) => [item.related, ...item.more].some((link) => link.href.split("#")[0] === path));
