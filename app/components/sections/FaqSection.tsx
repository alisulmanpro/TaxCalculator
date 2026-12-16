"use client";

import Link from "next/link";
import type { Faq } from "@/lib/faqs";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

export interface FaqSectionProps {
  badge?: string;
  title?: string;
  lead?: string;
  faqs: Faq[];
  /** Show only this many questions until "Show more" is pressed. The rest stay in the page for search engines. */
  initialCount?: number;
}

/**
 * FAQ accordion section built with accessible semantic buttons and headings (H3),
 * single-open accordion behavior, smooth CSS-driven expand/collapse transitions,
 * and clear + / − state indicator aligned to the right.
 */
export default function FaqSection({
  badge = "Got questions?",
  title = "Frequently Asked Questions",
  lead = "Clear answers about Pakistan income tax and how the calculator works.",
  faqs,
  initialCount = faqs.length,
}: FaqSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = Math.max(0, faqs.length - initialCount);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="fx-section" id="faqs" aria-labelledby="faq-title">
      <div className="fx-wrap fx-split scroll-reveal">
        <SectionHeader eyebrow={badge} title={title} titleId="faq-title" lead={lead} />

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                key={faq.q}
                hidden={!showAll && index >= initialCount}
              >
                <h3 className="faq-question-heading">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="faq-question-text">{faq.q}</span>
                    <span className="faq-icon-wrapper" aria-hidden="true">
                      <svg
                        className="faq-icon-svg"
                        width="18"
                        height="18"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Horizontal line (remains visible for both + and -) */}
                        <path
                          d="M4.5 10H15.5"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        {/* Vertical line (scales and rotates away when open to form -) */}
                        <path
                          d="M10 4.5V15.5"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          className="faq-icon-vert"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`faq-panel ${isOpen ? "faq-panel-open" : ""}`}
                >
                  <div className="faq-panel-inner">
                    <p className="faq-answer-text">
                      {faq.a}
                      {faq.more ? (
                        <>
                          {" "}
                          <Link className="fx-text-link" href={faq.more.href}>
                            {faq.more.label}
                          </Link>
                        </>
                      ) : null}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          {hiddenCount > 0 && (
            <button type="button" className="faq-more" aria-expanded={showAll} onClick={() => setShowAll((all) => !all)}>
              {showAll ? "Show fewer questions" : `Show more questions (${hiddenCount})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
