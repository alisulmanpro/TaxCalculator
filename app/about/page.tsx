import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon, type IconName } from "@/app/components/info/icons";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { CtaBand } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { pages, site } from "@/lib/site";
import { toolCategories } from "@/lib/tools-directory";
import { officialSources as sources } from "@/lib/official-sources";
import SourceMark from "@/app/components/info/SourceMark";
import { author, authorInitials } from "@/lib/author";
import "@/app/components/info/author.css";

/*
 * Describe only what the website really does: no founding story, team history, credentials or partnerships.
 * The one named person is the author in lib/author.ts, and only with what he has confirmed.
 * When the wording changes, update `pageDates.about` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("about");

type Item = { icon: IconName; title: string; text: string };

/** "Reading the tax slabs" → "reading-the-tax-slabs", for the ids of the card headings. */
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const jumpLinks = [
  { id: "why", label: "Why we built it" },
  { id: "mission", label: "Mission and approach" },
  { id: "principles", label: "Guiding principles" },
  { id: "calculators", label: "Calculators" },
  { id: "how-it-works", label: "How it works" },
  { id: "author", label: "Founder" },
  { id: "accuracy", label: "Accuracy and corrections" },
  { id: "information", label: "Information approach" },
];

const challenges: Item[] = [
  {
    icon: "book",
    title: "Reading the tax slabs",
    text: "Each rate applies only to the income inside its band, and the bands change between fiscal years.",
  },
  {
    icon: "calculator",
    title: "Estimating the tax",
    text: "A bonus, a raise or a job change makes a simple monthly figure much harder to work out by hand.",
  },
  {
    icon: "chart",
    title: "Comparing take-home salary",
    text: "To compare two years or two offers, you need the tax and the net pay side by side.",
  },
];

const mission: Item[] = [
  {
    icon: "calculator",
    title: "Simplifying tax calculations",
    text: "Enter your salary and the calculator applies the slabs of the fiscal year you choose, including a surcharge where that year has one.",
  },
  {
    icon: "book",
    title: "Making tax information understandable",
    text: "Slab tables, band-by-band breakdowns and short answers to common questions explain where a figure comes from.",
  },
  {
    icon: "globe",
    title: "Keeping the tools accessible",
    text: "The calculators are free, need no account and are designed for phones as well as larger screens.",
  },
  {
    icon: "chart",
    title: "Showing your take-home salary",
    text: "Results put monthly and annual net pay next to the tax, so you can see what you keep.",
  },
];

const principles: Item[] = [
  {
    icon: "check",
    title: "Clear Calculations",
    text: "Results set out tax and net income: slab by slab in the salary calculator, and year by year in the multi-year one.",
  },
  {
    icon: "eye",
    title: "Transparent Information",
    text: `The fiscal year and main exclusions are stated. Tax rates and calculator rules were last updated on ${site.taxRatesLastUpdated}.`,
  },
  {
    icon: "sliders",
    title: "User-Friendly Experience",
    text: "Amounts are formatted as you type, results can be saved as a PDF, and pages already saved on your device work offline.",
  },
  {
    icon: "shield",
    title: "Privacy Awareness",
    text: "Tax is calculated in your browser. A share link does contain your figures, and our Privacy Policy explains what that means.",
  },
];

/** Extra line for a calculator card; the calculators themselves come from lib/tools-directory.ts. */
const coverage: Record<string, string> = {
  "salary-tax-calculator": "Fiscal years 2020–21 to 2026–27, with a year-to-year comparison.",
  "multi-year-calculator": "Salary periods from July 2024 to June 2027, split by fiscal year.",
};

const steps = [
  {
    title: "Enter Your Information",
    text: "Provide your monthly salary and the fiscal year, plus any bonus, deductions or tax already withheld. For several jobs or raises, add each salary period with its dates.",
  },
  {
    title: "Apply Relevant Tax Rules",
    text: "The calculator processes your figures in your browser using the salaried-person rules built in for the selected fiscal year or years.",
  },
  {
    title: "Understand Your Results",
    text: "Review estimated tax, take-home salary and the breakdowns, compare years, and download a PDF if you want a copy.",
  },
];

/** Methodology, source checks, review and correction policy. Describes only what the site does; no invented reviewers or credentials. */
const accuracy: Item[] = [
  {
    icon: "calculator",
    title: "How we calculate",
    text: "A calculator takes your annual salary, applies the salaried-person slabs of the fiscal year you choose one band at a time, and adds a surcharge where that year has one. The work is done in your browser.",
  },
  {
    icon: "book",
    title: "What we rely on",
    text: "The rates come from the Finance Acts and the FBR’s published schedules. Guides and FAQs explain how the rules work in general and send you to the FBR for the current notice.",
  },
  {
    icon: "fileCheck",
    title: "How we verify a source",
    text: "A rate or rule is matched to the Finance Act or an FBR notice before it goes live, and the guides link to those official sources. The worked salary examples are produced by the calculator code itself and checked by automated tests, so they cannot drift from the calculators.",
  },
  {
    icon: "calendar",
    title: "How we update",
    text: `The calculator pages show when the tax rates were last updated, and each list of official sources shows when its links were last reviewed. When a rate or rule changes, the calculators and the dates are updated together. Tax rates and calculator rules were last updated on ${site.taxRatesLastUpdated}.`,
  },
  {
    icon: "mail",
    title: "How we correct",
    text: "If a figure or an explanation looks wrong, send us the page, the fiscal year and the figures. We check it against official sources and correct it when it is wrong.",
  },
  {
    icon: "userCheck",
    title: "Who reviews the pages",
    text: `${author.name} writes and checks the pages. No qualified tax professional reviews them, so treat them as information, not tax advice.`,
  },
];


export default function AboutPage() {
  const page = pages.about;
  const tools = toolCategories.flatMap((category) => category.tools);

  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("about", "Home")} />
      <PageHero
        art="about"
        eyebrow="Built to make tax calculations simpler"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        actions={
          <>
            <Link className="ph-button" href="/#explore-calculators">
              Explore Calculators
            </Link>
            <Link className="ph-button ph-button-ghost" href="/tax-guides/income-tax-slabs">
              Read Tax Guides
            </Link>
          </>
        }
        features={[
          { icon: "check", label: "Free to use" },
          { icon: "user", label: "No account needed" },
          { icon: "calculator", label: "Calculated in your browser" },
        ]}
      />

      <nav className="ft-jump" aria-label="On this page">
        <div className="ft-wrap">
          <p>On this page</p>
          <ul>
            {jumpLinks.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="ft-band" aria-labelledby="why">
        <div className="ft-wrap ft-why">
          <div className="ft-why-text">
            <h2 id="why">Why We Built FindTaxCalculator</h2>
            <p className="ft-why-lead">A slab table lists the rates. It does not tell you what reaches your bank account.</p>
            <p>
              Salaried people in Pakistan often need a quick answer to a practical question: how much tax will come out
              of this salary, and what is left? Finding it means choosing the right year, applying several rates to
              different parts of the income and checking for a surcharge.
            </p>
            <p>
              FindTaxCalculator brings those steps into one place, so that you can see an estimate, understand how it
              is built up and check it against official information.
            </p>
          </div>
          <ul className="ft-challenges">
            {challenges.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 id={slug(item.title)}>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="mission">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="mission">Our Mission and Approach</h2>
            <p>
              To make salary income tax easier to understand, with tools that are straightforward to use and honest
              about what they cover.
            </p>
          </div>
          <ul className="ft-cards">
            {mission.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 id={slug(item.title)}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" aria-labelledby="principles">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="principles">What Guides Every Tool</h2>
          </div>
          <ul className="ft-principles">
            {principles.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <div>
                  <h3 id={slug(item.title)}>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" data-tone="tint" aria-labelledby="calculators">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="calculators">Our Calculators</h2>
            <p>Two salary tax calculators are available today. Choose the one that fits your situation.</p>
          </div>
          <ul className="ft-tools">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link className="ft-tool" href={tool.href}>
                  <span className="ft-icon">
                    <Icon name={tool.id === "multi-year-calculator" ? "calendar" : "calculator"} size={22} />
                  </span>
                  <h3 id={tool.id}>{tool.name}</h3>
                  <p>{tool.description}</p>
                  {coverage[tool.id] ? <p className="ft-tool-cover">{coverage[tool.id]}</p> : null}
                  <span className="ft-tool-go">Open calculator</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ft-band" aria-labelledby="how-it-works">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="how-it-works">How Our Calculators Work</h2>
          </div>
          <ol className="ft-steps dk-panel">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="ft-step-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 id={slug(step.title)}>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="author">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="author">Who Is the Founder of FindTaxCalculator?</h2>
            <p>
              FindTaxCalculator was founded by {author.name}, a full-stack web developer and SEO specialist, who is also the
              named author of the pages on this site.
            </p>
          </div>
          <article className="ft-author" aria-labelledby="author-name">
            <div className="ft-author-id">
              <span className="ft-author-mark" aria-hidden="true">
                {authorInitials()}
              </span>
              <p className="ft-author-role">{author.role}</p>
              <h3 id="author-name">{author.name}</h3>
            </div>
            <div className="ft-author-bio">
              {author.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul className="ft-author-focus" aria-label="Areas of work">
                {author.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="ft-author-link" href={author.linkedinUrl} target="_blank" rel="noreferrer noopener">
                View LinkedIn profile
                <Icon name="external" size={18} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="ft-band" data-tone="tint" aria-labelledby="accuracy">
        <div className="ft-wrap">
          <div className="ft-band-head">
            <h2 id="accuracy">How We Keep Information Accurate</h2>
            <p>
              How the numbers are worked out, where they come from, how the pages are kept up to date and how mistakes are
              fixed. Our results are estimates, not tax advice.
            </p>
          </div>
          <ul className="ft-cards">
            {accuracy.map((item) => (
              <li key={item.title}>
                <span className="ft-icon">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 id={slug(item.title)}>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="ft-accuracy-note">
            To report an error, use the <Link href="/contact">contact form</Link> or write to{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. See also the{" "}
            <Link href="/income-tax-slabs">income tax slabs we apply</Link> and our <Link href="/faqs">tax FAQs</Link>.
          </p>
        </div>
      </section>

      <section className="ft-band" data-tone="soft" aria-labelledby="information">
        <div className="ft-wrap ft-sources">
          <div className="ft-sources-text">
            <h2 id="information">Our Information Approach</h2>
            <p>
              The calculators apply the salaried-person schedules of the Finance Acts as we have implemented them.
              Results are estimates and leave out special reliefs, tax credits, other income and super tax.
            </p>
            <p>
              Tax rules change, so check anything important against official sources or with a qualified tax adviser.
              If you spot a figure that looks wrong, tell us through the <Link href="/contact">contact form</Link> or at{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
            </p>
            <p>
              FindTaxCalculator is an independent website. It is not part of, or authorised by, the FBR or the
              Government of Pakistan. See our <Link href="/terms-of-use">Terms of Use</Link>.
            </p>
            <p className="ft-reviewed">
              <Icon name="calendar" size={18} />
              Official sources last reviewed: {site.officialResourcesLastReviewed}
            </p>
          </div>
          <ul className="ft-source-list">
            {sources.map((source) => (
              <li key={source.href}>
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
        </div>
      </section>

      <RelatedPages keys={["guideSystem", "guideSlabs", "guideDeductions", "guideFiling", "faqs"]} />
      <CtaBand
        title="Start Understanding Your Income Tax Today"
        text="Choose a calculator that matches your needs and explore your estimated tax and take-home salary."
      >
        <Link className="ft-cta-button" href="/#explore-calculators">
          Explore Calculators
        </Link>
      </CtaBand>
    </main>
  );
}
