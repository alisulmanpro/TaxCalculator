import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import { CtaBand } from "@/app/components/info/parts";
import NewsFeed from "@/app/components/news/NewsFeed";
import NewsTopics from "@/app/components/news/NewsTopics";
import { newsItems } from "@/lib/news";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages } from "@/lib/site";

/* The items come from lib/news.ts. */

export const metadata: Metadata = pageMetadata("news");

export default function TaxNewsPage() {
  const page = pages.news;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("news", "Home")} />
      <PageHero
        art="news"
        eyebrow="FBR and salary tax updates"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.news, label: longDate(pageDates.news) }}
      />
      <NewsFeed items={newsItems} />
      <NewsTopics />
      <CtaBand title="Check your tax for FY 2026–27" text="Enter your monthly salary to see your tax and take-home pay.">
        <Link className="ft-cta-button" href="/">
          Open the salary tax calculator
        </Link>
      </CtaBand>
    </main>
  );
}
