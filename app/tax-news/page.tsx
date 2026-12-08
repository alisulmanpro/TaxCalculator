import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import PageHero from "@/app/components/info/PageHero";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import { newsItems } from "@/lib/news";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages } from "@/lib/site";

/* The items come from lib/news.ts. */

export const metadata: Metadata = pageMetadata("news");

const sections: DocSection[] = newsItems.map((item) => ({
  id: item.id,
  title: item.title,
  body: (
    <>
      <p>
        <time dateTime={item.date}>{longDate(item.date)}</time>
      </p>
      {item.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p>
        Source:{" "}
        {item.sources.map((source, index) => (
          <span key={source.href}>
            {index > 0 ? ", " : null}
            <ExternalLink href={source.href}>{source.name}</ExternalLink>
          </span>
        ))}
      </p>
      {item.related ? (
        <p>
          <Link href={item.related.href}>{item.related.label}</Link>
        </p>
      ) : null}
    </>
  ),
}));

export default function TaxNewsPage() {
  const page = pages.news;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("news", "Home")} />
      <PageHero
        eyebrow="FBR and salary tax updates"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.news, label: longDate(pageDates.news) }}
      />
      <LegalDocument sections={sections} label="Tax news" numbered={false} />
      <div className="ft-wrap">
        <Callout title="Check the official notice" tone="warm">
          <p>
            These are short summaries for general information, not tax advice. Rules and dates can change, so confirm them
            with the <ExternalLink href="https://www.fbr.gov.pk/">FBR</ExternalLink> or a qualified adviser.
            FindTaxCalculator is an independent website and is not part of the FBR.
          </p>
        </Callout>
      </div>
      <RelatedPages keys={["home", "multiYear", "slabs", "guideFiling"]} />
      <CtaBand title="Check your tax for FY 2026–27" text="Enter your monthly salary to see your tax and take-home pay.">
        <Link className="ft-cta-button" href="/">
          Open the salary tax calculator
        </Link>
      </CtaBand>
    </main>
  );
}
