import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import { Icon } from "@/app/components/info/icons";
import { ExternalLink } from "@/app/components/info/parts";
import ArticleBlocks, { CalculatorCard, InlineText } from "@/app/components/blog/ArticleBlocks";
import PostCard, { formatDate, type CardItem } from "@/app/components/blog/PostCard";
import { blogPostJsonLd, blogPostMetadata } from "@/lib/seo";
import { getPost, postCard, posts, readMinutes, relatedPosts, type Post } from "@/lib/posts";
import { pages, type PageKey } from "@/lib/site";
import "@/app/components/blog/article.css";

/*
 * One blog post (/blog/<slug>). Everything on the page comes from the post's data in lib/posts.ts, so every post has
 * the same design: hero, contents list on the left with the calculator box, quick answer, sections, questions,
 * sources, related articles and the two buttons. No client script.
 */

// Only the posts in lib/posts.ts exist; any other address is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? blogPostMetadata(post) : {};
}

/** Guides that fill "Related articles" while there are fewer than three other posts. */
const FALLBACK_GUIDES: PageKey[] = ["guideSlabs", "guideFiling", "guideDeductions", "guideSystem"];

function relatedCards(post: Post): CardItem[] {
  const cards: CardItem[] = relatedPosts(post).map(postCard);
  for (const key of FALLBACK_GUIDES) {
    if (cards.length >= 3) break;
    cards.push({ href: pages[key].path, title: pages[key].h1, tag: "Tax guide", meta: "Step-by-step guide" });
  }
  return cards;
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const calculator = pages[post.calculator.page];
  const updated = post.updated && post.updated !== post.published ? post.updated : null;

  const sections: DocSection[] = [
    ...post.sections.map((section) => ({
      id: section.id,
      title: section.title,
      navTitle: section.navTitle,
      body: <ArticleBlocks blocks={section.blocks} post={post} />,
    })),
    ...(post.faqs.length
      ? [
          {
            id: "questions",
            title: "Questions",
            body: (
              <div className="ft-faq-list bp-faq">
                {post.faqs.map((faq) => (
                  <details key={faq.q}>
                    <summary>
                      <h3>{faq.q}</h3>
                    </summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>
            ),
          },
        ]
      : []),
    {
      id: "sources",
      title: "Sources",
      body: (
        <>
          <ol className="bp-sources">
            {post.sources.map((source) => (
              <li key={source.url}>
                <ExternalLink href={source.url}>{source.title}</ExternalLink>
              </li>
            ))}
          </ol>
          <p className="bp-checked">
            <Icon name="check" size={16} />
            <span>
              Last checked against these sources on <time dateTime={post.sourcesChecked}>{formatDate(post.sourcesChecked)}</time>.
            </span>
          </p>
          <p className="bp-disclaimer">
            FindTaxCalculator is an independent website, not part of the FBR. This article is general information, not tax
            advice.
          </p>
        </>
      ),
    },
  ];

  return (
    <main id="main" className="ft-page bp-page">
      <JsonLd data={blogPostJsonLd(post)} />
      <PageHero
        art="article"
        eyebrow={post.tag}
        title={post.title}
        description={post.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: pages.blog.navLabel, href: pages.blog.path }, { label: post.title }]}
        meta={[
          {
            id: "date",
            icon: "calendar",
            label: updated ? (
              <>
                Updated <time dateTime={updated}>{formatDate(updated)}</time>
              </>
            ) : (
              <>
                Published <time dateTime={post.published}>{formatDate(post.published)}</time>
              </>
            ),
          },
          { id: "read", icon: "clock", label: <>{readMinutes(post)} min read</> },
          {
            id: "author",
            icon: "userCheck",
            label: (
              <>
                By <Link href="/about">FindTaxCalculator</Link>
              </>
            ),
          },
        ]}
      />

      <LegalDocument
        label="Article"
        numbered={false}
        sections={sections}
        intro={
          <div className="bp-answer" role="note" aria-labelledby="quick-answer">
            <p className="bp-answer-label" id="quick-answer">
              <Icon name="zap" size={16} />
              Quick answer
            </p>
            <p>
              <InlineText text={post.quickAnswer} />
            </p>
          </div>
        }
        aside={<CalculatorCard post={post} compact />}
      />

      <section className="ft-band bp-related" aria-labelledby="related-articles">
        <div className="ft-wrap">
          <h2 id="related-articles">Related articles</h2>
          <ul className="bl-grid bp-related-grid">
            {relatedCards(post).map((card) => (
              <PostCard key={card.href} post={card} />
            ))}
          </ul>
          <div className="bp-next">
            <Link className="bp-button" href={calculator.path}>
              <Icon name="calculator" size={18} />
              {calculator.path === "/" ? "Open the salary tax calculator" : "Open the multi-year calculator"}
            </Link>
            <Link className="bp-button bp-button-ghost" href={pages.blog.path}>
              All articles
              <Icon name="document" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
