import type { ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import "./info.css";

export type DocSection = {
  /** Anchor of the heading (unique on the page). Keep it stable: people link to it. */
  id: string;
  title: string;
  /** A shorter name for the contents list, when the heading is long. */
  navTitle?: string;
  /** Shown only when the document is drawn with `icons`. */
  icon?: IconName;
  body: ReactNode;
  /** Draws the section as a dark panel (styles: info.css). Keep it to one section of a page. */
  panel?: boolean;
};

/**
 * A numbered document: a contents list, then the sections. No script is needed, because the list is
 * plain links. Numbers follow the order of `sections`.
 */
export default function LegalDocument({
  sections,
  label,
  numbered = true,
  icons = false,
  tocExtra = [],
  aside,
  intro,
}: {
  sections: DocSection[];
  label: string;
  /** Set to false for sections that are not a sequence (for example one table per year). */
  numbered?: boolean;
  /** With `numbered={false}`: mark each section and its contents link with the section's icon. */
  icons?: boolean;
  /** Further contents links, to parts of the page outside the document. */
  tocExtra?: { href: string; title: string; icon: IconName }[];
  /** A box under the contents list, shown beside the document on wide screens only. */
  aside?: ReactNode;
  /** Shown at the top of the document, before the first section (a blog post's quick answer). Not in the contents list. */
  intro?: ReactNode;
}) {
  const contents = (
    <nav className="ft-toc" aria-label={`${label} contents`}>
      <p className="ft-toc-title">On this page</p>
      <ol>
        {sections.map((section, index) => (
          <li key={section.id}>
            <a href={`#${section.id}`}>
              {numbered ? <span className="ft-toc-num">{index + 1}</span> : null}
              {!numbered && icons && section.icon ? (
                <span className="ft-toc-icon">
                  <Icon name={section.icon} size={15} />
                </span>
              ) : null}
              <span>{section.navTitle ?? section.title}</span>
            </a>
          </li>
        ))}
        {tocExtra.map((item) => (
          <li key={item.href}>
            <a href={item.href}>
              <span className="ft-toc-icon">
                <Icon name={item.icon} size={15} />
              </span>
              <span>{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );

  return (
    <div className="ft-wrap ft-doc">
      {aside ? (
        <div className="ft-side">
          {contents}
          <div className="ft-side-extra">{aside}</div>
        </div>
      ) : (
        contents
      )}

      <article className="ft-sheet" aria-label={label}>
        {intro ? <div className="ft-section ft-intro" data-plain="">{intro}</div> : null}
        {sections.map((section, index) => {
          const icon = !numbered && icons ? section.icon : undefined;
          return (
            <section
              className={section.panel ? "ft-section dk-panel" : "ft-section"}
              data-plain={numbered || icon ? undefined : ""}
              key={section.id}
            >
              {numbered || icon ? (
                <span className="ft-badge" aria-hidden="true">
                  {icon ? <Icon name={icon} size={17} /> : index + 1}
                </span>
              ) : null}
              <div>
                <h2 id={section.id}>{section.title}</h2>
                <div className="ft-prose">{section.body}</div>
              </div>
            </section>
          );
        })}
      </article>
    </div>
  );
}
