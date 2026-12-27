import type { ReactNode } from "react";
import { Icon } from "@/app/components/info/icons";
import PageArt from "@/app/components/info/PageArt";
import "@/app/components/info/page-hero.css";
import { site } from "@/lib/site";

/**
 * Page intro with the H1, followed by the calculator (children).
 * A page can pass its own `intro` section in place of the standard one (the home page does).
 * The standard one is the multi-year page's: the home hero's design with that page's own illustration.
 */
export default function Hero({
  h1,
  lead,
  intro,
  children,
}: {
  h1?: string;
  lead?: string | string[];
  intro?: ReactNode;
  children: ReactNode;
}) {
  // As on the home page, the last word of the H1 is coloured; the heading text itself stays as written in lib/site.ts.
  const [, heading = h1, accent] = h1?.match(/^(.*) (Pakistan)$/) ?? [];

  return (
    <>
      {intro ?? (
        <section className="fx-hero fx-calc-hero hero-surface" aria-labelledby="page-title">
          <div className="fx-wrap fx-hero-grid">
            <div>
              <p className="fx-home-badge">FY 2024–25 to 2026–27 · Tax Years 2025–2027</p>
              <h1 id="page-title">
                {heading}
                {accent ? <> <span className="fx-hero-accent">{accent}</span></> : null}
              </h1>
              {[lead].flat().map((paragraph) => (
                <p className="fx-hero-lead" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <ul className="fx-home-points fx-calc-points">
                <li>
                  <span className="fx-point-icon">
                    <Icon name="check" size={16} />
                  </span>
                  Updated for FY 2026–2027 (Tax Year 2027) FBR tax slabs
                </li>
                <li>
                  <span className="fx-point-icon">
                    <Icon name="lock" size={16} />
                  </span>
                  Free · Private · Runs in your browser
                </li>
              </ul>
              <p className="fx-home-updated">
                <span className="fx-point-icon">
                  <Icon name="calendar" size={16} />
                </span>
                Last updated: {site.taxRatesLastUpdated}
              </p>
            </div>
            <PageArt name="multiYear" />
          </div>
        </section>
      )}
      <section className="fx-wrap fx-calc-wrap" id="calculator" aria-label="Income tax calculator">
        {children}
      </section>
    </>
  );
}
