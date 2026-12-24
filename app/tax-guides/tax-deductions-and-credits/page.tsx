import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { PrintButton, ShareButton } from "@/app/components/info/GuideActions";
import { Icon, type IconName } from "@/app/components/info/icons";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import RelatedNews from "@/app/components/news/RelatedNews";
import { deductionFaqs } from "@/lib/faqs";
import { filingLinks, financeAct2026Url } from "@/lib/official-sources";
import { articleJsonLd, infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, longDate, pageDates, pages } from "@/lib/site";
import { calculateTax, currency, TAX_RULES, type FiscalYear } from "@/lib/tax";
// The guide design (.fr- classes) is shared with the filing guide.
import "../filing-your-tax-return/filing-guide.css";

/*
 * Guide to deductions, tax credits and exemptions for salaried people.
 *
 * Every limit below was checked against the Income Tax Ordinance, 2001 amended up to 30 June 2026
 * (sections 60, 60D, 61, 63, 63A, 149 and the Second Schedule). Re-check them after each Finance Act.
 * The examples are computed by the calculator's own engine.
 * When the wording changes, update `pageDates.guideDeductions` in lib/site.ts (shown in the hero).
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

/** The reliefs as cards: what each one is and its main limit. */
const RELIEFS: { name: string; section: string; type: string; limit: string; icon: IconName }[] = [
  { name: "Zakat", section: "Section 60", type: "Deduction", limit: "Zakat paid under the Zakat and Ushr Ordinance, 1980", icon: "wallet" },
  { name: "Tuition fees", section: "Section 60D", type: "Deduction", limit: "Only with taxable income below Rs. 1.5 million", icon: "book" },
  { name: "Donations", section: "Section 61", type: "Tax credit", limit: "Up to 30% of taxable income", icon: "gift" },
  { name: "Pension fund", section: "Section 63", type: "Tax credit", limit: "Up to 20% of taxable income", icon: "database" },
  { name: "Home loan interest", section: "Section 63A", type: "Tax credit", limit: "Up to 30% of taxable income", icon: "home" },
  { name: "Medical allowance", section: "Second Schedule", type: "Exemption", limit: "Up to 10% of basic salary", icon: "shield" },
];

/** The path from reading to claiming. */
const FLOW: { href: string; label: string; icon: IconName }[] = [
  { href: "#quick-answer", label: "Find your reliefs", icon: "eye" },
  { href: "#records", label: "Collect proof", icon: "document" },
  { href: "#claiming", label: "Tell your employer", icon: "briefcase" },
  { href: "#adjustable-tax", label: "Add tax already paid", icon: "receipt" },
  { href: "#claiming", label: "Claim in IRIS", icon: "send" },
];

type Term = { label: string; icon: IconName; sign?: { symbol: string; word: string } };

const INCOME_FORMULA: Term[] = [
  { label: "Salary", icon: "wallet" },
  { label: "Exempt amounts", icon: "shield", sign: { symbol: "−", word: "minus" } },
  { label: "Deductions", icon: "receipt", sign: { symbol: "−", word: "minus" } },
  { label: "Taxable income", icon: "scale", sign: { symbol: "=", word: "equals" } },
];

const TAX_FORMULA: Term[] = [
  { label: "Tax from the slabs", icon: "calculator" },
  { label: "Tax credits", icon: "gift", sign: { symbol: "−", word: "minus" } },
  { label: "Tax already paid", icon: "receipt", sign: { symbol: "−", word: "minus" } },
  { label: "Tax still to pay", icon: "target", sign: { symbol: "=", word: "equals" } },
];

function Formula({ terms }: { terms: Term[] }) {
  return (
    <ol className="fr-formula">
      {terms.map((term) => (
        <li key={term.label}>
          {term.sign ? (
            <>
              <span className="fr-op" aria-hidden="true">
                {term.sign.symbol}
              </span>
              <span className="sr-only">{term.sign.word}</span>
            </>
          ) : null}
          <span className="fr-term">
            <Icon name={term.icon} size={20} />
            {term.label}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Labelled bars. `share` is the filled part of the track, from 0 to 100. */
function Bars({ caption, bars }: { caption: string; bars: { label: string; value: string; share: number }[] }) {
  return (
    <figure className="fr-example">
      <figcaption>{caption}</figcaption>
      <ul>
        {bars.map((bar) => (
          <li key={bar.label}>
            <p>
              <span>{bar.label}</span>
              <strong>{bar.value}</strong>
            </p>
            <span className="fr-track" aria-hidden="true">
              <span style={{ width: `${bar.share}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** The three tuition fee amounts for the example; the lowest one is the deduction. */
const FEE_TESTS = [
  { label: "5% of the tuition fee paid", value: FEES * 0.05 },
  { label: "25% of your taxable income", value: FEE_INCOME * 0.25 },
  { label: "Rs. 60,000 × number of children", value: 60_000 * CHILDREN },
];

const SAVINGS = [
  { label: `${currency(PAID)} Zakat (deduction)`, saved: zakatSaving },
  { label: `${currency(PAID)} approved donation (credit)`, saved: credit(PAID) },
  { label: `${currency(PENSION)} into a pension fund (credit)`, saved: credit(PENSION) },
];
const BIGGEST_SAVING = Math.max(...SAVINGS.map((item) => item.saved));

const PAID_TAXES: { title: string; section: string; proof: string; icon: IconName }[] = [
  { title: "Mobile and internet", section: "Section 236", proof: "Tax certificate from your telecom or internet company", icon: "globe" },
  { title: "Vehicle token tax", section: "Section 234", proof: "Paid token tax challan", icon: "receipt" },
  { title: "Vehicle registration", section: "Section 231B", proof: "Registration payment receipt", icon: "document" },
  { title: "Buying or selling property", section: "Sections 236K and 236C", proof: "Paid challan (CPR) in your name", icon: "home" },
];

const ENDED = [
  "Credit for new shares and life insurance premium (section 62): removed in 2022.",
  "Credit for health insurance premium (section 62A): removed in 2022.",
  "Old home loan interest deduction (section 60C): removed in 2022. The newer credit under section 63A has its own conditions.",
  "The 25% tax reduction for full-time teachers and researchers: it ended after tax year 2025.",
];

const MISTAKES = [
  "Claiming a donation as a deduction.",
  "Paying a cash donation without a crossed cheque.",
  "Claiming tuition fees with income of Rs. 1.5 million or more.",
  "Claiming a relief that has ended.",
];

/** A numbered step of the claim. */
function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li>
      <span className="fr-num" aria-hidden="true">
        {n}
      </span>
      <div className="fr-step-body">
        <h3>
          Step {n}: {title}
        </h3>
        {children}
      </div>
    </li>
  );
}

const sections: DocSection[] = [
  {
    id: "quick-answer",
    icon: "zap",
    title: "Which tax reliefs can a salaried person claim?",
    navTitle: "All reliefs",
    body: (
      <>
        <ul className="fr-grid fr-cards">
          {RELIEFS.map((item) => (
            <li key={item.name}>
              <span className="ft-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.name}</h3>
              <p>
                <span className="fr-tag">{item.type}</span> {item.section}
              </p>
              <p>
                <strong>{item.limit}</strong>
              </p>
            </li>
          ))}
        </ul>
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
        <h3>First, find your taxable income</h3>
        <Formula terms={INCOME_FORMULA} />
        <h3>Then, find the tax still to pay</h3>
        <Formula terms={TAX_FORMULA} />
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
        <Bars
          caption={`Example: taxable income ${currency(FEE_INCOME)}, fees ${currency(FEES)}, ${CHILDREN} children`}
          bars={FEE_TESTS.map((test) => ({
            label: test.label,
            value: currency(test.value),
            share: (test.value / (FEE_INCOME * 0.25)) * 100,
          }))}
        />
        <div className="fr-key">
          <span className="ft-icon">
            <Icon name="check" size={20} />
          </span>
          <p>
            <strong>The lowest amount wins: {currency(feeAllowance)}.</strong> That saves {currency(feeSaving)} of tax in FY
            2026–27. Either parent who pays the fee can claim it. Keep fee receipts and the school’s name or NTN.
          </p>
        </div>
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
        <div className="fr-key">
          <span className="ft-icon">
            <Icon name="calculator" size={20} />
          </span>
          <p>
            <strong>Tax credit = (tax before credits ÷ taxable income) × eligible amount</strong>
          </p>
        </div>
        <Bars
          caption="Highest eligible amount, as a share of taxable income"
          bars={[
            { label: "Donations", value: "30%", share: 30 },
            { label: "Donations to an associate", value: "15%", share: 15 },
            { label: "Pension fund", value: "20%", share: 20 },
            { label: "Home loan interest", value: "30%", share: 30 },
          ]}
        />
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
        <Bars
          caption="Example: basic salary of Rs. 100,000 a month"
          bars={[
            { label: "Basic salary", value: "Rs. 100,000", share: 100 },
            { label: "Medical allowance that can be tax free", value: "Up to Rs. 10,000", share: 10 },
          ]}
        />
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
        <ul className="fr-grid fr-cards">
          {PAID_TAXES.map((item) => (
            <li key={item.title}>
              <span className="ft-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.section}</p>
              <p>
                <strong>Keep:</strong> {item.proof}
              </p>
            </li>
          ))}
        </ul>
        <Callout title="Not all tax can be adjusted" tone="warm">
          <p>
            Tax on bank profit, for example, is often final. Current collection rates are on the{" "}
            <ExternalLink href={RATE_CARD}>FBR withholding tax rate card</ExternalLink>.
          </p>
        </Callout>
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
        <Bars
          caption="Tax saved by three kinds of payment"
          bars={SAVINGS.map((item) => ({
            label: item.label,
            value: `saves ${currency(item.saved)}`,
            share: (item.saved / BIGGEST_SAVING) * 100,
          }))}
        />
        <p>
          The same {currency(PAID)} saves more as a Zakat deduction than as a donation credit. You still spend more than you
          save, so never pay only to cut tax.
        </p>
        <h3>What our calculators include</h3>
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
    id: "ended",
    icon: "alert",
    title: "Tax reliefs that no longer apply",
    navTitle: "Ended reliefs",
    body: (
      <>
        <p>Some old guides still list these. Do not count on them for tax year 2026 or 2027:</p>
        <ul className="fr-grid fr-mistakes">
          {ENDED.map((text) => (
            <li key={text}>
              <Icon name="cross" size={18} />
              <span>{text}</span>
            </li>
          ))}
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
        <ol className="fr-timeline">
          <Step n={1} title="Give your proof to payroll">
            <p>
              Under section 149, your employer can adjust tax collected from you elsewhere, and credits for donations (section
              61) and pension contributions (section 63), when working out monthly salary tax. Give your documents early.
            </p>
          </Step>
          <Step n={2} title="Open your return">
            <p>
              Log in to <ExternalLink href={filingLinks.iris}>FBR IRIS</ExternalLink>, open the return for your tax year, and
              enter your salary and the tax your employer deducted.
            </p>
          </Step>
          <Step n={3} title="Add deductions and credits">
            <p>
              Add Zakat and tuition fees under deductible allowances. Add donations, pension and home loan amounts under tax
              credits.
            </p>
          </Step>
          <Step n={4} title="Add tax already paid">
            <p>Add tax paid on bills and vehicles under adjustable (withholding) tax.</p>
          </Step>
          <Step n={5} title="Check and submit">
            <p>Calculate, check the result against your documents, and submit.</p>
          </Step>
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
        <h3>Avoid these mistakes</h3>
        <ul className="fr-grid fr-mistakes">
          {MISTAKES.map((text) => (
            <li key={text}>
              <Icon name="cross" size={18} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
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
          See <Link href={pages.news.path}>tax news</Link> for changes to the law.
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
        warning={
          <>
            <strong>Disclaimer:</strong> This guide is general information, not tax or legal advice. Limits can change with each
            Finance Act. FindTaxCalculator is not part of the FBR. Check the official law or ask a qualified tax adviser before
            you claim.
          </>
        }
      />

      <section className="ft-band fr-overview" aria-labelledby="save-tax">
        <div className="ft-wrap fr-overview-grid">
          <div className="fr-card fr-answer">
            <h2 id="save-tax">How can a salaried person save tax in Pakistan?</h2>
            <p className="fr-answer-lead">
              Claim the reliefs the law gives you: Zakat, children’s tuition fees, approved donations, pension fund payments,
              interest on a small home loan and, for some people, medical allowance.
            </p>
            <p>Each one has its own limit and needs its own proof. This guide shows both, in simple words.</p>
          </div>

          <div className="fr-card fr-glance">
            <h2>FY 2026–27 at a glance</h2>
            <dl>
              <div>
                <dt>Income period</dt>
                <dd>1 July 2026 to 30 June 2027</dd>
              </div>
              <div>
                <dt>Salary with no tax</dt>
                <dd>Up to {currency(TAX_RULES[YEAR].limits[0])} a year</dd>
              </div>
              <div>
                <dt>Where to claim</dt>
                <dd>
                  Your employer and <ExternalLink href={filingLinks.iris}>FBR IRIS</ExternalLink>
                </dd>
              </div>
              <div>
                <dt>Keep records</dt>
                <dd>Six years</dd>
              </div>
            </dl>
          </div>

          <nav className="fr-card fr-journey" aria-labelledby="journey-title">
            <h2 id="journey-title">Claim your reliefs in 5 steps</h2>
            <ol className="fr-flow fr-flow-five">
              {FLOW.map((step, index) => (
                <li key={step.label}>
                  <a href={step.href}>
                    <span className="fr-flow-icon">
                      <Icon name={step.icon} size={20} />
                    </span>
                    <span className="fr-flow-text">
                      <small>Step {index + 1}</small>
                      <strong>{step.label}</strong>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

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

      <div className="ft-wrap">
        <p className="fr-disclaimer" role="note">
          <Icon name="alert" size={20} />
          <span>
            <strong>Disclaimer:</strong> This guide is general information, not tax or legal advice. Limits can change with each
            Finance Act. FindTaxCalculator is independent and is not part of the FBR. Check the official law or ask a qualified
            tax adviser before you claim.
          </span>
        </p>
      </div>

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
