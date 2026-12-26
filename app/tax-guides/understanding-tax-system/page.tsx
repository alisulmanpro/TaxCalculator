import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import JsonLd from "@/app/components/seo/JsonLd";
import GuideDisclaimer from "@/app/components/info/GuideDisclaimer";
import { ShareButton } from "@/app/components/info/GuideActions";
import { Icon, type IconName } from "@/app/components/info/icons";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import { systemFaqs } from "@/lib/faqs";
import { filingLinks, financeAct2026Url } from "@/lib/official-sources";
import { articleJsonLd, infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, longDate, pageDates, pages } from "@/lib/site";
import { calculateTax, currency, TAX_RULES, type FiscalYear } from "@/lib/tax";
// The guide design (.fr- classes) is shared with the filing guide; the diagrams are this page's own.
import "../filing-your-tax-return/filing-guide.css";
import "./system-guide.css";

/*
 * "How the tax system works" guide: the big picture. It does not repeat the slab tables (/income-tax-slabs),
 * how slabs work (/tax-guides/income-tax-slabs) or the IRIS steps (the filing guide): it links to them.
 *
 * Checked against the Income Tax Ordinance, 2001 amended up to 30 June 2026 (sections 11, 41, 74, 82, 114,
 * 118, 149 and 174). Re-check after each Finance Act. Rates and the example come from lib/tax.ts.
 * When the wording changes, update `pageDates.guideSystem` in lib/site.ts (shown in the hero).
 */

export const metadata: Metadata = pageMetadata("guideSystem");

const ORDINANCE_PDF = "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf";
const RATE_CARD = "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf";
const RECORDS = "https://fbr.gov.pk/categ/file-income-tax-return/51147/80860/71163";

/** FY 2026–27 (tax year 2027). lib/tax.ts names a year by the calendar year it starts in. */
const YEAR: FiscalYear = "2026";
const { limits, rates } = TAX_RULES[YEAR];
const percent = (rate: number) => `${Math.round(rate * 100)}%`;
const MONTHLY = 150_000;
const ANNUAL = MONTHLY * 12;
const ANNUAL_TAX = calculateTax({ income: ANNUAL, year: YEAR }).tax;

const SIDE_LINKS = [
  { href: filingLinks.fbr, name: "Federal Board of Revenue" },
  { href: filingLinks.iris, name: "FBR IRIS portal" },
  { href: ORDINANCE_PDF, name: "Income Tax Ordinance" },
  { href: financeAct2026Url, name: "Finance Act, 2026" },
  { href: filingLinks.dueDates, name: "FBR due dates" },
];

/** The path of a salary through the system. */
const FLOW: { href: string; label: string; icon: IconName }[] = [
  { href: "#income-heads", label: "You earn income", icon: "wallet" },
  { href: "#at-source", label: "Tax is taken at source", icon: "receipt" },
  { href: "#tax-year", label: "Tax year ends 30 June", icon: "calendar" },
  { href: "#who-files", label: "You file a return", icon: "send" },
  { href: "#calculation", label: "Pay or claim the balance", icon: "scale" },
];

/** The five heads of income, section 11 of the Ordinance. */
const HEADS: { name: string; section: string; text: string; color: string }[] = [
  { name: "Salary", section: "Section 12", text: "Pay, allowances, bonus, pension and most benefits from a job.", color: "#0f5c45" },
  { name: "Income from property", section: "Section 15", text: "Rent from land or a building.", color: "#2f8f6b" },
  { name: "Income from business", section: "Section 18", text: "Profit from a trade, shop, profession or freelance work.", color: "#6fbf9b" },
  { name: "Capital gains", section: "Section 37", text: "Gain from selling assets such as shares or property.", color: "#f28c28" },
  { name: "Other sources", section: "Section 39", text: "Income that fits no other head, such as profit on debt or prizes.", color: "#9a4f00" },
];

const AT_SOURCE: { title: string; text: string; icon: IconName }[] = [
  { title: "Your salary", text: "Your employer deducts tax each month (section 149).", icon: "briefcase" },
  { title: "Bank profit", text: "The bank deducts tax from profit it pays you. It is often final.", icon: "database" },
  { title: "Phone and internet", text: "Tax is added to bills and top-ups. It can generally be adjusted.", icon: "globe" },
  { title: "Vehicles and property", text: "Tax is collected on registration, token tax and property deals.", icon: "home" },
];

const WHO_FILES = [
  "Your taxable income is above the tax-free limit.",
  "You were charged to tax in either of the two previous tax years.",
  "You are claiming a loss carried forward.",
  "You own a vehicle with an engine above 1,000cc, or certain property.",
  "You already have a National Tax Number (NTN).",
];

/** Where each stream starts across the drawing (560 wide) and where it lands in the pool. */
const STREAMS = [56, 168, 280, 392, 504];

const TAX_TYPES = [
  ["Income tax", "Salary, business and other income", "FBR", "Direct"],
  ["Agricultural income tax", "Farm income", "Provinces", "Direct"],
  ["Sales tax on goods", "Goods you buy", "FBR", "Indirect"],
  ["Sales tax on services", "Services such as restaurants", "Provinces", "Indirect"],
  ["Customs duty", "Imported goods", "FBR", "Indirect"],
  ["Federal excise duty", "Selected goods and services", "FBR", "Indirect"],
  ["Urban property tax", "Buildings and land in cities", "Provinces", "Direct"],
  ["Motor vehicle tax", "Owning a vehicle", "Provinces", "Direct"],
];

const TERMS = [
  ["FBR", "Federal Board of Revenue, the federal tax authority."],
  ["IRIS", "The FBR’s online portal for registration and returns."],
  ["NTN", "National Tax Number, your tax registration number."],
  ["ATL", "Active Taxpayers List. People on it are often called filers."],
  ["Withholding tax", "Tax taken at source, before the money reaches you or while you pay."],
  ["Adjustable tax", "Tax already paid that you can subtract from your final bill."],
  ["Final tax", "Tax that settles the matter for that income."],
  ["Wealth statement", "A list of your assets and debts, filed with your details of spending."],
];

function FactTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="ft-table-wrap fr-table sg-table">
      <table>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <th scope="row">{row[0]}</th>
              {row.slice(1).map((cell, column) => (
                <td key={column} data-label={head[column + 1]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Streams() {
  return (
    <figure className="sg-streams">
      <svg viewBox="0 0 560 230" role="img" aria-label="Five heads of income flow into one total income">
        {HEADS.map((head, index) => (
          <g key={head.name}>
            <path
              d={`M${STREAMS[index]} 46C${STREAMS[index]} 110 ${235 + index * 22} 95 ${235 + index * 22} 162`}
              fill="none"
              stroke={head.color}
              strokeWidth="14"
              strokeLinecap="round"
              opacity="0.85"
            />
            <circle cx={STREAMS[index]} cy="34" r="30" fill={head.color} />
            <text x={STREAMS[index]} y="43" textAnchor="middle" fontSize="26" fontWeight="800" fill={index === 2 ? "#06281c" : "#fff"}>
              {index + 1}
            </text>
          </g>
        ))}
        <rect x="150" y="164" width="260" height="58" rx="16" fill="#0a3f30" />
        <text x="280" y="201" textAnchor="middle" fontSize="24" fontWeight="800" fill="#fff">
          Total income
        </text>
      </svg>
      <figcaption>The numbers match the five cards below.</figcaption>
    </figure>
  );
}

const sections: DocSection[] = [
  {
    id: "key-points",
    icon: "zap",
    title: "Key points in one minute",
    navTitle: "Key points",
    body: (
      <ul className="fr-grid fr-ready">
        {[
          "The FBR collects federal income tax. Provinces collect some other taxes.",
          "The tax year runs from 1 July to 30 June.",
          "All income is sorted into five heads.",
          "Much tax is taken at source, before you file.",
          "Your yearly return brings everything together.",
        ].map((text) => (
          <li key={text}>
            <Icon name="check" size={18} />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "who-collects",
    icon: "globe",
    title: "Who collects tax in Pakistan?",
    navTitle: "Who collects",
    body: (
      <>
        <p>
          Pakistan has two levels of tax. The federal government collects through the Federal Board of Revenue (FBR). Each
          province has its own tax bodies.
        </p>
        <div className="sg-tree">
          <p className="sg-root">Tax in Pakistan</p>
          <svg className="sg-fork" viewBox="0 0 400 34" preserveAspectRatio="none" aria-hidden="true">
            <path d="M200 0v16M100 34V16h200v18" fill="none" stroke="#6fbf9b" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="sg-branches">
            <div className="sg-branch" data-level="federal">
              <h3>Federal: the FBR</h3>
              <p>Under federal law, for the whole country.</p>
              <ul>
                <li>Income tax (not on farm income)</li>
                <li>Sales tax on goods</li>
                <li>Customs duty</li>
                <li>Federal excise duty</li>
              </ul>
            </div>
            <div className="sg-branch" data-level="province">
              <h3>Provinces</h3>
              <p>Under each province’s own law.</p>
              <ul>
                <li>Agricultural income tax</li>
                <li>Sales tax on services</li>
                <li>Urban property tax</li>
                <li>Motor vehicle taxes</li>
              </ul>
            </div>
          </div>
        </div>
        <p>
          The main law for income tax is the Income Tax Ordinance, 2001. The yearly Finance Act changes its rates and rules.
          Farm income is exempt from federal income tax under section 41, because the provinces tax it.
        </p>
      </>
    ),
  },
  {
    id: "tax-types",
    icon: "table",
    title: "Types of taxes in Pakistan: direct and indirect",
    navTitle: "Types of tax",
    body: (
      <>
        <p>
          A <strong>direct tax</strong> is charged on you or what you own, such as income tax on your salary. An{" "}
          <strong>indirect tax</strong> is built into a price, such as sales tax on goods you buy.
        </p>
        <FactTable caption="Main taxes in Pakistan" head={["Tax", "Charged on", "Collected by", "Type"]} rows={TAX_TYPES} />
        <p>In Islamabad Capital Territory, the FBR collects the sales tax on services.</p>
      </>
    ),
  },
  {
    id: "tax-year",
    icon: "calendar",
    title: "What is the tax year in Pakistan?",
    navTitle: "Tax year",
    body: (
      <>
        <p>
          The tax year normally runs for twelve months from 1 July to 30 June. It is named after the year in which it ends, so
          1 July 2026 to 30 June 2027 is <strong>tax year 2027</strong>.
        </p>
        <ol className="sg-line">
          <li>
            <span className="sg-dot">
              <Icon name="calendar" size={22} />
            </span>
            <strong>1 July 2026</strong>
            <small>Tax year 2027 starts</small>
          </li>
          <li>
            <span className="sg-dot">
              <Icon name="scale" size={22} />
            </span>
            <strong>30 June 2027</strong>
            <small>Income period ends; wealth statement date</small>
          </li>
          <li>
            <span className="sg-dot">
              <Icon name="send" size={22} />
            </span>
            <strong>30 September 2027</strong>
            <small>Usual last date to file, unless extended</small>
          </li>
        </ol>
      </>
    ),
  },
  {
    id: "residency",
    icon: "pin",
    title: "Are you a tax resident of Pakistan?",
    navTitle: "Residency",
    body: (
      <>
        <p>Your residency decides which income Pakistan can tax.</p>
        <div className="fr-decision">
          <p className="fr-question">Were you in Pakistan for 183 days or more in the tax year?</p>
          <ul>
            <li>
              <p>
                <span className="fr-answer-tag">Yes</span> You are a <strong>resident</strong>. Pakistan-source and foreign-source
                income can both count.
              </p>
            </li>
            <li>
              <p>
                <span className="fr-answer-tag">No</span> You are usually a <strong>non-resident</strong>. Only Pakistan-source
                income counts.
              </p>
            </li>
          </ul>
        </div>
        <p>
          Section 82 has a few other cases, for example government employees posted abroad. Foreign income can also have its own
          exemptions, so check your case if you work or earn outside Pakistan.
        </p>
      </>
    ),
  },
  {
    id: "income-heads",
    icon: "wallet",
    title: "The five types of taxable income",
    navTitle: "Five income types",
    body: (
      <>
        <p>The law calls them “heads of income”. Every rupee of income goes under one of the five.</p>
        <Streams />
        <ul className="fr-grid fr-cards sg-heads">
          {HEADS.map((head, index) => (
            <li key={head.name}>
              <h3>
                <span className="sg-num">{index + 1}</span>
                {head.name}
              </h3>
              <p>{head.text}</p>
              <p>{head.section}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "calculation",
    icon: "calculator",
    title: "How is income tax calculated?",
    navTitle: "Calculation",
    body: (
      <>
        <p>
          Salaried people pay by slabs. Each rate applies only to the part of income inside that slab, not to the whole salary.
        </p>
        <figure className="sg-ladder">
          <div className="sg-bars" role="img" aria-label={`Salaried rates, slab by slab: ${rates.map(percent).join(", ")}`}>
            {rates.map((rate) => (
              <span key={rate} style={{ "--rate": rate } as CSSProperties}>
                {percent(rate)}
              </span>
            ))}
          </div>
          <figcaption>
            Salaried rates, FY 2026–27. The first {currency(limits[0])} a year has no tax.
          </figcaption>
        </figure>
        <div className="fr-key">
          <span className="ft-icon">
            <Icon name="calculator" size={20} />
          </span>
          <p>
            <strong>Example:</strong> {currency(MONTHLY)} a month is {currency(ANNUAL)} a year. The estimated tax for FY 2026–27
            is <strong>{currency(ANNUAL_TAX)}</strong> a year, about {currency(ANNUAL_TAX / 12)} a month.
          </p>
        </div>
        <p>
          See the full <Link href={pages.slabs.path}>income tax slabs</Link>, learn{" "}
          <Link href={pages.guideSlabs.path}>how slabs work</Link>, or try your own figure in the{" "}
          <Link href={pages.home.path}>salary tax calculator</Link>.
        </p>
      </>
    ),
  },
  {
    id: "your-situation",
    icon: "user",
    title: "Tax for salaried people, freelancers, business owners and overseas Pakistanis",
    navTitle: "Your situation",
    body: (
      <>
        <p>The same law applies to everyone, but tax reaches you in a different way.</p>
        <FactTable
          caption="How tax usually works for different people"
          head={["You are", "Your income is usually", "How tax is usually collected", "Read next"]}
          rows={[
            [
              "Salaried",
              "Salary",
              "Your employer deducts it every month",
              <Link key="l" href={pages.slabs.path}>
                Salary tax slabs
              </Link>,
            ],
            [
              "Freelancer",
              "Business income",
              "A bank may deduct tax on payments from abroad; you report the income in your return",
              <Link key="l" href={`${pages.guideFiling.path}#your-case`}>
                Filing for freelancers
              </Link>,
            ],
            [
              "Shop or business owner",
              "Business income",
              "Tax at source and advance tax, then the balance with your return",
              <Link key="l" href={`${pages.guideFiling.path}#your-case`}>
                Filing for business owners
              </Link>,
            ],
            [
              "Landlord",
              "Income from property",
              "Some tenants deduct it; you report the rent in your return",
              <Link key="l" href={`${pages.guideDeductions.path}#adjustable-tax`}>
                Tax you can adjust
              </Link>,
            ],
            [
              "Overseas Pakistani",
              "Pakistan-source income",
              "Often deducted at source; residency decides what else counts",
              <a key="l" href="#residency">
                Residency test
              </a>,
            ],
          ]}
        />
      </>
    ),
  },
  {
    id: "at-source",
    icon: "receipt",
    title: "What is tax deducted at source?",
    navTitle: "Tax at source",
    body: (
      <>
        <p>
          Much tax is collected while you earn or pay. This is also called <strong>withholding tax</strong>.
        </p>
        <ul className="fr-grid fr-cards">
          {AT_SOURCE.map((item) => (
            <li key={item.title}>
              <span className="ft-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <p>
          Some of it is <strong>adjustable</strong>: you subtract it from your final tax in the return. Some is{" "}
          <strong>final</strong>. See <Link href={`${pages.guideDeductions.path}#adjustable-tax`}>which tax you can adjust</Link>{" "}
          and the <ExternalLink href={RATE_CARD}>FBR withholding rate card</ExternalLink>.
        </p>
      </>
    ),
  },
  {
    id: "who-files",
    icon: "send",
    title: "Who needs to file a tax return?",
    navTitle: "Who files",
    body: (
      <>
        <p>
          Section 114 lists who must file. Tax deducted from your salary does not file the return for you. Common reasons are:
        </p>
        <ul className="fr-grid fr-who">
          {WHO_FILES.map((text) => (
            <li key={text}>
              <Icon name="check" size={18} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <p>
          This is a short list. Our <Link href={pages.guideFiling.path}>guide to filing your return</Link> has the full list,
          the documents you need and each step on IRIS.
        </p>
        <h3>CNIC, NTN and filer status</h3>
        <ul>
          <li>For individuals, the CNIC number is used as the NTN. You still register on IRIS before filing.</li>
          <li>
            People on the Active Taxpayers List (ATL), often called “filers”, pay lower withholding tax on many transactions.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "dates",
    icon: "clock",
    title: "Dates and records to remember",
    navTitle: "Dates and records",
    body: (
      <>
        <ul>
          <li>
            <strong>30 September</strong> is the usual last date for individuals. The FBR can extend it, so check{" "}
            <ExternalLink href={filingLinks.dueDates}>FBR due dates</ExternalLink> and our <Link href={pages.news.path}>tax news</Link>.
          </li>
          <li>
            <strong>Six years</strong> is how long to <ExternalLink href={RECORDS}>keep your records</ExternalLink>.
          </li>
          <li>Filing late can bring a penalty and affect your filer status.</li>
        </ul>
        <Callout title="What to read next" tone="warm">
          <p>
            Go to <Link href={pages.guideSlabs.path}>income tax slabs</Link>, then{" "}
            <Link href={pages.guideDeductions.path}>deductions and credits</Link>, then{" "}
            <Link href={pages.guideFiling.path}>filing your return</Link>.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "tasks",
    icon: "send",
    title: "Register, file and check your filer status: where to go",
    navTitle: "Common tasks",
    body: (
      <>
        <FactTable
          caption="Common tax tasks and where to do them"
          head={["What you want to do", "Where to do it"]}
          rows={[
            [
              "Calculate your salary tax",
              <Link key="l" href={pages.home.path}>
                Salary tax calculator
              </Link>,
            ],
            [
              "Compare tax across years",
              <Link key="l" href={pages.multiYear.path}>
                Multi-year tax calculator
              </Link>,
            ],
            [
              "Register on FBR IRIS and get your NTN",
              <Link key="l" href={`${pages.guideFiling.path}#register`}>
                IRIS registration steps
              </Link>,
            ],
            [
              "File your income tax return",
              <Link key="l" href={`${pages.guideFiling.path}#complete`}>
                Return filing step by step
              </Link>,
            ],
            [
              "Check your filer status",
              <span key="s">
                SMS <strong>ATL</strong>, a space and your 13-digit CNIC to <strong>9966</strong>, or use the{" "}
                <ExternalLink href={filingLinks.atl}>FBR Active Taxpayers List</ExternalLink>
              </span>,
            ],
            [
              "Log in to IRIS",
              <ExternalLink key="l" href={filingLinks.iris}>
                Official FBR IRIS portal
              </ExternalLink>,
            ],
            [
              "Contact the FBR",
              <span key="s">
                Helpline <a href="tel:+9251111772772">051 111 772 772</a> or{" "}
                <a href="mailto:helpline@fbr.gov.pk">helpline@fbr.gov.pk</a>
              </span>,
            ],
          ]}
        />
      </>
    ),
  },
  {
    id: "get-help",
    icon: "help",
    title: "Calculator, IRIS or a tax consultant: which do you need?",
    navTitle: "Which help",
    body: (
      <>
        <FactTable
          caption="Three ways to deal with your tax"
          head={["Option", "Good for", "What it does not do"]}
          rows={[
            ["A free online tax calculator", "A quick estimate of salary tax and take-home pay", "It does not file a return or give advice"],
            ["Filing yourself on IRIS", "A simple case, such as one salary and few assets", "Nobody checks your entries before you submit"],
            ["A tax consultant", "Business income, foreign income, property sales or an FBR notice", "It is a paid service; check their experience first"],
          ]}
        />
        <p>FindTaxCalculator gives free estimates and guides. We do not file returns or sell tax services.</p>
      </>
    ),
  },
  {
    id: "terms",
    icon: "book",
    title: "Tax words in simple English",
    navTitle: "Tax words",
    body: (
      <dl className="sg-terms">
        {TERMS.map(([term, meaning]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{meaning}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: "sources",
    icon: "fileCheck",
    title: "Official sources",
    body: (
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
          <ExternalLink href={filingLinks.dueDates}>FBR: income tax due dates</ExternalLink>
        </li>
        <li>
          <ExternalLink href={RECORDS}>FBR: record keeping for income tax returns</ExternalLink>
        </li>
      </ul>
    ),
  },
];

export default function UnderstandingTaxSystemPage() {
  const page = pages.guideSystem;
  const updated = pageDates.guideSystem;
  return (
    <main id="main" className="ft-page fr-guide">
      <JsonLd data={infoPageJsonLd("guideSystem", "Home", systemFaqs, "guides")} />
      <JsonLd data={articleJsonLd("guideSystem", [ORDINANCE_PDF, financeAct2026Url, RATE_CARD, filingLinks.dueDates, RECORDS])} />
      <PageHero
        art="guideSystem"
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
            <ShareButton className="ph-button ph-button-ghost" title={page.h1} url={absoluteUrl(page.path)} />
          </>
        }
      />

      <section className="ft-band fr-overview" aria-labelledby="how-it-works">
        <div className="ft-wrap fr-overview-grid">
          <div className="fr-card fr-answer">
            <h2 id="how-it-works">How does the tax system in Pakistan work?</h2>
            <p className="fr-answer-lead">
              The FBR collects federal income tax, and provinces collect taxes such as agricultural income tax and sales tax on
              services. Much income tax is taken at source, then settled in a yearly return.
            </p>
            <p>The pictures below show each part, one at a time.</p>
          </div>

          <div className="fr-card fr-glance">
            <h2>FY 2026–27 at a glance</h2>
            <dl>
              <div>
                <dt>Tax year</dt>
                <dd>2027 (1 July 2026 to 30 June 2027)</dd>
              </div>
              <div>
                <dt>Income tax collector</dt>
                <dd>
                  <ExternalLink href={filingLinks.fbr}>FBR</ExternalLink>
                </dd>
              </div>
              <div>
                <dt>Salary with no tax</dt>
                <dd>Up to {currency(limits[0])} a year</dd>
              </div>
              <div>
                <dt>Return due</dt>
                <dd>30 September 2027, unless extended</dd>
              </div>
            </dl>
          </div>

          <nav className="fr-card fr-journey" aria-labelledby="journey-title">
            <h2 id="journey-title">The path of your tax in 5 steps</h2>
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
          label="The tax system"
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

      <GuideDisclaimer />

      <section className="ft-band fr-faq-band" data-tone="tint" id="faqs" aria-labelledby="faqs-title">
        <div className="ft-wrap fr-faq">
          <div className="fr-faq-head">
            <h2 id="faqs-title">Pakistan tax system: FAQs</h2>
            <p>Short answers to common questions about how tax works.</p>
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
              {systemFaqs.map((faq) => (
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

      <RelatedPages keys={["guideSlabs", "guideDeductions", "guideFiling", "home"]} sources />
      <CtaBand title="See the tax on your salary" text="Enter your monthly salary and get the estimate in seconds.">
        <Link className="ft-cta-button" href="/">
          Open the calculator
        </Link>
      </CtaBand>
    </main>
  );
}
