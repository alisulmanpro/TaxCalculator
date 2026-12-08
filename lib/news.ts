// ─────────────────────────────────────────────────────────────────────────────
//  TAX NEWS — the items of /tax-news. Add the newest item at the top, then change `pageDates.news` and
//  `pages.news.sitemap.lastModified` in lib/site.ts.
//
//  Rules: write the summary in your own words, state only what the source says, and link every item to its source.
//  Dates are the date of the event, typed by hand.
// ─────────────────────────────────────────────────────────────────────────────

export type NewsItem = {
  /** Anchor on the page (/tax-news#id). Keep it stable. */
  id: string;
  /** Date of the event, YYYY-MM-DD. */
  date: string;
  title: string;
  paragraphs: string[];
  sources: { name: string; href: string }[];
  /** A page of this site that helps with the topic. */
  related?: { href: string; label: string };
};

export const newsItems: NewsItem[] = [
  {
    id: "draft-return-forms-tax-year-2027",
    date: "2026-12-02",
    title: "FBR issues draft return forms for Tax Year 2027",
    paragraphs: [
      "The Federal Board of Revenue has issued draft electronic income tax return forms for Tax Year 2027 through S.R.O. 2340(I)/2026. The drafts cover individuals (including salary income), associations of persons, companies, SMEs and small shopkeepers.",
      "Comments can be sent for 30 days from publication in the official Gazette. These are drafts, so the final forms may differ.",
    ],
    sources: [{ name: "PkRevenue", href: "https://pkrevenue.com/fbr-tax-year-2027-income-tax-return-forms/" }],
    related: { href: "/tax-guides/filing-your-tax-return", label: "How to file your income tax return" },
  },
  {
    id: "ombudsman-late-returns-2026",
    date: "2026-12-02",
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
    related: { href: "/tax-guides/filing-your-tax-return", label: "How to file your income tax return" },
  },
  {
    id: "return-deadline-extended-2026",
    date: "2026-10-15",
    title: "Tax Year 2026 return deadline was extended to 31 October 2026",
    paragraphs: [
      "The FBR first moved the 30 September deadline to 15 October 2026, and then to 31 October 2026 through Circular No. 04 of 2026-27. Both extensions were made under section 214A of the Income Tax Ordinance, 2001.",
      "The extended date has now passed. Check the FBR website for the position that applies to you.",
    ],
    sources: [
      { name: "Business Recorder (31 October)", href: "https://www.brecorder.com/news/40444487" },
      { name: "Dawn (15 October)", href: "https://www.dawn.com/news/2033868/fbr-extends-return-filing-deadline-to-oct-15" },
    ],
    related: { href: "/faqs", label: "Common questions about returns" },
  },
  {
    id: "salary-tax-changes-2026-27",
    date: "2026-07-01",
    title: "Salary tax changes for FY 2026–27: new slabs and no surcharge for salaried people",
    paragraphs: [
      "The Finance Act, 2026 took effect on 1 July 2026. For salaried people the rate on the band from Rs. 2.2 million to Rs. 3.2 million fell from 23% to 20%, and on the band from Rs. 3.2 million to Rs. 4.1 million from 30% to 25%.",
      "The top 35% rate now starts above Rs. 7 million, with 29% and 32% bands below it. The 9% surcharge on salaried income above Rs. 10 million no longer applies. Annual salary up to Rs. 600,000 is still taxed at 0%.",
    ],
    sources: [
      { name: "Finance Act, 2026 (FBR, PDF)", href: "https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf" },
      { name: "PwC Tax Summaries", href: "https://taxsummaries.pwc.com/pakistan/individual" },
    ],
    related: { href: "/income-tax-slabs#what-changed", label: "Compare the 2025–26 and 2026–27 slabs" },
  },
];
