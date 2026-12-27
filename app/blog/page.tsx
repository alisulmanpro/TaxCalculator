import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import { CtaBand } from "@/app/components/info/parts";
import { BlogControls, BlogProvider, BlogResults } from "@/app/components/blog/BlogSearch";
import { blogPosts } from "@/lib/blog";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";

/* The articles come from lib/blog.ts. */

export const metadata: Metadata = pageMetadata("blog");

export default function BlogPage() {
  const page = pages.blog;
  const count = blogPosts.length;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("blog", "Home")} />
      <BlogProvider>
        <PageHero
          art="blog"
          eyebrow={count ? `Articles · ${count} ${count === 1 ? "article" : "articles"}` : "Articles"}
          title={page.h1}
          description={page.lead}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
          actions={<BlogControls />}
        />
        <BlogResults />
      </BlogProvider>
      <CtaBand title="Check your tax for FY 2026–27" text="Enter your monthly salary to see your tax and take-home pay.">
        <Link className="ft-cta-button" href="/">
          Open the salary tax calculator
        </Link>
      </CtaBand>
    </main>
  );
}
