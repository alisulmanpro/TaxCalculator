import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";
import { FISCAL_YEARS, TAX_RULES, currency, fiscalLabel, type FiscalYear } from "@/lib/tax";
import RelatedNews from "@/app/components/news/RelatedNews";

/*
 * The tables are read from lib/tax.ts, the same rules the calculators use, so they cannot drift apart.
 * When a rate table changes there, update `pageDates.slabs` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("slabs");

/** Income bands of one year, with the rate that applies inside each. */
function SlabTable({ year }: { year: FiscalYear }) {
  const { limits, rates } = TAX_RULES[year];
  return (
    <div className="ft-table-wrap">
      <table>
        <caption className="sr-only">Salaried income tax slabs for fiscal year {fiscalLabel(year)}</caption>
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
    <div className="ft-table-wrap">
      <table>
        <caption className="sr-only">Salaried tax rates in FY 2025–26 and FY 2026–27 by income band</caption>
        <thead>
          <tr>
            <th scope="col">Annual taxable income</th>
            <th scope="col">2025–26</th>
            <th scope="col">2026–27</th>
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

const taxFree = TAX_RULES["2026"].limits[0];

const yearSections = FISCAL_YEARS.map((year): DocSection => ({
  id: `fy-${year}`,
  title: `FY ${fiscalLabel(year)} salary tax slabs`,
  body: (
    <>
      <SlabTable year={year} />
      <p>{surchargeNote(year)}</p>
    </>
  ),
}));

const sections: DocSection[] = [
  {
    id: "how-to-read",
    title: "How to read these tables",
    body: (
      <>
        <p>
          Each row is a band of annual taxable income. The rate beside it applies only to the part of your income that
          falls inside that band, not to all of it. A salary of Rs. 2,400,000 in FY 2026–27, for example, pays nothing
          on the first Rs. 600,000, 1% on the next Rs. 600,000, and so on up the bands.
        </p>
        <p>
          Annual taxable income is your yearly salary before tax, including bonuses. The tables are for salaried
          individuals and leave out tax credits, other income and super tax. For a worked example, read{" "}
          <Link href="/tax-guides/income-tax-slabs">Income Tax Slabs &amp; System</Link>.
        </p>
        <Callout title="Fiscal years and tax years">
          <p>
            A fiscal year runs from 1 July to 30 June. FY 2026–27 is the year from 1 July 2026 to 30 June 2027, which
            the FBR calls tax year 2027.
          </p>
        </Callout>
      </>
    ),
  },
  { ...yearSections[0], panel: true },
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
    title: "What changed from 2025–26 to 2026–27",
    body: (
      <>
        <ChangeTable />
        <p>
          The surcharge of {Math.round(TAX_RULES["2025"].surcharge * 100)}% on tax, for taxable income above{" "}
          {currency(10_000_000)}, does not apply to salaried persons in FY 2026–27. To see the effect on your own salary,
          use the <Link href="/multi-year-calculator">multi-year salary tax calculator</Link>.
        </p>
      </>
    ),
  },
  ...yearSections.slice(1),
  {
    id: "official-sources",
    title: "Check against official sources",
    body: (
      <>
        <p>
          These slabs are the salaried-person rates built into our calculators, taken from the Finance Acts as we have
          implemented them. They were last checked on {site.taxRatesLastUpdated}. Tax law changes, and your own
          situation may involve rules that a general table cannot show.
        </p>
        <p>
          For anything important, confirm the rates with the <ExternalLink href="https://www.fbr.gov.pk/">FBR</ExternalLink>{" "}
          or a qualified tax adviser. If a figure here looks wrong, tell us at{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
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
        updated={{ iso: pageDates.slabs, label: longDate(pageDates.slabs) }}
        features={[
          { icon: "calculator", label: "Same rates as our calculators" },
          { icon: "info", label: "Estimates, not tax advice" },
        ]}
      />
      <LegalDocument sections={sections} label="Income tax slabs" numbered={false} />
      <RelatedNews path={pages.slabs.path} />
      <RelatedPages keys={["home", "multiYear", "news", "guideSlabs", "faqs"]} sources />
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
