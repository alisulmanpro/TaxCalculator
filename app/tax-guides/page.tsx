import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon } from "@/app/components/info/icons";
import PageHero from "@/app/components/info/PageHero";
import SourceMark from "@/app/components/info/SourceMark";
import { Callout, ContactCta, ExternalLink } from "@/app/components/info/parts";
import { generalTaxFaqs } from "@/lib/faqs";
import { financeAct2026Url, officialSources } from "@/lib/official-sources";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { pages, site, type PageKey } from "@/lib/site";
import { TAX_RULES, currency, fiscalLabel } from "@/lib/tax";
import "@/app/components/info/guides-index.css";

/*
 * The Tax Guides index. The facts and rate steps in the "at a glance" panel are read from lib/tax.ts (the rules the calculators use),
 * so they cannot drift. Names and descriptions of the guides come from lib/site.ts. When the text changes, update
 * `pageDates.guides` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("guides");

/** In reading order. */
const guides: { key: PageKey; image: string; alt: string }[] = [
  { key: "guideSystem", image: "/guides/tax-system.svg", alt: "A tax authority building linked to salary, property, business and money income" },
  { key: "guideSlabs", image: "/guides/tax-slabs.svg", alt: "Rising steps that show income tax slabs" },
  { key: "guideDeductions", image: "/guides/tax-deductions.svg", alt: "A receipt and a shield with a minus sign for tax deductions" },
  { key: "guideFiling", image: "/guides/tax-filing.svg", alt: "An online tax return form with ticked steps" },
];

const percent = (rate: number) => `${Math.round(rate * 100)}%`;

/** Questions of the FAQs page that are most useful before reading a guide. */
const popular = [
  "What are income tax slabs?",
  "How is tax on a salary worked out?",
  "What is an NTN?",
  "When is the deadline to file an individual income tax return?",
  "What is the difference between a deduction, an exemption and a tax credit?",
  "What is the difference between gross salary and take-home pay?",
];

export default function TaxGuidesPage() {
  const page = pages.guides;
  const { limits, rates } = TAX_RULES["2026"];
  const topRate = rates[rates.length - 1];
  const topFrom = limits[limits.length - 2];
  const questions = generalTaxFaqs.filter((faq) => popular.includes(faq.q));

  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("guides", "Home")} />
      <PageHero
        art="guides"
        eyebrow="Plain-English tax guidance"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        features={[
          { icon: "book", label: "Four guides" },
          { icon: "shield", label: "Official sources linked" },
          { icon: "check", label: "Free to use" },
        ]}
      />

      <section className="ft-band" aria-labelledby="start-here">
        <div className="ft-wrap">
          <div className="tg-path-head">
            <h2 id="start-here">Start Here</h2>
            <p>Four guides for anyone who earns a salary in Pakistan. Read them in this order or pick the one you need.</p>
          </div>
          <ol className="tg-cards">
            {guides.map(({ key, image, alt }, index) => (
              <li key={key}>
                <Link className="tg-card" href={pages[key].path}>
                  {/* Small SVG files: no image optimiser is needed. The first row is not lazy, it is near the top. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt={alt} width={640} height={320} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                  <span className="tg-card-body">
                    <span className="tg-card-step">Step {index + 1}</span>
                    <h3 id={key}>{pages[key].navLabel}</h3>
                    <p>{pages[key].lead}</p>
                    <span className="tg-card-go">
                      Read guide
                      <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ft-band tg-glance-band" aria-labelledby="glance-title">
        <div className="ft-wrap">
          <div className="tg-glance">
            <h2 id="glance-title">FY {fiscalLabel("2026")} at a Glance</h2>
            <dl className="tg-facts">
              <div>
                <dt>Tax year</dt>
                <dd>1 July 2026 – 30 June 2027</dd>
              </div>
              <div>
                <dt>Salaried zero-rate band</dt>
                <dd>First {currency(limits[0])}</dd>
              </div>
              <div>
                <dt>Top salaried rate</dt>
                <dd>
                  {percent(topRate)} above {currency(topFrom)}
                </dd>
              </div>
            </dl>
            {/* One step for each salaried slab, as high as its rate. */}
            <div className="tg-ladder" role="img" aria-label={`Salaried rates, slab by slab: ${rates.map(percent).join(", ")}`}>
              {rates.map((rate) => (
                <span key={rate} style={{ "--rate": rate } as CSSProperties}>
                  {percent(rate)}
                </span>
              ))}
            </div>
            <ul className="tg-glance-links">
              <li>
                <Link href={pages.slabs.path}>See the slabs for every fiscal year</Link>
              </li>
              <li>
                <a className="tg-source" href={financeAct2026Url} target="_blank" rel="noreferrer noopener">
                  Source: Finance Act 2026 (FBR)
                  <Icon name="external" size={16} />
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="popular-questions">
        <div className="ft-wrap">
          <div className="tg-faq-head">
            <h2 id="popular-questions">Popular Questions</h2>
            <Link href={pages.faqs.path}>All income tax questions</Link>
          </div>
          <div className="tg-faq">
            {questions.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <div className="tg-answer">
                  <p>{faq.a}</p>
                  {faq.more ? (
                    <p>
                      <Link href={faq.more.href}>{faq.more.label}</Link>
                    </p>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ft-band" aria-labelledby="official-resources">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="official-resources">Official Resources</h2>
            <p>
              Check anything important at the source. Last reviewed: {site.officialResourcesLastReviewed}.
            </p>
          </div>
          <ul className="ft-source-list ft-source-grid">
            {officialSources.map((source) => (
              <li key={source.id}>
                <a href={source.href} target="_blank" rel="noreferrer noopener">
                  <SourceMark id={source.id} />
                  <span className="ft-source-text">
                    <strong>{source.name}</strong>
                    <small>{source.text}</small>
                  </span>
                  <span className="ft-source-out">
                    <Icon name="external" size={19} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <Callout title="Educational guidance only" tone="warm">
            <p>
              These guides explain how income tax works in general. Verify deadlines and your own tax treatment with the{" "}
              <ExternalLink href="https://www.fbr.gov.pk/">FBR</ExternalLink> or a qualified tax adviser.
              FindTaxCalculator is an independent website and is not part of the FBR.
            </p>
          </Callout>
        </div>
      </section>

      <ContactCta
        title="Have a Question or Found an Issue?"
        text="Need help with a calculator or a guide, spotted something that looks wrong, or have a suggestion? Send us your feedback. We would be happy to hear from you."
      />
    </main>
  );
}
