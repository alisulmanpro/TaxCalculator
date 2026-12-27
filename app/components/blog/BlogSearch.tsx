"use client";

import { createContext, useContext, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { PageIcon, SearchIcon } from "@/app/components/sitemap/icons";
import { blogPosts, blogTags, highlight, searchPosts, type BlogTag } from "@/lib/blog";
import "./blog.css";

/*
 * The blog's tags and search (in the hero) and its list of articles (below it) share one state:
 * <BlogProvider> goes around both.
 */
type BlogState = { query: string; setQuery: (query: string) => void; tag: BlogTag | null; setTag: (tag: BlogTag | null) => void };

const BlogContext = createContext<BlogState | null>(null);

function useBlog() {
  const state = useContext(BlogContext);
  if (!state) throw new Error("Blog search parts must be inside <BlogProvider>");
  return state;
}

export function BlogProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<BlogTag | null>(null);
  return <BlogContext.Provider value={{ query, setQuery, tag, setTag }}>{children}</BlogContext.Provider>;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-11-25" -> "25 Nov 2026" (done by hand so the server and the browser always print the same). */
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : iso;
}

const articles = (count: number) => (count === 1 ? "article" : "articles");

/** Tag buttons and the search box. Results change as you type. */
export function BlogControls() {
  const { query, setQuery, tag, setTag } = useBlog();
  const options: (BlogTag | null)[] = [null, ...blogTags];

  // The button (or Enter) only brings the results into view: they are already up to date.
  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    document.getElementById("articles")?.scrollIntoView({ block: "start" });
  };

  return (
    <div className="bl-controls">
      <ul className="bl-tags" aria-label="Filter articles by tag">
        {options.map((option) => (
          <li key={option ?? "All"}>
            <button type="button" className="bl-tag" aria-pressed={tag === option} onClick={() => setTag(option)}>
              {option ?? "All"}
              <span className="bl-count">{searchPosts(blogPosts, "", option).length}</span>
            </button>
          </li>
        ))}
      </ul>

      <form role="search" className="bl-search" onSubmit={onSubmit}>
        <label htmlFor="blog-search" className="sr-only">
          Search articles
        </label>
        <SearchIcon />
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search articles"
          autoComplete="off"
        />
        {query ? (
          <button type="button" className="bl-clear" aria-label="Clear search" onClick={() => setQuery("")}>
            ×
          </button>
        ) : null}
        <button type="submit" className="bl-submit">
          Search
        </button>
      </form>
      <p className="bl-hint">Results update as you type.</p>
    </div>
  );
}

function Highlighted({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, index) =>
    part.match ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>,
  );
}

/** The articles that fit the chosen tag and the search text. */
export function BlogResults() {
  const { query, setQuery, tag } = useBlog();
  const text = query.trim();
  const results = searchPosts(blogPosts, text, tag);
  const count = results.length;

  return (
    <section className="bl-results" id="articles" aria-labelledby="articles-title">
      <div className="bl-wrap">
        <div className="bl-head">
          <h2 id="articles-title" role="status">
            {text
              ? `${count} ${articles(count)} ${count === 1 ? "matches" : "match"} “${text}”`
              : tag
                ? `${tag} articles`
                : "All articles"}
          </h2>
          {text ? (
            <>
              <button type="button" className="bl-reset" onClick={() => setQuery("")}>
                Clear search
              </button>
              <p>Best matches first. Searching titles, summaries and tags.</p>
            </>
          ) : null}
        </div>

        {count ? (
          <ul className="bl-list">
            {results.map((post) => (
              <li key={post.href}>
                <Link href={post.href} className="bl-item">
                  <span className="bl-thumb" aria-hidden="true">
                    {/* Plain <img>: a small fixed-size picture from /public. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {post.image ? <img src={post.image} alt="" width={96} height={72} loading="lazy" /> : <PageIcon />}
                  </span>
                  <span className="bl-body">
                    <span className="bl-label">
                      <Highlighted text={post.tag} query={text} />
                    </span>
                    <span className="bl-title">
                      <Highlighted text={post.title} query={text} />
                    </span>
                    <span className="bl-excerpt">
                      <Highlighted text={post.excerpt} query={text} />
                    </span>
                    <span className="bl-meta">
                      <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readMinutes} min read
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="bl-empty">
            {blogPosts.length ? "No article matches. Try another word or tag." : "No articles yet. New ones will show up here."}
          </p>
        )}
      </div>
    </section>
  );
}
