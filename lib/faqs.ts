// FAQ content. These items are shown on the page AND written into the FAQPage
// structured data, so Google can show them as rich results. Edit them here.
// Keep answers plain text (no HTML) and keep them identical to what the page shows.

import { TAX_RULES, type FiscalYear } from "./tax.ts";

/** `more` is an optional link shown under the answer (not part of the structured data). */
export type Faq = { q: string; a: string; more?: { href: string; label: string } };

const amount = (value: number) => value.toLocaleString("en-US");

/** One year's salaried slabs in words, read from lib/tax.ts so the answer cannot drift from the calculator. */
function slabAnswer(year: FiscalYear) {
  const { limits, rates, surcharge } = TAX_RULES[year];
  const bands = limits.map((upper, index) => {
    const rate = `${Math.round(rates[index] * 1000) / 10}%`;
    if (index === 0) return `${rate} up to Rs. ${amount(upper)}`;
    const lower = limits[index - 1];
    if (upper === Infinity) return `${rate} above Rs. ${amount(lower)}`;
    return `${rate} on Rs. ${amount(lower + 1)}–${amount(upper)}`;
  });
  const extra = surcharge
    ? `A surcharge of ${Math.round(surcharge * 100)}% of the tax also applies when taxable income is above Rs. 10,000,000.`
    : "No surcharge applies to salaried persons this year.";
  return `${bands.join("; ")}. Each rate applies only to the income inside its band. ${extra}`;
}

export const singleYearFaqs: Faq[] = [
  {
    q: "What are the income tax slabs in Pakistan for FY 2026-2027?",
    a: `For FY 2026–2027 (1 July 2026 – 30 June 2027), the salaried-person slabs are: ${slabAnswer("2026")} The calculator applies these automatically when you pick FY 2026–27.`,
  },
  {
    q: "What were Pakistan's income tax brackets for FY 2025-2026?",
    a: `For FY 2025–2026 (1 July 2025 – 30 June 2026), the salaried-person slabs are: ${slabAnswer("2025")} Select FY 2025–26 in the calculator to see your tax under these rates.`,
  },
  {
    q: "How is income tax calculated on salary in Pakistan?",
    a: "Income tax on salary in Pakistan is calculated using the progressive FBR tax slabs applicable to the selected tax year. Your annual taxable salary is divided into relevant income brackets, and each tax rate applies only to the income within its respective bracket.",
  },
  {
    q: "How much tax is deducted on a Rs. 100,000 monthly salary in Pakistan?",
    a: "For FY 2026–27, a monthly salary of Rs. 100,000 equals an annual salary of Rs. 1,200,000. Based on the applicable salaried tax slabs, the estimated annual income tax is Rs. 6,000, or Rs. 500 per month, before other applicable adjustments.",
  },
  {
    q: "What is the tax-free salary limit in Pakistan for 2026-27?",
    a: "For FY 2026–27, annual taxable salary income up to Rs. 600,000 is exempt from income tax under the applicable salaried slabs. This is equivalent to Rs. 50,000 per month when salary is received evenly throughout the year.",
    more: { href: "/income-tax-slabs", label: "See all FBR salary tax slabs" },
  },
  {
    q: "Is the entire salary taxed at the highest tax slab?",
    a: "No. Pakistan uses a progressive tax system. Only the portion of annual taxable income falling within a particular tax slab is taxed at that slab's rate. Your entire salary is not taxed at the highest rate simply because you enter a higher income bracket.",
  },
  {
    q: "Does the salary tax calculator include annual bonuses?",
    a: "The calculator provides an optional annual bonus field. You can enter an applicable taxable salary bonus to estimate its effect on your annual salary tax. Actual employer withholding may differ depending on payroll adjustments and applicable rules.",
  },
  {
    q: "Why is my employer deducting more tax than the salary tax calculator shows?",
    a: "Your employer may include annual bonuses, taxable allowances, salary increases or adjustments for earlier months when estimating your yearly tax. These factors can make actual monthly withholding different from a simplified calculator estimate.",
  },
  {
    q: "Is this an official FBR salary tax calculator?",
    a: "No. Find Tax Calculator is an independent online calculator that estimates salary income tax using the applicable published FBR tax slabs. It is not an official Federal Board of Revenue website or government service.",
  },
  {
    q: "Can I calculate salary tax for previous financial years?",
    a: "Yes. Select an available historical fiscal year in the calculator to estimate salary tax using the applicable rates for that year. You can also use the Multi-Year Income Tax Calculator to compare tax estimates across supported years.",
    more: { href: "/multi-year-calculator", label: "Open the Multi-Year Calculator" },
  },
  {
    q: "What is the difference between gross salary and take-home salary?",
    a: "Gross salary is your salary before applicable deductions. Take-home salary is the amount remaining after income tax and other deductions included in the calculation are subtracted.",
  },
  {
    q: "Is my salary information stored when I use this calculator?",
    a: "The calculator performs calculations privately in your browser. Your salary inputs are processed locally rather than being submitted to a calculator server.",
    more: { href: "/privacy-policy#calculator-inputs", label: "How share links and your figures are handled" },
  },
  {
    q: "How much tax will I pay on my salary in Pakistan?",
    a: "That depends on your gross monthly salary and the fiscal year. Type your salary into the calculator to see monthly tax, annual tax and your effective tax rate for any fiscal year from 2020–21 to 2026–27.",
  },
  {
    q: "What will my take-home salary be after tax?",
    a: "The result table shows your monthly and annual net income, which is your take-home pay. It is your gross income minus income tax and minus any monthly deductions you enter, such as provident fund or EOBI. Those deductions do not reduce the income that is taxed.",
  },
  {
    q: "Can I compare income tax across multiple years in Pakistan?",
    a: "Yes. In the single-year calculator, choose a second fiscal year under “Compare with”. For salary changes across several years, open the Multi-Year Calculator at /multi-year-calculator.",
  },
];

export const multiYearFaqs: Faq[] = [
  {
    q: "What is a multi-year salary tax calculator?",
    a: "A multi-year salary tax calculator is an online tool that compares salary income tax across different financial years. It applies the relevant tax slabs for each selected year to help users understand changes in their salary tax liability.",
  },
  {
    q: "How can I compare salary tax across different years in Pakistan?",
    a: "Add a salary period for each tax year in the multi-year calculator, enter your monthly salary and review the calculated results. The calculator uses the applicable FBR salary tax slabs for each selected year.",
  },
  {
    q: "Why does income tax on the same salary change every year?",
    a: "Income tax can change because the government may revise salary tax slabs, rates and other tax provisions through annual Finance Acts. Therefore, the same salary can produce different tax amounts in different years.",
  },
  {
    q: "What is the difference between a single-year and multi-year salary tax calculator?",
    a: "A single-year salary tax calculator estimates income tax for one selected fiscal year. A multi-year salary tax calculator allows users to compare salary tax calculations across multiple available fiscal years.",
  },
  {
    q: "What is the financial year for income tax in Pakistan?",
    a: "Pakistan's normal income tax year ends on 30 June and covers the 12 months leading up to that date. For example, FY 2026-27 runs from 1 July 2026 to 30 June 2027.",
  },
  {
    q: "Can I calculate my salary tax for previous years?",
    a: "Yes. You can use the calculator to compare your salary tax for the historical tax years supported by the tool. Set the period dates to the relevant year, and the tax rules applicable to that period are used.",
    more: { href: "/", label: "Single-year calculator for years back to FY 2020–21" },
  },
  {
    q: "Are historical salary tax rates the same as current FBR rates?",
    a: "No. Salary tax slabs and rates can differ between tax years. Historical calculations should use the relevant rates for the selected year, not automatically apply the latest tax slabs.",
    more: { href: "/income-tax-slabs#what-changed", label: "See how the slabs changed" },
  },
  {
    q: "Is a multi-year salary tax calculator an official FBR tool?",
    a: "No. Find Tax Calculator is an independent online calculator, not an official FBR service. It provides estimates using the applicable tax rules and rates implemented for the supported years.",
  },
  {
    q: "When should I use a Multi-Year Salary Tax Calculator?",
    a: "Use it whenever your salary changed during the year, if you switched employers, received a mid-month increment, had a gap between jobs, or want to compare your tax and take-home pay across fiscal years from 2024–25 to 2026–27.",
  },
  {
    q: "How does Pakistan's 1 July to 30 June fiscal year affect my salary?",
    a: "In Pakistan, the tax year runs from 1 July to 30 June of the following year. Your income tax is calculated on the aggregate salary received within that specific 12-month period, rather than the calendar year. Earnings from January to June belong to the ending fiscal year, while earnings from July to December belong to the new fiscal year.",
  },
  {
    q: "How is salary tax calculated if I change jobs during the year?",
    a: "You enter each job as an independent salary period with its respective start and end dates. The calculator combines all income earned from both employers within that same 1 July – 30 June fiscal year to determine your cumulative taxable income and apply the appropriate progressive tax bracket.",
  },
  {
    q: "How do I calculate salary tax after a salary increment?",
    a: "When you receive a salary increment, enter your old salary up to the effective date, and add a new period starting from the date of the raise. The calculator prorates each period based on actual calendar days and aggregates them into that fiscal year's total earnings.",
  },
  {
    q: "Why does the calculator count exact calendar days?",
    a: "Jobs often start or end in the middle of a month. Counting the exact calendar days in each salary period, instead of rounding to whole months, prorates your salary, regular bonus and deductions for that month.",
  },
  {
    q: "How is salary divided when it crosses two fiscal years?",
    a: "If a salary period extends across 30 June (for instance, 1 May to 31 August), the calculator automatically splits the period at the 30 June boundary. Days up to 30 June are allocated to the earlier fiscal year, and days from 1 July onward are allocated to the new fiscal year under its new tax rules.",
  },
  {
    q: "Which tax slabs are applied to each fiscal year?",
    a: "Each fiscal year has its own slabs set by that year's Finance Act. The calculator applies the FY 2024–25, FY 2025–26 or FY 2026–27 slabs to the income of that year. A surcharge on tax also applies to income above Rs. 10 million in FY 2024–25 (10%) and FY 2025–26 (9%), but not in FY 2026–27.",
  },
  {
    q: "How is the final tax liability determined?",
    a: "Within each fiscal year, salary and regular bonuses are added up to give annual taxable income, and that year's progressive rates are applied to it. Monthly deductions are then subtracted, together with the tax, to estimate your take-home pay; they do not reduce the taxable income.",
  },
  {
    q: "Is tax on a partial-year salary calculated differently?",
    a: "The slabs are the same. If you join or leave a job mid-year, only the salary that falls inside that fiscal year is added up, and the year's slabs are applied to that total.",
  },
  {
    q: "Can I calculate tax for two jobs at the same time?",
    a: "Salary periods in the calculator cannot overlap. To estimate the year's tax on two jobs held at once, add the two monthly salaries together and enter them as one period. Each employer's monthly deduction may differ from this estimate.",
  },
];

/**
 * General questions about income tax in Pakistan, shown on the FAQs page (/faqs). They name no rate, amount,
 * form number or penalty, because those change every year. The calculators' own questions (above) stay on the
 * calculator pages. Facts match the tax guides: fiscal year 1 July – 30 June, the FBR's 30 September due date
 * for individuals, registration and returns on IRIS.
 */
export const generalTaxFaqs: Faq[] = [
  {
    q: "What is income tax in Pakistan?",
    a: "Income tax is a tax on the income a person earns in a year. It is charged under the Income Tax Ordinance, 2001, and collected by the Federal Board of Revenue (FBR). Salary, business profit, rent and some other income are taxed under different rules.",
  },
  {
    q: "Who pays income tax on a salary?",
    a: "A salaried person pays tax on the part of the year's salary that falls above the first, 0% slab. The slabs are set each year by the Finance Act, so whether you pay tax, and how much, depends on your annual salary and on the fiscal year.",
  },
  {
    q: "What is a fiscal year and what is a tax year?",
    more: { href: "/income-tax-slabs", label: "See the slabs for each fiscal year" },
    a: "Pakistan's fiscal year runs from 1 July to 30 June. The FBR names the tax year after the year in which the fiscal year ends, so 1 July 2026 to 30 June 2027 is tax year 2027. Salary earned in January belongs to the fiscal year that ends the following June.",
  },
  {
    q: "What are income tax slabs?",
    more: { href: "/tax-guides/income-tax-slabs", label: "Read the guide to tax slabs" },
    a: "Slabs are income bands, each with its own rate. A rate applies only to the income that falls inside its band, so earning enough to reach a higher band does not put all of your income into the higher rate.",
  },
  {
    q: "Are the slabs different for salaried people?",
    more: { href: "/income-tax-slabs", label: "See the salaried-person slabs" },
    a: "Yes. The Income Tax Ordinance has a separate rate schedule for salaried individuals, which applies when most of a person's taxable income is salary. Other income, such as business profit, follows other rules.",
  },
  {
    q: "How is tax on a salary worked out?",
    more: { href: "/", label: "Open the salary tax calculator" },
    a: "Add up the salary for the fiscal year, including any bonus, to get the annual income. Then apply each slab to the part of the income inside it and add the results. Our salary tax calculator does these steps and shows the tax slab by slab.",
  },
  {
    q: "How does tax deduction from salary work in Pakistan?",
    a: "Employers withhold income tax from salaries as the law requires and pass it to the FBR. The amount withheld is an advance payment. The final tax for the year is settled when the return is filed.",
  },
  {
    q: "Do I still need to file a return if tax is deducted from my salary?",
    a: "Withholding does not by itself take the place of a return. Who must file is set by law and by FBR notices, and the rules change, so check the latest FBR notice or ask a qualified adviser about your case.",
  },
  {
    q: "What is an NTN?",
    more: { href: "/tax-guides/filing-your-tax-return", label: "Read how to file your return" },
    a: "An NTN is a National Tax Number, the number the FBR uses to identify a taxpayer. You register for it on the FBR's online portal, IRIS, which is also where income tax returns are filed.",
  },
  {
    q: "What is IRIS?",
    more: { href: "/tax-guides/filing-your-tax-return", label: "Read how to file your return" },
    a: "IRIS is the FBR's online portal. Taxpayers use it to register, file returns, pay tax and see their records. Always use the FBR's own website to reach it.",
  },
  {
    q: "When is the deadline to file an individual income tax return?",
    more: { href: "/tax-guides/filing-your-tax-return", label: "Read the filing guide" },
    a: "The FBR lists 30 September as the due date for an individual's return for the tax year that ended on 30 June. The FBR has said it grants extensions only in specific cases, so do not rely on one. Read the latest FBR notice before you file.",
  },
  {
    q: "What happens if I file my return late?",
    a: "Filing late can bring penalties and late-filer status, which has further consequences. The exact amounts and effects are set by law and change, so check them on the FBR website.",
  },
  {
    q: "What is the difference between a deduction, an exemption and a tax credit?",
    more: { href: "/tax-guides/tax-deductions-and-credits", label: "Read the guide to deductions and credits" },
    a: "A deduction lowers the income that is taxed. An exemption removes some income from tax altogether. A credit lowers the tax itself. The relief you can claim depends on the law for that year. Our guide on tax deductions and credits explains the three terms.",
  },
  {
    q: "What is the difference between gross salary and take-home pay?",
    more: { href: "/multi-year-calculator", label: "Compare years with the multi-year calculator" },
    a: "Gross salary is the amount before anything is taken off. Take-home pay is what reaches you after income tax and other deductions, such as a provident fund contribution. Our calculators show both.",
  },
  {
    q: "Is FindTaxCalculator an official FBR service?",
    more: { href: "/about#accuracy", label: "How we keep information accurate" },
    a: "No. FindTaxCalculator is an independent website. It is not part of the FBR and does not file returns, give tax advice or hold your tax records. Its results are estimates, so check anything important with the FBR or a qualified adviser.",
  },
];

/** Questions of the filing guide (/tax-guides/filing-your-tax-return). */
export const filingFaqs: Faq[] = [
  {
    q: "How can I file my income tax return online in Pakistan?",
    a: "Log in to FBR IRIS, open the return for your tax year, enter your income and tax deducted, complete the wealth statement, pay any balance and submit.",
    more: { href: "#complete", label: "See the filing steps" },
  },
  {
    q: "Can I file my FBR tax return without hiring a tax consultant?",
    a: "Yes. Many people with simple salary income do it themselves. Get expert help if you have a business, foreign income or property sales.",
  },
  {
    q: "What documents are required for income tax return filing?",
    a: "Your CNIC, salary certificate, bank details, tax deduction certificates, records of other income, and details of assets and loans.",
    more: { href: "#documents", label: "Open the documents checklist" },
  },
  {
    q: "How can I register on the FBR IRIS portal?",
    a: "Open iris.fbr.gov.pk, choose new registration, enter your details, verify your phone and email, and set a password.",
    more: { href: "#register", label: "See the registration steps" },
  },
  {
    q: "How can I get my NTN number using CNIC?",
    a: "For individuals, the CNIC itself works as the NTN once you register on IRIS.",
  },
  {
    q: "Who is required to file an income tax return in Pakistan?",
    a: "Anyone with taxable income above the limit, plus people who meet other conditions, such as owning certain property or a vehicle above 1,000cc.",
    more: { href: "#do-you-file", label: "See the full list" },
  },
  {
    q: "What is the difference between a filer and a non-filer?",
    a: "A filer is on the Active Taxpayers List and usually pays lower withholding tax. A non-filer is not on the list and pays more.",
    more: { href: "#filer-status", label: "Compare filer and non-filer" },
  },
  {
    q: "How can I check my filer status using CNIC?",
    a: "Send \"ATL\", a space and your 13-digit CNIC to 9966.",
    more: { href: "#filer-status", label: "Other ways to check" },
  },
  {
    q: "What is a wealth statement and why is it required?",
    a: "It lists your assets and debts. It helps show that your income and spending match the change in your wealth.",
    more: { href: "#wealth", label: "How the wealth statement works" },
  },
  {
    q: "Can a salaried person file an income tax return independently?",
    a: "Yes. With a salary certificate and your bank details, you can do it on your own.",
    more: { href: "/", label: "Estimate your salary tax" },
  },
  {
    q: "Do freelancers need to file income tax returns in Pakistan?",
    a: "Yes, in most cases, even if tax was already deducted from their receipts.",
    more: { href: "#your-case", label: "Read the freelancer note" },
  },
  {
    q: "Can I file a nil income tax return?",
    a: "Yes. If you have no income to report, select No Income and still complete your wealth details.",
  },
  {
    q: "What happens if I miss the income tax return deadline?",
    a: "You can still file, but a late filing penalty can apply. To get on the ATL, you must pay a surcharge or use Form ATL-U.",
    more: { href: "#late", label: "Read the late filing rules" },
  },
  {
    q: "Can I revise my income tax return after submission?",
    a: "Yes, within five years. After the first 60 days, you generally need the Commissioner's approval.",
    more: { href: "#after", label: "What to do after submitting" },
  },
  {
    q: "How can I check whether my tax return has been submitted successfully?",
    a: "Look in your completed tasks on IRIS and download the acknowledgement.",
  },
];

/** Questions on the deductions and tax credits guide. Figures match the page: re-check after each Finance Act. */
export const deductionFaqs: Faq[] = [
  {
    q: "How can I reduce income tax on my salary legally in Pakistan?",
    a: "Claim the reliefs you qualify for, such as Zakat, approved donations, pension fund payments and tuition fees, and adjust tax already collected on phone bills or vehicles.",
  },
  {
    q: "Is a donation a tax deduction or a tax credit?",
    a: "A donation to an approved organisation gives a tax credit under section 61. It lowers your tax, not your taxable income.",
  },
  {
    q: "How much pension fund payment gets a tax credit?",
    a: "The eligible amount is your contribution or 20% of taxable income, whichever is lower. The credit is worked out at your average tax rate.",
  },
  {
    q: "Can I claim my children’s school fees?",
    a: "Only the tuition fee, and only if your taxable income is below Rs. 1.5 million. The deduction is the lowest of 5% of the fee, 25% of taxable income or Rs. 60,000 per child.",
  },
  {
    q: "Is medical allowance taxable in Pakistan?",
    a: "It is exempt up to 10% of basic salary when your job terms give no free treatment or repayment of medical bills. Any amount above that is taxable.",
  },
  {
    q: "Do teachers still get a 25% tax rebate?",
    a: "No. The 25% reduction for full-time teachers and researchers ended after tax year 2025.",
  },
  {
    q: "Can I adjust tax paid on my mobile bill?",
    a: "Yes, tax collected on mobile and internet use can generally be adjusted in your return. Keep the tax certificate from your provider.",
  },
  {
    q: "Can life or health insurance premiums save tax?",
    a: "No. The tax credits for these premiums were removed in 2022.",
  },
];

/** Questions of the tax system guide (/tax-guides/understanding-tax-system). */
export const systemFaqs: Faq[] = [
  {
    q: "How does the tax system in Pakistan work?",
    a: "The FBR collects federal taxes, including income tax on non-farm income, and provinces collect others, such as agricultural income tax and sales tax on services. Much income tax is taken at source and then adjusted in your yearly return.",
  },
  {
    q: "Which authority collects income tax in Pakistan?",
    a: "The Federal Board of Revenue (FBR) collects income tax under the Income Tax Ordinance, 2001. Tax on agricultural income is collected by the provinces.",
  },
  {
    q: "What is the tax year in Pakistan?",
    a: "It normally runs from 1 July to 30 June and is named after the year in which it ends. So 1 July 2026 to 30 June 2027 is tax year 2027.",
  },
  {
    q: "Who is a tax resident of Pakistan?",
    a: "An individual who is in Pakistan for 183 days or more in the tax year is a resident. Section 82 of the Ordinance also covers some other cases, such as government employees posted abroad.",
  },
  {
    q: "What are the five heads of income?",
    a: "Salary, income from property, income from business, capital gains and income from other sources.",
  },
  {
    q: "What is tax deducted at source?",
    a: "Tax that is taken before or when you get or pay money. An employer deducts it from salary. It is also collected on some bills, bank profit, vehicles and property deals.",
  },
  {
    q: "If my employer deducts tax, do I still need to file a return?",
    a: "Deduction of tax is not the same as filing. If you fall under section 114, for example your taxable income is above the tax-free limit, you need to file a return.",
  },
  {
    q: "What is the difference between direct and indirect tax?",
    a: "A direct tax is charged on you or what you own, such as income tax on your salary. An indirect tax is included in a price, such as sales tax on goods.",
  },
  {
    q: "How can I check if I am a filer?",
    a: "Send ATL, a space and your 13-digit CNIC without dashes by SMS to 9966, or check the Active Taxpayers List on the FBR website.",
  },
  {
    q: "Do freelancers pay income tax in Pakistan?",
    a: "Freelance earnings are generally business income and belong in your tax return. A bank may deduct tax on payments from abroad. How it is treated depends on the type of work and how you are paid.",
  },
  {
    q: "Do I need a tax consultant to file a return?",
    a: "No law requires one for a simple return. You can file yourself on IRIS. Advice helps with business income, foreign income, property sales or an FBR notice.",
  },
  {
    q: "Is my CNIC my NTN?",
    a: "For individuals, the FBR uses the CNIC number as the registration number. You still need to register on IRIS before you can file.",
  },
];
