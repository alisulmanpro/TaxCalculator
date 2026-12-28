"use client";

import { useState } from "react";
import { SearchIcon } from "@/app/components/sitemap/icons";
import { blogTags, searchPosts, type BlogPost, type BlogTag } from "@/lib/blog";
import PostCard from "./PostCard";
import "./blog.css";

const PAGE_SIZE = 20; // two columns of ten rows

/** The article list under the hero: heading, tag buttons, search box, then cards in two columns. */
export default function BlogList({ posts }: { posts: BlogPost[] }) {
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
                <PostCard key={post.href} post={post} query={text} />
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
