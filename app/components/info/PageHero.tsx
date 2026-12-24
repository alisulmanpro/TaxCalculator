import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import PageArt, { type ArtName } from "./PageArt";
import "./page-hero.css";

export type Crumb = {
  label: string;
  /** Leave out for the current page (the last crumb). */
  href?: string;
};

export type PageHeroProps = {
  /** Short label in the pill above the title. */
  eyebrow: string;
  /** The page's H1. */
  title: string;
  description: string;
  /** A small byline under the description (used by the filing guide: date, reading time, author). */
  meta?: { id: string; icon: IconName; label: ReactNode }[];
  /** Left out on the 404 page. */
  breadcrumbs?: Crumb[];
  /** Buttons or links under the description. Use the classes "ph-button" and "ph-button ph-button-ghost". */
  actions?: ReactNode;
  /** A disclaimer in a red box under the buttons (used by the filing and deductions guides). */
  warning?: ReactNode;
  /** Short facts listed under the description. */
  features?: { icon: IconName; label: string }[];
  /** The page's own illustration (PageArt.tsx), shown beside the text. */
  art?: ArtName;
};

/**
 * The introduction shared by the information pages, in the design of the home page hero: dark green background
 * with a faint grid, white text and the page's own illustration. Server-rendered, CSS and inline SVG only.
 */
export default function PageHero({ eyebrow, title, description, breadcrumbs, meta, actions, warning, features, art }: PageHeroProps) {
  return (
    <section className="ph hero-surface" aria-labelledby="page-title">
      <div className="ph-wrap">
        {breadcrumbs?.length ? (
          <nav className="ph-crumbs" aria-label="Breadcrumb">
            <ol>
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.label}>
                  {crumb.href ? (
                    <Link href={crumb.href}>
                      {index === 0 ? <Icon name="home" size={15} /> : null}
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="ph-grid" data-art={art ? "" : undefined}>
          <div>
            <p className="ph-eyebrow">{eyebrow}</p>
            <h1 id="page-title">{title}</h1>
            <p className="ph-description">{description}</p>

            {meta?.length ? (
              <ul className="ph-meta">
                {meta.map((item) => (
                  <li key={item.id}>
                    <Icon name={item.icon} size={15} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {actions ? <div className="ph-actions">{actions}</div> : null}

            {warning ? (
              <div className="ph-warning" role="note">
                <Icon name="alert" size={20} />
                <p>{warning}</p>
              </div>
            ) : null}

            {features?.length ? (
              <ul className="ph-facts">
                {features.map((feature) => (
                  <li key={feature.label}>
                    <span className="ph-fact-icon">
                      <Icon name={feature.icon} size={16} />
                    </span>
                    {feature.label}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {art ? <PageArt name={art} /> : null}
        </div>
      </div>
    </section>
  );
}
