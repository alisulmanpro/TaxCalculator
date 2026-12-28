// DESIGN SAMPLE (draft): shows every part of the article layout. It is not built for the live site.
// Before publishing it: open the three sources again, set `sourcesChecked`, set `published` to the real day and remove `draft`.
import type { Post } from "../posts.ts";
import { calculateTax, currency } from "../tax.ts";

const MONTHLY = 200_000;
const BONUS = 200_000;
const without = calculateTax({ income: MONTHLY * 12, year: "2026" });
const withBonus = calculateTax({ income: MONTHLY * 12 + BONUS, year: "2026" });
const extra = withBonus.tax - without.tax;
const share = Math.round((extra / BONUS) * 100);

const post: Post = {
  slug: "tax-on-salary-bonus",
  title: "How Much Tax Do You Pay on a Bonus in Pakistan?",
  seoTitle: "Tax on Bonus in Pakistan 2026-27, With an Example",
  description:
    "A bonus is taxed as salary in Pakistan. See how it changes your yearly tax for FY 2026–27, why more tax is cut in the bonus month, and check your own figure.",
  lead: "A bonus is not taxed at a separate rate. It is added to your salary for the year, so it is taxed at the slab your total reaches. Here is how that works, with real figures.",
  tag: "Salary tax",
  published: "2026-12-29",
  draft: true,
  quickAnswer: `A bonus is part of your salary, so it is taxed at the slab rate your yearly income reaches, not at a fixed bonus rate. For FY 2026–27, a monthly salary of ${currency(MONTHLY)} pays **${currency(without.tax)}** a year. Add a ${currency(BONUS)} bonus and the tax becomes **${currency(withBonus.tax)}**: the bonus adds ${currency(extra)}, which is ${share}% of it.`,
  sections: [
    {
      id: "bonus-is-salary",
      title: "Is a bonus taxed as salary in Pakistan?",
      navTitle: "Is a bonus salary?",
      blocks: [
        {
          type: "p",
          text: "Yes. Section 12 of the Income Tax Ordinance 2001 counts a bonus as part of your pay, together with overtime, commission and leave pay. So it goes into the same yearly total as your monthly salary.",
        },
        {
          type: "p",
          text: "That total is then taxed with the normal salaried slabs. There is no separate bonus slab. You can see every slab on our [income tax slabs page](/income-tax-slabs).",
        },
      ],
    },
    {
      id: "worked-example",
      title: "How is the tax on a bonus worked out?",
      navTitle: "Worked example",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Add up your yearly salary", text: `${currency(MONTHLY)} a month × 12 = ${currency(MONTHLY * 12)}.` },
            { title: "Add the bonus", text: `${currency(MONTHLY * 12)} + ${currency(BONUS)} = ${currency(MONTHLY * 12 + BONUS)}.` },
            { title: "Find the tax on the new total", text: `With the FY 2026–27 slabs, that is ${currency(withBonus.tax)} for the year.` },
            { title: "Compare with no bonus", text: `${currency(withBonus.tax)} − ${currency(without.tax)} = **${currency(extra)}** of extra tax.` },
          ],
        },
        {
          type: "table",
          caption: `Yearly tax on a ${currency(MONTHLY)} monthly salary, FY 2026–27`,
          head: ["", "Without bonus", `With a ${currency(BONUS)} bonus`],
          rows: [
            ["Yearly income", currency(MONTHLY * 12), currency(MONTHLY * 12 + BONUS)],
            ["Yearly tax", currency(without.tax), currency(withBonus.tax)],
            ["Take-home for the year", currency(MONTHLY * 12 - without.tax), currency(MONTHLY * 12 + BONUS - withBonus.tax)],
          ],
          note: "Figures from the site's tax engine (FY 2026–27, Tax Year 2027) for a salaried person with no other income, credits or exemptions.",
        },
        {
          type: "p",
          text: `The whole bonus falls inside the slab taxed at ${share}%, so ${share}% of it goes to tax. On a smaller salary the same bonus can sit in a lower slab; on a larger one, in a higher slab.`,
        },
        { type: "calculator" },
      ],
    },
    {
      id: "bonus-month",
      title: "Why is more tax cut in the month you get the bonus?",
      navTitle: "Tax in the bonus month",
      blocks: [
        {
          type: "p",
          text: "Under section 149 of the Ordinance, your employer deducts tax at your average rate, worked out on your estimated salary for the whole tax year. When a bonus is added, that estimate goes up, and so does the tax still to be deducted.",
        },
        {
          type: "p",
          text: "Many employers take the extra in the month they pay the bonus, which is why that pay slip can look heavy. Others spread it over the months left in the tax year. Either way, the total for the year should match the yearly figure above.",
        },
        {
          type: "callout",
          tone: "warm",
          title: "The tax year of a bonus",
          text: "A bonus counts in the tax year in which you receive it (1 July to 30 June). A bonus paid in July 2026 belongs to FY 2026–27, even if it is for work done earlier. The [multi-year calculator](/multi-year-calculator) puts a one-off bonus in the year of its payment month.",
        },
      ],
    },
    {
      id: "lower-tax",
      title: "Can you lower the tax on a bonus?",
      navTitle: "Lowering the tax",
      blocks: [
        {
          type: "p",
          text: "The bonus itself has no special relief. Some tax credits and exemptions can lower the tax on your total income, but whether one applies depends on your own case. Our guide to [tax deductions and credits](/tax-guides/tax-deductions-and-credits) explains the difference.",
        },
        {
          type: "list",
          items: [
            "Keep your pay slips and your employer's tax certificate for the year.",
            "If more tax was deducted than the tax on your full salary, you can claim it back in your return. See [how to file a tax return](/tax-guides/filing-your-tax-return).",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is the tax on a bonus a fixed percentage in Pakistan?",
      a: "No. It depends on the slab your yearly income reaches once the bonus is added. In the example on this page the bonus fell in the 20% slab, so 20% of it went to tax.",
    },
    {
      q: "Do I declare my bonus in my tax return?",
      a: "Yes. When you file a return, your bonus is part of the salary you declare. Your employer's tax certificate shows your total salary and the tax deducted from it.",
    },
    {
      q: "What if too much tax was deducted on my bonus?",
      a: "If the tax deducted during the year is more than the tax on your full salary, you can claim the extra back when you file your income tax return.",
    },
  ],
  sources: [
    {
      title: "Income Tax Ordinance 2001, amended up to 30 June 2026 (sections 12 and 149), FBR",
      url: "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf",
    },
    {
      title: "FBR tax rate card for Tax Year 2027 (salary slabs)",
      url: "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf",
    },
    { title: "Finance Act 2026, FBR", url: "https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf" },
  ],
  sourcesChecked: "2026-12-28",
  calculator: {
    page: "home",
    title: "Check the tax on your own bonus",
    text: "Enter your monthly salary and your yearly bonus to see your tax and take-home pay for FY 2026–27.",
  },
};

export default post;
