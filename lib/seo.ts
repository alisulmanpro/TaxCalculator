// Builders for page <head> metadata and JSON-LD structured data.
// All text comes from lib/site.ts and lib/faqs.ts — edit those, not this file.
import type { Metadata } from "next";
import { absoluteUrl, fullTitle, pageDates, pages, site, socialLinks, type CalculatorKey, type PageKey } from "./site";
import type { Faq } from "./faqs";
import { author } from "./author";

/** Metadata for one page (title, description, canonical, social cards). */
export function pageMetadata(key: PageKey): Metadata {
  const page = pages[key];
  const url = absoluteUrl(page.path);
  const socialTitle = page.socialTitle ?? fullTitle(page);
  return {
    title: page.absoluteTitle ? { absolute: page.title } : page.title,
    description: page.description,
    keywords: page.keywords,
    // The canonical is always the clean URL. Shared links (…?fy=2025&sal=…) therefore
    // never compete with the real page in search results.
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      locale: site.locale,
      title: socialTitle,
      description: page.description,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: page.description,
      ...(site.twitterHandle ? { site: `@${site.twitterHandle}`, creator: `@${site.twitterHandle}` } : {}),
    },
  };
}

const ids = {
  org: `${site.url}/#organization`,
  website: `${site.url}/#website`,
  author: `${site.url}/about#author`,
};

/** Organization + WebSite. Rendered once, in the root layout. */
export function siteJsonLd() {
  const sameAs = [...site.sameAs, ...socialLinks.map((link): string => link.url).filter(Boolean)];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.org,
        name: site.name,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 720, height: 247 },
        description:
          "An independent website with free Pakistan salary income tax calculators and plain-language tax guides. It is not part of the FBR or the Government of Pakistan.",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: site.contactEmail,
          availableLanguage: "English",
        },
        publishingPrinciples: absoluteUrl("/about#accuracy"),
        founder: { "@id": ids.author },
        ...(sameAs.length ? { sameAs } : {}),
      },
      // The named author. Only what /about states: name, role, areas of work, the page about him and his own LinkedIn profile.
      {
        "@type": "Person",
        "@id": ids.author,
        name: author.name,
        jobTitle: author.role,
        description: author.summary,
        knowsAbout: author.focus,
        url: absoluteUrl("/about#author"),
        sameAs: [author.linkedinUrl],
        worksFor: { "@id": ids.org },
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        url: site.url,
        name: site.name,
        inLanguage: site.language,
        publisher: { "@id": ids.org },
      },
    ],
  };
}

/** WebApplication (+ optional FAQPage and BreadcrumbList) for a calculator page. */
export function pageJsonLd(key: CalculatorKey, faqs: Faq[]) {
  const page = pages[key];
  const url = absoluteUrl(page.path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: site.language,
      isPartOf: { "@id": ids.website },
      about: { "@type": "Thing", name: "Pakistan salaried-person income tax" },
      dateModified: page.sitemap.lastModified,
    },
    {
      "@type": "WebApplication",
      "@id": `${url}#app`,
      name: page.h1,
      url,
      description: page.appDescription ?? page.description,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any (runs in the browser)",
      browserRequirements: "Requires JavaScript",
      inLanguage: site.language,
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
      areaServed: { "@type": "Country", name: site.country },
      publisher: { "@id": ids.org },
      mainEntityOfPage: { "@id": `${url}#webpage` },
    },
  ];

  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  if (key !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumbs`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: pages.home.navLabel, item: absoluteUrl(pages.home.path) },
        { "@type": "ListItem", position: 2, name: page.navLabel, item: url },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Article node for a guide, beside infoPageJsonLd(). The organisation is the author, as the visible byline says.
 * `citations` are the official pages the guide relies on; they must be linked on the page too.
 */
export function articleJsonLd(key: Exclude<PageKey, CalculatorKey>, citations: string[]) {
  const page = pages[key];
  const url = absoluteUrl(page.path);
  const modified = (pageDates as Record<string, string | undefined>)[key];
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: page.h1,
    description: page.description,
    inLanguage: site.language,
    ...(modified ? { dateModified: modified } : {}),
    author: { "@id": ids.org },
    publisher: { "@id": ids.org },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    citation: citations,
  };
}

/**
 * WebPage + BreadcrumbList for a plain information page. `homeCrumb` is the name of the first
 * breadcrumb; pass the same text the page shows.
 */
export function infoPageJsonLd(
  key: Exclude<PageKey, CalculatorKey>,
  homeCrumb: string = pages.home.navLabel,
  faqs: Faq[] = [],
  /** A page between Home and this one in the breadcrumb (the three guides sit under "Tax Guides"). */
  parent?: Exclude<PageKey, CalculatorKey>,
) {
  const page = pages[key];
  const url = absoluteUrl(page.path);
  // The date the page text was last changed (lib/site.ts → pageDates); never generated automatically.
  const modified = (pageDates as Record<string, string | undefined>)[key];
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: site.language,
        isPartOf: { "@id": ids.website },
        publisher: { "@id": ids.org },
        // The About page names its author; the Person itself is defined once, in siteJsonLd().
        ...(key === "about" ? { author: { "@id": ids.author } } : {}),
        ...(modified ? { dateModified: modified } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeCrumb, item: absoluteUrl(pages.home.path) },
          ...(parent
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: pages[parent].navLabel,
                  item: absoluteUrl(pages[parent].path),
                },
              ]
            : []),
          { "@type": "ListItem", position: parent ? 3 : 2, name: page.navLabel, item: url },
        ],
      },
    ],
  };
}
