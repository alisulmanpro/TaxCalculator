"use client";

import { useState } from "react";
import Link from "next/link";
import { SearchIcon } from "@/app/components/sitemap/icons";
import { blogPosts, blogTags, highlight, searchPosts, type BlogPost, type BlogTag } from "@/lib/blog";
import "./blog.css";

const PAGE_SIZE = 20; // two columns of ten rows

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** "2026-11-25" -> "25 November 2026" (done by hand so the server and the browser always print the same). */
function formatDate(iso: string) {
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

function Card({ post, query }: { post: BlogPost; query: string }) {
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
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
          </span>
        </span>
      </Link>
    </li>
  );
}

/** The article list under the hero: heading, tag buttons, search box, then cards in two columns. */
export default function BlogList({ posts = blogPosts }: { posts?: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<BlogTag | null>(null);
  const [limit, setLimit] = useState(PAGE_SIZE);

  const text = query.trim();
  const results = searchPosts(posts, text, tag);
  const count = results.length;
  const options: (BlogTag | null)[] = [null, ...blogTags];

  return (
    <section className="bl-results" aria-labelledby="articles-title">
      <div className="bl-wrap">
        <h2 id="articles-title">All articles</h2>

        <ul className="bl-tags" aria-label="Filter articles by tag">
          {options.map((option) => (
            <li key={option ?? "All"}>
              <button
                type="button"
                className="bl-tag"
                aria-pressed={tag === option}
                onClick={() => {
                  setTag(option);
                  setLimit(PAGE_SIZE);
                }}
              >
                {option ?? "All"}
              </button>
            </li>
          ))}
        </ul>

        <div role="search" className="bl-search">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <SearchIcon />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(PAGE_SIZE);
            }}
            placeholder="Search articles by title, category or tag"
            autoComplete="off"
          />
          {query ? (
            <button type="button" className="bl-clear" aria-label="Clear search" onClick={() => setQuery("")}>
              ×
            </button>
          ) : null}
        </div>

        <p className="bl-status" role="status">
          {text ? (
            <>
              <span>{`${count} ${count === 1 ? "article matches" : "articles match"}`}</span>{" "}
              <bdi data-no-translate>“{text}”</bdi>
            </>
          ) : null}
        </p>

        {count ? (
          <>
            <ul className="bl-grid">
              {results.slice(0, limit).map((post) => (
                <Card key={post.href} post={post} query={text} />
              ))}
            </ul>
            {count > limit ? (
              <button type="button" className="bl-more" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
                Show more articles
              </button>
            ) : null}
          </>
        ) : (
          <p className="bl-empty">
            {posts.length ? "No article matches. Try another word or tag." : "No articles yet. New ones will show up here."}
          </p>
        )}
      </div>
    </section>
  );
}
