// Turns the blocks of a post (lib/posts.ts) into HTML in the site's design (styles: article.css and info.css).
// Server components only: an article sends no script to the browser.
import Link from "next/link";
import type { ReactNode } from "react";
import { Callout, ExternalLink } from "@/app/components/info/parts";
import { Icon } from "@/app/components/info/icons";
import type { Block, Inline, Post } from "@/lib/posts";
import { pages } from "@/lib/site";

const MARKS = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** [label](href) becomes a link (a new tab for other websites) and **words** become bold. Everything else stays text. */
export function InlineText({ text }: { text: Inline }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(MARKS)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    const [, label, href, bold] = match;
    if (bold) parts.push(<strong key={index}>{bold}</strong>);
    else if (href.startsWith("/")) parts.push(<Link key={index} href={href}>{label}</Link>);
    else if (href.startsWith("#")) parts.push(<a key={index} href={href}>{label}</a>);
    else if (href.startsWith("https://")) parts.push(<ExternalLink key={index} href={href}>{label}</ExternalLink>);
    else parts.push(label);
    last = index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** The calculator card inside the article: one line of text and a button. */
export function CalculatorCard({ post, compact = false }: { post: Post; compact?: boolean }) {
  const page = pages[post.calculator.page];
  return (
    <div className={compact ? "bp-calc bp-calc-compact" : "bp-calc"}>
      <span className="bp-calc-icon" aria-hidden="true">
        <Icon name="calculator" size={compact ? 20 : 24} />
      </span>
      <div className="bp-calc-text">
        <p className="bp-calc-title">{post.calculator.title}</p>
        <p>{post.calculator.text}</p>
      </div>
      <Link className="bp-calc-button" href={page.path}>
        Open the calculator
        <Icon name="calculator" size={17} />
      </Link>
    </div>
  );
}

function BlockView({ block, post }: { block: Block; post: Post }) {
  switch (block.type) {
    case "p":
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "list": {
      const items = block.items.map((item) => (
        <li key={item}>
          <InlineText text={item} />
        </li>
      ));
      return block.ordered ? <ol className="bp-ordered">{items}</ol> : <ul>{items}</ul>;
    }
    case "steps":
      return (
        <ol className="bp-steps">
          {block.items.map((item, index) => (
            <li key={item.title}>
              <span className="bp-step-num" aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>
                  <InlineText text={item.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <Callout title={block.title} tone={block.tone ?? "green"}>
          <p>
            <InlineText text={block.text} />
          </p>
        </Callout>
      );
    case "table":
      return (
        <figure className="bp-table">
          <div className="ft-table-wrap">
            <table>
              <caption>{block.caption}</caption>
              <thead>
                <tr>
                  {block.head.map((cell, index) => (
                    <th scope="col" key={index}>
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) =>
                      index === 0 ? (
                        <th scope="row" key={index}>
                          {cell}
                        </th>
                      ) : (
                        <td key={index}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? (
            <figcaption>
              <InlineText text={block.note} />
            </figcaption>
          ) : null}
        </figure>
      );
    case "figure":
      return (
        <figure className="bp-figure">
          {/* Plain <img> with its real size: pictures of posts are small SVG or WebP files in /public. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" />
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
        </figure>
      );
    case "calculator":
      return <CalculatorCard post={post} />;
  }
}

export default function ArticleBlocks({ blocks, post }: { blocks: Block[]; post: Post }) {
  return blocks.map((block, index) => <BlockView key={index} block={block} post={post} />);
}
