import type { Metadata } from "next";
import PageHero from "@/app/components/info/PageHero";
import SitemapBrowser from "@/app/components/sitemap/SitemapBrowser";
import JsonLd from "@/app/components/seo/JsonLd";
import { getPageEntries } from "@/lib/content";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata("sitemap");

export default function SitemapPage() {
  return (
    <main id="main">
      <JsonLd data={infoPageJsonLd("sitemap", "Home")} />
      <PageHero
        art="sitemap"
        eyebrow={pages.sitemap.navLabel}
        title={pages.sitemap.h1}
        description={pages.sitemap.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: pages.sitemap.navLabel }]}
        updated={{ iso: pageDates.sitemap, label: longDate(pageDates.sitemap) }}
      />
      <SitemapBrowser pages={getPageEntries()} siteName={site.name} siteUrl={site.url} />
    </main>
  );
}
