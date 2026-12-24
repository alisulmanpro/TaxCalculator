import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { PrintButton, ShareButton } from "@/app/components/info/GuideActions";
import { Icon } from "@/app/components/info/icons";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import RelatedNews from "@/app/components/news/RelatedNews";
import { deductionFaqs } from "@/lib/faqs";
import { filingLinks, financeAct2026Url } from "@/lib/official-sources";
import { articleJsonLd, infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, longDate, pageDates, pages } from "@/lib/site";
import { calculateTax, currency, type FiscalYear } from "@/lib/tax";
// The guide design (.fr- classes) is shared with the filing guide.
import "../filing-your-tax-return/filing-guide.css";

/*
 * Guide to deductions, tax credits and exemptions for salaried people.
 *
 * Every limit below was checked against the Income Tax Ordinance, 2001 amended up to 30 June 2026
 * (sections 60, 60D, 61, 63, 63A, 149 and the Second Schedule). Re-check them after each Finance Act.
 * The examples are computed by the calculator's own engine.
 * When the wording changes, update `pageDates.guideDeductions` in lib/site.ts (shown in the hero) and re-check
 * READ_MINUTES.
 */

export const metadata: Metadata = pageMetadata("guideDeductions");

const ORDINANCE_PDF = "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf";
const RATE_CARD = "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf";
const RECORDS = "https://fbr.gov.pk/categ/file-income-tax-return/51147/80860/71163";

/** Examples use FY 2026–27 (tax year 2027). lib/tax.ts names a year by the calendar year it starts in. */
const YEAR: FiscalYear = "2026";
const taxOn = (income: number) => calculateTax({ income, year: YEAR }).tax;

const INCOME = 3_000_000;
const PAID = 100_000;
const TAX = taxOn(INCOME);
/** Zakat is a deductible allowance: taxable income goes down. */
const zakatSaving = TAX - taxOn(INCOME - PAID);
/** Credits use the average rate: tax before credits ÷ taxable income × eligible amount. */
const credit = (amount: number) => (TAX / INCOME) * amount;
const PENSION = 300_000;

const FEE_INCOME = 1_400_000;
const FEES = 300_000;
const CHILDREN = 2;
const feeAllowance = Math.min(FEES * 0.05, FEE_INCOME * 0.25, 60_000 * CHILDREN);
const feeSaving = taxOn(FEE_INCOME) - taxOn(FEE_INCOME - feeAllowance);

/** About 200 words a minute over the article and its questions. */
const READ_MINUTES = 9;

const DOCUMENTS = [
  "Salary certificate showing tax deducted",
  "Zakat certificate",
  "Tuition fee receipts and school details",
  "Donation receipts, cheque proof and the organisation’s approval",
  "Pension fund statement",
  "Bank statement of home loan interest, and property papers",
  "Tax certificates for phone, internet, vehicle and property",
];

/** The short list kept beside the text on wide screens. */
const SIDE_LINKS = [
  { href: filingLinks.iris, name: "FBR IRIS portal" },
  { href: ORDINANCE_PDF, name: "Income Tax Ordinance" },
  { href: financeAct2026Url, name: "Finance Act, 2026" },
  { href: RATE_CARD, name: "Withholding rate card" },
  { href: RECORDS, name: "Record keeping" },
];

function Table({ caption, head, rows }: { caption: string; head: string[]; rows: string[][] }) {
  return (
    <div className="ft-table-wrap">
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((cell) => (
              <th scope="col" key={cell}>
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first}>
              <th scope="row">{first}</th>
              {rest.map((cell, index) => (
                <td key={index}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const sections: DocSection[] = [
  {
    id: "quick-answer",
    icon: "zap",
    title: "How can a salaried person save tax in Pakistan?",
    navTitle: "Quick answer",
    body: (
      <>
        <p>
          You can legally pay less tax on salary by claiming the reliefs the law gives you. The main ones are Zakat,
          children’s tuition fees, donations to approved organisations, payments into an approved pension fund, interest on a
          small home loan and, for some people, medical allowance.
        </p>
        <Table
          caption="Main tax reliefs for salaried people in Pakistan"
          head={["Relief", "Type", "Main limit"]}
          rows={[
            ["Zakat (section 60)", "Deduction", "Zakat paid under the Zakat and Ushr Ordinance, 1980"],
            ["Tuition fees (section 60D)", "Deduction", "Taxable income below Rs. 1.5 million"],
            ["Donations (section 61)", "Tax credit", "Up to 30% of taxable income"],
            ["Pension fund (section 63)", "Tax credit", "Up to 20% of taxable income"],
            ["Home loan interest (section 63A)", "Tax credit", "Up to 30% of taxable income"],
            ["Medical allowance", "Exemption", "Up to 10% of basic salary"],
          ]}
        />
        <p>
          New to slabs? First read <Link href={pages.guideSlabs.path}>how income tax slabs work</Link>, or check this year’s{" "}
          <Link href={pages.slabs.path}>income tax slabs</Link>.
        </p>
      </>
    ),
  },
  {
    id: "three-things",
    icon: "scale",
    title: "Tax deduction vs tax credit vs exemption",
    navTitle: "Deduction vs credit",
    panel: true,
    body: (
      <>
        <p>These three words sound alike, but they work in different places.</p>
        <ul>
          <li>
            <strong>A deduction</strong> (the law calls it a deductible allowance) lowers the income that is taxed.
          </li>
          <li>
            <strong>A tax credit</strong> lowers the tax itself, after the slabs have been applied.
          </li>
          <li>
            <strong>An exemption</strong> keeps a part of your income out of tax from the start.
          </li>
        </ul>
        <p>
          In short: taxable income = salary − exempt amounts − deductions. Final tax = slab tax − tax credits. Tax already
          collected from you is then taken off the final tax.
        </p>
      </>
    ),
  },
  {
    id: "deductions",
    icon: "wallet",
    title: "Tax deductions for salaried persons",
    navTitle: "Deductions",
    body: (
      <>
        <h3>Zakat deduction (section 60)</h3>
        <p>
          Zakat paid in the tax year under the Zakat and Ushr Ordinance, 1980 comes off your taxable income. Other charity
          that you call Zakat does not count here. An unused amount is not refunded or carried to another year. Keep the
          Zakat deduction certificate, for example from your bank.
        </p>
        <h3>Children’s tuition fee deduction (section 60D)</h3>
        <p>
          You can claim this only if your taxable income is below Rs. 1.5 million. The deduction is the <strong>lowest</strong>{" "}
          of these three:
        </p>
        <ul>
          <li>5% of the tuition fee paid</li>
          <li>25% of your taxable income</li>
          <li>Rs. 60,000 multiplied by the number of children</li>
        </ul>
        <p>
          <strong>Example:</strong> taxable income of {currency(FEE_INCOME)} and fees of {currency(FEES)} for {CHILDREN}{" "}
          children. The deduction is {currency(feeAllowance)}, which saves {currency(feeSaving)} of tax in FY 2026–27. Either
          parent who pays the fee can claim it. Keep fee receipts and the school’s name or NTN.
        </p>
      </>
    ),
  },
  {
    id: "tax-credits",
    icon: "receipt",
    title: "Tax credits in Pakistan",
    navTitle: "Tax credits",
    body: (
      <>
        <p>Most tax credits use your average tax rate, not your highest slab rate:</p>
        <p>
          <strong>Tax credit = (tax before credits ÷ taxable income) × eligible amount</strong>
        </p>
        <h3>Tax credit on donations (section 61)</h3>
        <ul>
          <li>Give to an approved non-profit organisation or an institution listed in the law.</li>
          <li>A cash donation counts only if you pay it by crossed cheque drawn on a bank.</li>
          <li>The eligible amount is limited to 30% of taxable income.</li>
          <li>The limit falls to 15% if you donate to an associate (a closely connected person or body).</li>
        </ul>
        <p>Before you give, ask for proof of approval and a receipt in your name.</p>
        <h3>Pension fund tax credit (section 63)</h3>
        <p>
          Money you put into an approved pension fund under the Voluntary Pension System Rules, 2005 earns a credit. The
          eligible amount is your contribution or 20% of taxable income, whichever is lower. Moving an existing balance into a
          pension account does not count. A normal provident fund or EOBI deduction is not this credit. Before you invest, ask
          the fund about fees, risk and the rules for taking money out.
        </p>
        <h3>Home loan tax credit (section 63A)</h3>
        <p>
          This credit is for interest (or share in rent) paid on a loan to build or buy <strong>one</strong> personal house with
          land up to 2,500 square feet, or a flat up to 2,000 square feet. The loan must come from a bank or another lender
          named in the law. The eligible amount is the interest paid or 30% of taxable income, whichever is lower. After you
          claim it, you cannot claim it for another house for the next 15 tax years.
        </p>
      </>
    ),
  },
  {
    id: "exemptions",
    icon: "shield",
    title: "Medical allowance and other exemptions",
    navTitle: "Exemptions",
    body: (
      <>
        <p>
          A medical allowance is exempt up to <strong>10% of your basic salary</strong> if your job terms do not give free
          medical treatment or repayment of medical bills. So with a basic salary of Rs. 100,000 a month, up to Rs. 10,000 of
          medical allowance can be tax free. Where your employer provides treatment or repays bills under your job terms, that
          benefit is treated separately.
        </p>
        <p>
          Some other receipts, such as certain gratuity, provident fund and pension payments, can also be exempt. The
          conditions are detailed, so check the Ordinance before you rely on them.
        </p>
      </>
    ),
  },
  {
    id: "adjustable-tax",
    icon: "database",
    title: "Claim tax already taken from your bills and purchases",
    navTitle: "Tax on bills",
    body: (
      <>
        <p>
          Many salaried people miss this. Some tax collected from you outside your salary can be adjusted against your final
          tax. It is not a deduction or a credit: it is tax you have already paid.
        </p>
        <Table
          caption="Common adjustable taxes and the proof to keep"
          head={["Where tax is taken", "Proof to keep"]}
          rows={[
            ["Mobile and internet (section 236)", "Tax certificate from your telecom or internet company"],
            ["Vehicle token tax (section 234)", "Paid token tax challan"],
            ["Vehicle registration (section 231B)", "Registration payment receipt"],
            ["Buying or selling property (sections 236K and 236C)", "Paid challan (CPR) in your name"],
          ]}
        />
        <p>
          Not all tax taken at source can be adjusted. Tax on bank profit, for example, is often final. Current collection
          rates are on the <ExternalLink href={RATE_CARD}>FBR withholding tax rate card</ExternalLink>.
        </p>
      </>
    ),
  },
  {
    id: "example",
    icon: "calculator",
    title: "Which saves more: Zakat, donation or pension fund?",
    navTitle: "Worked example",
    body: (
      <>
        <p>
          Take a taxable salary of {currency(INCOME)} in FY 2026–27. Tax before any relief is {currency(TAX)}.
        </p>
        <Table
          caption="Tax saved by three kinds of payment"
          head={["You pay", "How it works", "Tax saved"]}
          rows={[
            [`${currency(PAID)} Zakat`, "Deduction", currency(zakatSaving)],
            [`${currency(PAID)} approved donation`, "Credit at average rate", currency(credit(PAID))],
            [`${currency(PENSION)} into a pension fund`, "Credit at average rate", currency(credit(PENSION))],
          ]}
        />
        <p>
          The same {currency(PAID)} saves more as a Zakat deduction than as a donation credit. You still spend more than you
          save, so never pay only to cut tax. Want your own starting figure? Use the{" "}
          <Link href={pages.home.path}>salary tax calculator</Link>. It shows tax before these reliefs.
        </p>
      </>
    ),
  },
  {
    id: "ended",
    icon: "alert",
    title: "Tax reliefs that no longer apply",
    navTitle: "Ended reliefs",
    body: (
      <>
        <p>Some old guides still list these. Do not count on them for tax year 2026 or 2027:</p>
        <ul>
          <li>Credit for new shares and life insurance premium (section 62): removed in 2022.</li>
          <li>Credit for health insurance premium (section 62A): removed in 2022.</li>
          <li>
            Old home loan interest deduction (section 60C): removed in 2022. The newer credit under section 63A has its own
            conditions.
          </li>
          <li>The 25% tax reduction for full-time teachers and researchers: it ended after tax year 2025.</li>
        </ul>
      </>
    ),
  },
  {
    id: "claiming",
    icon: "login",
    title: "How to claim tax credits and deductions in FBR IRIS",
    navTitle: "How to claim",
    body: (
      <>
        <h3>Through your employer</h3>
        <p>
          Under section 149, your employer can adjust tax collected from you elsewhere, and credits for donations (section 61)
          and pension contributions (section 63), when working out monthly salary tax. Give your documents to payroll early.
        </p>
        <h3>In your income tax return</h3>
        <ol className="fr-numbered">
          <li>
            <span>
            Log in to <ExternalLink href={filingLinks.iris}>FBR IRIS</ExternalLink> and open the return for your tax year.
          </span>
          </li>
          <li>
            <span>Enter your salary and the tax your employer deducted.</span>
          </li>
          <li>
            <span>Add Zakat and tuition fees under deductible allowances.</span>
          </li>
          <li>
            <span>Add donations, pension and home loan amounts under tax credits.</span>
          </li>
          <li>
            <span>Add tax paid on bills and vehicles under adjustable (withholding) tax.</span>
          </li>
          <li>
            <span>Calculate, check the result against your documents, and submit.</span>
          </li>
        </ol>
        <p>
          For every screen, follow our guide on <Link href="/tax-guides/filing-your-tax-return">how to file your income tax return</Link>.
          Missed the deadline? See <Link href="/tax-guides/filing-your-tax-return#late">late filing rules</Link>.
        </p>
      </>
    ),
  },
  {
    id: "records",
    icon: "document",
    title: "Documents checklist and common mistakes",
    navTitle: "Documents",
    body: (
      <>
        <p>Collect these before you claim anything. Tick each one as you get it.</p>
        <div className="fr-print">
          <p className="fr-print-only fr-print-title">Documents for tax deductions and credits</p>
          <ul className="fr-checklist">
            {DOCUMENTS.map((text) => (
              <li key={text}>
                <label>
                  <input type="checkbox" />
                  <span>{text}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="fr-progress" data-total={DOCUMENTS.length} />
          <p className="fr-print-only">{absoluteUrl(pages.guideDeductions.path)}</p>
        </div>
        <div className="fr-actions">
          <PrintButton className="fr-btn" />
          <span>Your ticks stay on this screen only. Nothing is saved.</span>
        </div>
        <p>
          FBR says to <ExternalLink href={RECORDS}>keep return records for six years</ExternalLink>.
        </p>
        <Callout title="Avoid these mistakes" tone="warm">
          <p>
            Claiming a donation as a deduction, paying a cash donation without a crossed cheque, claiming tuition fees with
            income of Rs. 1.5 million or more, and claiming an ended relief.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "what-calculators-do",
    icon: "info",
    title: "What our calculators do and do not include",
    navTitle: "Our calculators",
    body: (
      <>
        <p>
          The <Link href={pages.home.path}>salary tax calculator</Link> and the{" "}
          <Link href={pages.multiYear.path}>multi-year tax calculator</Link> use the salaried slabs on your salary. They do not
          apply tax credits, exemptions or adjustable tax, so your final tax may be lower than the estimate. Optional deductions
          you enter there, such as provident fund or EOBI, lower take-home pay but not taxable income.
        </p>
      </>
    ),
  },
  {
    id: "sources",
    icon: "fileCheck",
    title: "Official sources",
    body: (
      <>
        <ul>
          <li>
            <ExternalLink href={ORDINANCE_PDF}>Income Tax Ordinance, 2001 (amended up to 30 June 2026)</ExternalLink>
          </li>
          <li>
            <ExternalLink href={financeAct2026Url}>Finance Act, 2026</ExternalLink>
          </li>
          <li>
            <ExternalLink href={RATE_CARD}>FBR withholding tax rate card, updated to 30 June 2026</ExternalLink>
          </li>
          <li>
            <ExternalLink href={RECORDS}>FBR: record keeping for income tax returns</ExternalLink>
          </li>
        </ul>
        <p>
          This guide is general information, not tax advice. Limits can change with each Finance Act. See{" "}
          <Link href={pages.news.path}>tax news</Link> for changes, or ask a qualified tax adviser about your case.
        </p>
      </>
    ),
  },
];

export default function TaxDeductionsAndCreditsPage() {
  const page = pages.guideDeductions;
  const updated = pageDates.guideDeductions;
  return (
    <main id="main" className="ft-page fr-guide">
      <JsonLd data={infoPageJsonLd("guideDeductions", "Home", deductionFaqs, "guides")} />
      <JsonLd data={articleJsonLd("guideDeductions", [ORDINANCE_PDF, financeAct2026Url, RATE_CARD, RECORDS])} />
      <PageHero
        art="guideDeductions"
        eyebrow="Tax guide"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: pages.guides.navLabel, href: pages.guides.path },
          { label: page.navLabel },
        ]}
        meta={[
          {
            id: "updated",
            icon: "calendar",
            label: (
              <>
                Updated <time dateTime={updated}>{longDate(updated)}</time>
              </>
            ),
          },
          { id: "read", icon: "clock", label: `${READ_MINUTES} min read` },
          { id: "checked", icon: "shield", label: "Checked against the law as amended to 30 June 2026" },
          {
            id: "author",
            icon: "user",
            label: (
              <>
                By <Link href={pages.about.path}>FindTaxCalculator</Link>
              </>
            ),
          },
        ]}
        actions={
          <>
            <Link className="ph-button" href={pages.home.path}>
              <Icon name="calculator" size={17} />
              Calculate your tax
            </Link>
            <PrintButton className="ph-button ph-button-ghost" />
            <ShareButton className="ph-button ph-button-ghost" title={page.h1} url={absoluteUrl(page.path)} />
          </>
        }
        features={[{ icon: "info", label: "General information, not tax advice" }]}
      />

      <div className="fr-doc">
        <LegalDocument
          label="Tax deductions and credits"
          sections={sections}
          numbered={false}
          icons
          tocExtra={[{ href: "#faqs", title: "FAQs", icon: "help" }]}
          aside={
            <div className="fr-official">
              <p>Official links</p>
              <ul>
                {SIDE_LINKS.map((link) => (
                  <li key={link.href}>
                    <ExternalLink href={link.href}>
                      <Icon name="external" size={15} />
                      {link.name}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          }
        />
      </div>

      <section className="ft-band fr-faq-band" data-tone="tint" id="faqs" aria-labelledby="faqs-title">
        <div className="ft-wrap fr-faq">
          <div className="fr-faq-head">
            <h2 id="faqs-title">Tax deductions and credits: FAQs</h2>
            <p>Short answers about saving tax on salary in Pakistan.</p>
            <ul>
              <li>
                <Link href={pages.faqs.path}>More income tax FAQs</Link>
              </li>
              <li>
                <Link href={pages.contact.path}>Ask us a question</Link>
              </li>
            </ul>
          </div>
          <div className="ft-faq-group">
            <ol className="ft-faq-list ft-faq-numbered">
              {deductionFaqs.map((faq) => (
                <li key={faq.q}>
                  <details>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <RelatedNews path={pages.guideDeductions.path} />
      <RelatedPages keys={["guideSlabs", "guideFiling", "home", "faqs"]} sources />
      <CtaBand title="Start with your tax estimate" text="See the tax on your salary first, then check which reliefs you can claim.">
        <Link className="ft-cta-button" href="/">
          Open the calculator
        </Link>
      </CtaBand>
    </main>
  );
}
