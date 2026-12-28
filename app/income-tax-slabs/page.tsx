import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import { Icon } from "@/app/components/info/icons";
import { SLAB_EXAMPLE_BONUS, SLAB_EXAMPLE_MONTHLY, slabExample, yearComparison } from "@/lib/examples";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { pages, site } from "@/lib/site";
import { FISCAL_YEARS, TAX_RULES, currency, type FiscalYear } from "@/lib/tax";
import RelatedNews from "@/app/components/news/RelatedNews";
import "./slabs.css";

/*
 * The tables and every example are computed from lib/tax.ts, the same rules the calculators use.
 *
 * When a new tax year is added (tests/slabs.test.ts fails until this is done):
 *   1. check the new rates against the Finance Act and the FBR rate card, and update SOURCES and RATES_CHECKED below;
 *   2. move the example, the comparison and the FY / Tax Year wording to the new year;
 *   3. update the title, description and H1 (`pages.slabs`) and `pageDates.slabs` in lib/site.ts;
 *   4. try the example in the calculator.
 */

export const metadata: Metadata = pageMetadata("slabs");

/** "2026–27" and the FBR's name for the same year, "2027": the one naming used on this page. */
const fy = (year: FiscalYear) => `${year}–${String(Number(year) + 1).slice(-2)}`;
const taxYear = (year: FiscalYear) => String(Number(year) + 1);
const CURRENT: FiscalYear = "2026";
const PREVIOUS: FiscalYear = "2025";

/** The day the current rates were last compared with the FBR rate card listed in SOURCES. */
const RATES_CHECKED = "28 December 2026";
const SOURCES = [
  {
    href: "https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf",
    name: "Finance Act 2026 (PDF)",
    note: "The law for FY 2026–27, Tax Year 2027.",
  },
  {
    href: "https://download1.fbr.gov.pk/Docs/202681113864992WithholdingTaxRatesCard2027.pdf",
    name: "FBR tax rate card for Tax Year 2027 (PDF)",
    note: "Salary slabs under section 149, on a few pages.",
  },
  {
    href: "https://download1.fbr.gov.pk/Docs/2025629106147620FInanceAct2025.pdf",
    name: "Finance Act 2025 (PDF)",
    note: "The law for FY 2025–26, Tax Year 2026.",
  },
  {
    href: "https://www.fbr.gov.pk/Categ/Finance-Acts/620",
    name: "FBR list of Finance Acts",
    note: "Earlier years.",
  },
  {
    href: "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf",
    name: "Income Tax Ordinance 2001 (PDF)",
    note: "The main income tax law.",
  },
];

/** The example salary in the calculator, so a visitor can check the figures. */
const calculatorLink = `/?fy=${CURRENT}&sal=${SLAB_EXAMPLE_MONTHLY}&cmp=${PREVIOUS}#calculator`;

/** Income bands of one year, with the rate that applies inside each. */
function SlabTable({ year }: { year: FiscalYear }) {
  const { limits, rates } = TAX_RULES[year];
  return (
    <div className="ft-table-wrap sl-table">
      <table>
        <caption className="sr-only">
          Salaried income tax slabs for FY {fy(year)} (Tax Year {taxYear(year)})
        </caption>
        <thead>
          <tr>
            <th scope="col">Annual taxable income</th>
            <th scope="col">Rate on that part</th>
          </tr>
        </thead>
        <tbody>
          {limits.map((upper, index) => {
            const lower = index === 0 ? 0 : limits[index - 1];
            const band =
              index === 0
                ? `Up to ${currency(upper)}`
                : upper === Infinity
                  ? `Above ${currency(lower)}`
                  : `${currency(lower + 1)} to ${currency(upper)}`;
            return (
              <tr key={band}>
                <th scope="row">{band}</th>
                <td>{`${Math.round(rates[index] * 1000) / 10}%`}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function surchargeNote(year: FiscalYear) {
  const { surcharge } = TAX_RULES[year];
  return surcharge
    ? `A surcharge of ${Math.round(surcharge * 100)}% of the tax applies when taxable income is above ${currency(10_000_000)}.`
    : "No surcharge applies to salaried persons in this year.";
}

const percent = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

/** Each FY 2026–27 band beside the rate the same income carried in FY 2025–26. */
function ChangeTable() {
  const now = TAX_RULES["2026"];
  const before = TAX_RULES["2025"];
  return (
    <div className="ft-table-wrap sl-table">
      <table>
        <caption className="sr-only">
          Salaried tax rates in FY 2025–26 (Tax Year 2026) and FY 2026–27 (Tax Year 2027) by income band
        </caption>
        <thead>
          <tr>
            <th scope="col">Annual taxable income</th>
            <th scope="col">
              <bdi dir="ltr">FY 2025–26</bdi>
            </th>
            <th scope="col">
              <bdi dir="ltr">FY 2026–27</bdi>
            </th>
          </tr>
        </thead>
        <tbody>
          {now.limits.map((upper, index) => {
            const lower = index === 0 ? 0 : now.limits[index - 1];
            const previous = before.rates[before.limits.findIndex((limit) => lower < limit)];
            const band =
              index === 0
                ? `Up to ${currency(upper)}`
                : upper === Infinity
                  ? `Above ${currency(lower)}`
                  : `${currency(lower + 1)} to ${currency(upper)}`;
            return (
              <tr key={band}>
                <th scope="row">{band}</th>
                <td>{percent(previous)}</td>
                <td>{percent(now.rates[index])}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Who the tables are for, kept at the top so they are not applied to every kind of income. */
function Scope() {
  return (
    <ul className="sl-scope">
      <li className="sl-box">
        <h3>
          <Icon name="user" size={18} />
          Use these tables for
        </h3>
        <p>Salaried persons: salary is more than 75% of your taxable income. Include your salary and bonus.</p>
      </li>
      <li className="sl-box" data-tone="no">
        <h3>
          <Icon name="info" size={18} />
          Not covered here
        </h3>
        <p>Business or freelance income, rent, other income, tax credits, special reliefs and super tax.</p>
      </li>
    </ul>
  );
}

/** Twelve months from July to June, with the two names of the year. */
function YearLine() {
  return (
    <div className="sl-year">
      <span>1 July 2026</span>
      <svg viewBox="0 0 240 16" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="8" x2="240" y2="8" stroke="currentColor" strokeWidth="3" />
        {Array.from({ length: 13 }, (_, month) => (
          <line key={month} x1={1.5 + month * 19.75} y1="2" x2={1.5 + month * 19.75} y2="14" stroke="currentColor" strokeWidth="2" />
        ))}
      </svg>
      <span>30 June 2027</span>
      <span className="sl-year-name">FY 2026–27 is the same year as Tax Year 2027</span>
    </div>
  );
}

function WorkedExample() {
  const last = slabExample.bands[slabExample.bands.length - 1];
  return (
    <>
      <p>
        Monthly gross salary of {currency(SLAB_EXAMPLE_MONTHLY)}, the same all year, is {currency(slabExample.annual)} a
        year. Each part of it has its own rate:
      </p>
      <svg className="sl-bar" viewBox={`0 0 ${slabExample.annual} 10`} preserveAspectRatio="none" aria-hidden="true">
        {slabExample.bands.map((band, index) => (
          <rect key={band.lower} className={`sl-c${index}`} x={band.lower} width={band.income} height="10" />
        ))}
      </svg>
      <div className="ft-table-wrap sl-table">
        <table>
          <caption className="sr-only">Tax on {currency(slabExample.annual)} a year, slab by slab, FY 2026–27</caption>
          <thead>
            <tr>
              <th scope="col">Part of the salary</th>
              <th scope="col">Rate</th>
              <th scope="col">Tax</th>
            </tr>
          </thead>
          <tbody>
            {slabExample.bands.map((band, index) => (
              <tr key={band.lower}>
                <th scope="row">
                  <span className={`sl-dot sl-c${index}`} aria-hidden="true" />
                  {index === 0 ? `First ${currency(band.income)}` : `Next ${currency(band.income)}`}
                </th>
                <td>{`${Math.round(band.rate * 10) / 10}%`}</td>
                <td>{currency(band.tax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="sl-result">
        <div>
          <span>Estimated tax for the year</span>
          <strong>{currency(slabExample.tax)}</strong>
        </div>
        <div>
          <span>Estimated tax per month (yearly tax ÷ 12)</span>
          <strong>{currency(slabExample.monthlyTax)}</strong>
        </div>
      </div>
      <p>
        <strong>Short formula:</strong> tax on all lower slabs + your slab rate × (income − where your slab starts). Here:{" "}
        {currency(slabExample.tax - last.tax)} + {last.rate}% × ({currency(slabExample.annual)} − {currency(last.lower)}) ={" "}
        {currency(slabExample.tax)}.
      </p>
      <p>
        Assumes a salaried person, no bonus, no tax credits or exemptions and no other income.{" "}
        <Link href={calculatorLink}>Check this example in the salary tax calculator</Link>.
      </p>
    </>
  );
}

/** Arrow between two steps: points down when the steps are stacked. */
function Arrow() {
  return (
    <li className="sl-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </li>
  );
}

function MonthlyToAnnual() {
  return (
    <>
      <p>Tax is worked out on the whole year, so first turn your monthly salary into a yearly figure.</p>
      <ol className="sl-flow">
        <li className="sl-step">
          <span>Monthly gross salary × 12</span>
          <strong>{currency(slabExample.annual)}</strong>
        </li>
        <Arrow />
        <li className="sl-step">
          <span>Add your annual bonus of {currency(SLAB_EXAMPLE_BONUS)}</span>
          <strong>{currency(slabExample.annualWithBonus)}</strong>
        </li>
        <Arrow />
        <li className="sl-step">
          <span>Yearly tax on that amount</span>
          <strong>{currency(slabExample.taxWithBonus)}</strong>
        </li>
      </ol>
      <p>
        In this example the bonus adds {currency(slabExample.taxWithBonus - slabExample.tax)} of tax. In the calculator,
        monthly deductions lower your take-home pay but not your taxable income, and tax already paid lowers what you
        still owe. If your salary changed during the year, use the{" "}
        <Link href="/multi-year-calculator">multi-year salary tax calculator</Link>.
      </p>
    </>
  );
}

/** The same salary under last year's and this year's rates. */
function RupeeImpact() {
  const rows = yearComparison.filter((row) => [100_000, 200_000, 500_000].includes(row.monthly));
  return (
    <>
      <h3>What it means in rupees</h3>
      <p>Tax for a full year on the same salary, with no bonus.</p>
      <ul className="sl-compare">
        {rows.map((row) => (
          <li key={row.monthly} className="sl-card">
            <h4>{currency(row.monthly)} a month</h4>
            {(
              [
                [PREVIOUS, row.previous, "sl-old"],
                [CURRENT, row.current, "sl-new"],
              ] as const
            ).map(([year, tax, tone]) => (
              <div key={year} className="sl-row">
                <span>
                  <bdi dir="ltr">FY {fy(year)}</bdi> <b>{currency(tax)}</b>
                </span>
                <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                  <rect className="sl-track" width="100" height="8" />
                  <rect className={tone} width={(tax / Math.max(row.previous, row.current)) * 100} height="8" />
                </svg>
              </div>
            ))}
            <span className="sl-diff" data-same={row.saving === 0 ? "" : undefined}>
              {row.saving === 0 ? "No change" : `${currency(Math.abs(row.saving))} ${row.saving > 0 ? "less" : "more"} a year`}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

const taxFree = TAX_RULES["2026"].limits[0];

/** One line per year, read from lib/tax.ts: the tax-free limit and where the top rate starts. */
function yearSummary(year: FiscalYear) {
  const { limits, rates } = TAX_RULES[year];
  const verb = year === CURRENT ? "is" : "was";
  return `In FY ${fy(year)}, annual taxable salary up to ${currency(limits[0])} ${verb} taxed at 0%. The highest rate, ${
    Math.round(rates[rates.length - 1] * 1000) / 10
  }%, ${year === CURRENT ? "applies" : "applied"} to income above ${currency(limits[limits.length - 2])}.`;
}

/** Links from the newest table to the tables of the other years (anchor words people search: "tax slabs 2025-26"). */
function OtherYears() {
  return (
    <nav className="sl-years" aria-label="Tax slabs of other years">
      <p>Tax slabs of other years:</p>
      <ul>
        {FISCAL_YEARS.filter((year) => year !== CURRENT).map((year) => (
          <li key={year}>
            <a href={`#fy-${year}`}>
              <bdi dir="ltr">{fy(year)}</bdi>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const yearSections = FISCAL_YEARS.map((year): DocSection => ({
  id: `fy-${year}`,
  title: `Income tax slabs FY ${fy(year)} for salaried persons (Tax Year ${taxYear(year)})`,
  navTitle: `FY ${fy(year)} slabs`,
  body: (
    <>
      <p>{yearSummary(year)}</p>
      <SlabTable year={year} />
      <p>{surchargeNote(year)}</p>
      {year === CURRENT ? <OtherYears /> : null}
    </>
  ),
}));

const sections: DocSection[] = [
  {
    id: "who-it-is-for",
    title: "Who these tax slabs are for",
    body: <Scope />,
  },
  {
    id: "how-to-read",
    title: "How to read these tables",
    body: (
      <>
        <p>
          Each row is a band of annual taxable income. The rate beside it applies only to the part of your income that
          falls inside that band, not to all of it. To learn how this works, read{" "}
          <Link href="/tax-guides/income-tax-slabs">Income Tax Slabs &amp; System</Link>.
        </p>
        <YearLine />
      </>
    ),
  },
  { ...yearSections[0], panel: true },
  {
    id: "worked-example",
    title: `Worked example: tax on ${currency(slabExample.annual)} in FY 2026–27`,
    navTitle: "Worked example",
    body: <WorkedExample />,
  },
  {
    id: "monthly-to-annual",
    title: "From monthly salary to annual taxable income",
    navTitle: "Monthly to annual",
    body: <MonthlyToAnnual />,
  },
  {
    id: "tax-free-limit",
    title: "How much salary is tax free in Pakistan?",
    body: (
      <p>
        For salaried persons in FY 2026–27, annual taxable salary up to {currency(taxFree)} is taxed at 0%. That is{" "}
        {currency(taxFree / 12)} a month if your salary is the same all year.
      </p>
    ),
  },
  {
    id: "what-changed",
    title: "What changed from FY 2025–26 to FY 2026–27",
    navTitle: "What changed",
    body: (
      <>
        <ChangeTable />
        <p>
          The surcharge of {Math.round(TAX_RULES["2025"].surcharge * 100)}% on tax, for taxable income above{" "}
          {currency(10_000_000)}, does not apply to salaried persons in FY 2026–27.
        </p>
        <RupeeImpact />
        <p>
          To compare your own salary, use the <Link href="/multi-year-calculator">multi-year salary tax calculator</Link>.
        </p>
      </>
    ),
  },
  ...yearSections.slice(1),
  {
    id: "official-sources",
    title: "Official sources and review date",
    navTitle: "Official sources",
    body: (
      <>
        <ul>
          {SOURCES.map((source) => (
            <li key={source.href}>
              <ExternalLink href={source.href}>{source.name}</ExternalLink>: {source.note}
            </li>
          ))}
        </ul>
        <Callout title={`Last checked: ${RATES_CHECKED}`} icon="calendar">
          <p>
            The FY 2026–27 rates on this page match the FBR rate card for Tax Year 2027. Other years are the rates built
            into our calculators from the Finance Acts.
          </p>
        </Callout>
        <p>
          Tax law changes, so confirm anything important with the FBR or a qualified tax adviser. For reliefs you may be
          able to claim, see <Link href="/tax-guides/tax-deductions-and-credits">tax deductions and credits</Link>. If a
          figure here looks wrong, tell us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
        </p>
      </>
    ),
  },
];

export default function IncomeTaxSlabsPage() {
  const page = pages.slabs;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("slabs", "Home")} />
      <PageHero
        art="slabs"
        eyebrow="Tax slabs 2020–21 to 2026–27"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        features={[
          { icon: "calculator", label: "Same rates as our calculators" },
          { icon: "user", label: "For salaried persons only" },
          { icon: "info", label: "Estimates, not tax advice" },
        ]}
      />
      <LegalDocument sections={sections} label="Income tax slabs" numbered={false} />
      <RelatedNews path={pages.slabs.path} />
      <RelatedPages keys={["home", "multiYear", "news", "guideSystem", "guideSlabs", "faqs"]} />
      <CtaBand
        title="See what these slabs mean for your salary"
        text="Enter your monthly salary and the calculator applies the right slabs for the year you choose."
      >
        <Link className="ft-cta-button" href="/">
          Open the salary tax calculator
        </Link>
      </CtaBand>
    </main>
  );
}
