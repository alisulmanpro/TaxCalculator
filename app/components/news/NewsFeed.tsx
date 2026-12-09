import Link from "next/link";
import { Icon } from "@/app/components/info/icons";
import { ExternalLink } from "@/app/components/info/parts";
import type { NewsCategory, NewsItem } from "@/lib/news";
import { longDate } from "@/lib/site";
import NewsDate from "./NewsDate";
import "./news.css";

/*
 * The list of /tax-news: one card for each item, with a list of the items beside it on wide screens.
 * Server component; the items come from lib/news.ts.
 */

/* The newest item is drawn as a dark panel. */

/** Categories about something the reader may have to act on get the warmer tag. */
const WARM: NewsCategory[] = ["Late returns", "Filing deadline"];

export default function NewsFeed({ items }: { items: NewsItem[] }) {
  return (
    <div className="ft-wrap nw">
      <div className="nw-notice" role="note">
        <Icon name="info" size={22} />
        <p>
          These updates summarise publicly available information in our own words and are not tax advice. For official
          notifications, always check the <ExternalLink href="https://www.fbr.gov.pk/">Federal Board of Revenue (FBR)</ExternalLink>.
          FindTaxCalculator is an independent website and is not part of the FBR.
        </p>
      </div>

      <div className="nw-layout">
        <div className="nw-list">
          {items.map((item, index) => (
            <article
              className={index === 0 ? "nw-item dk-panel" : "nw-item"}
              id={item.id} key={item.id} aria-labelledby={`${item.id}-title`}>
              <NewsDate iso={item.date} />
              <div className="nw-body">
                <p className="nw-tags">
                  <span className="nw-tag" data-tone={WARM.includes(item.category) ? "warm" : undefined}>
                    {item.category}
                  </span>
                  {index === 0 ? <span className="nw-latest">Latest update</span> : null}
                </p>
                <h2 id={`${item.id}-title`}>{item.title}</h2>
                {item.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <p className="nw-source">
                  Source:{" "}
                  {item.sources.map((source, sourceIndex) => (
                    <span key={source.href}>
                      {sourceIndex > 0 ? ", " : null}
                      <ExternalLink href={source.href}>{source.name}</ExternalLink>
                    </span>
                  ))}
                </p>
                <div className="nw-foot">
                  <Link className="nw-more" href={item.related.href}>
                    Read more: {item.related.label}
                  </Link>
                  <ul className="nw-also" aria-label="Also on this topic">
                    {item.more.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <nav className="nw-index" aria-labelledby="nw-index-title">
          <p id="nw-index-title">On this page</p>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>
                  <span>{longDate(item.date)}</span>
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
