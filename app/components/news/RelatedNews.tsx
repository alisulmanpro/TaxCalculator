import Link from "next/link";
import { newsFor } from "@/lib/news";
import { pages } from "@/lib/site";
import NewsDate from "./NewsDate";
import "./news.css";

/*
 * "Tax news on this topic" on a guide or reference page: links back to the items of /tax-news that point to it.
 * Nothing is shown for a page without such an item.
 */
export default function RelatedNews({ path, panel = false }: { path: string; panel?: boolean }) {
  const items = newsFor(path).slice(0, 3);
  if (items.length === 0) return null;
  return (
    <section className="ft-band nw-related" aria-labelledby="related-news">
      <div className="ft-wrap">
        <div className={panel ? "dk-panel nw-related-panel" : undefined}>
          <div className="ft-band-head">
            <h2 id="related-news">Tax news on this topic</h2>
          </div>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <Link href={`${pages.news.path}#${item.id}`}>
                  <NewsDate iso={item.date} />
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p>
            <Link href={pages.news.path}>All Pakistan tax news</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
