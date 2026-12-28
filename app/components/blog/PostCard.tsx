// One article card (styles: blog.css). Used by the search list on /blog and by "Related articles" under a post.
// No hooks: it renders on the server and inside the search box alike.
import Link from "next/link";
import { highlight } from "@/lib/blog";
import "./blog.css";

export type CardItem = {
  href: string;
  title: string;
  /** The small label above the title: the post's tag, or "Tax guide". */
  tag: string;
  /** YYYY-MM-DD */
  date?: string;
  readMinutes?: number;
  /** Shown instead of the date and reading time (cards of pages that are not posts). */
  meta?: string;
  image?: string;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-11-25" -> "25 November 2026" (done by hand so the server and the browser always print the same). */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : iso;
}

/** Picture of an article that has none of its own: a pay slip. */
function DefaultThumb() {
  return (
    <svg viewBox="0 0 96 54" aria-hidden="true" focusable="false">
      <rect width="96" height="54" fill="#d3eee0" />
      <rect x="30" y="7" width="40" height="41" rx="4" fill="#fff" />
      <rect x="35" y="12" width="20" height="4" rx="2" fill="#0f5c45" />
      <rect x="35" y="20" width="30" height="3" rx="1.5" fill="#c4dbce" />
      <rect x="35" y="26" width="24" height="3" rx="1.5" fill="#c4dbce" />
      <rect x="35" y="36" width="18" height="6" rx="3" fill="#f28c28" />
      <circle cx="73" cy="38" r="9" fill="none" stroke="#2fbf8a" strokeWidth="4" />
      <ellipse cx="20" cy="41" rx="10" ry="4" fill="#ffb259" />
      <ellipse cx="20" cy="36" rx="10" ry="4" fill="#d9761a" />
    </svg>
  );
}

function Highlighted({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, index) =>
    part.match ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>,
  );
}

export default function PostCard({ post, query = "" }: { post: CardItem; query?: string }) {
  return (
    <li>
      <Link href={post.href} className="bl-item">
        <span className="bl-thumb" aria-hidden="true">
          {/* Plain <img>: a small fixed-size picture from /public. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {post.image ? <img src={post.image} alt="" width={96} height={54} loading="lazy" /> : <DefaultThumb />}
        </span>
        <span className="bl-body">
          <span className="bl-label">
            <Highlighted text={post.tag} query={query} />
          </span>
          <span className="bl-title">
            <Highlighted text={post.title} query={query} />
          </span>
          <span className="bl-meta">
            {post.date ? (
              <>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.readMinutes ? <> · {post.readMinutes} min read</> : null}
              </>
            ) : (
              post.meta
            )}
          </span>
        </span>
      </Link>
    </li>
  );
}
