import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import { CtaBand } from "@/app/components/info/parts";
import BlogList from "@/app/components/blog/BlogSearch";
import { blogListJsonLd, infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { blogCards } from "@/lib/posts";
import { pages } from "@/lib/site";

/* The articles come from lib/posts.ts; only their cards are sent to the search box. */

export const metadata: Metadata = pageMetadata("blog");

export default function BlogPage() {
  const page = pages.blog;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("blog", "Home")} />
      {blogCards.length ? <JsonLd data={blogListJsonLd(blogCards)} /> : null}
      <PageHero
        art="blog"
        eyebrow="Tax articles · Simple English"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
      />
      <BlogList posts={blogCards} />
      <CtaBand className="bl-cta" title="Check your tax for FY 2026–27" text="Enter your monthly salary to see your tax and take-home pay.">
        <Link className="ft-cta-button" href="/">
          Open the salary tax calculator
        </Link>
      </CtaBand>
    </main>
  );
}
