import type { ReactNode } from "react";
import { Icon } from "@/app/components/info/icons";
import { site } from "@/lib/site";

/**
 * Page intro with the H1, followed by the calculator (children).
 * A page can pass its own `intro` section in place of the standard one.
 */
export default function Hero({
  h1,
  lead,
  intro,
  children,
}: {
  h1?: string;
  lead?: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {intro ?? (
        <section className="fx-hero" aria-labelledby="page-title">
          <div className="fx-wrap fx-hero-grid">
            <div>
              <h1 id="page-title">{h1}</h1>
              <p className="fx-hero-lead">{lead}</p>
            </div>
            <div className="fx-hero-trust">
              <p className="fx-hero-update">Updated for FY 2026–2027 (Tax Year 2027) FBR tax slabs</p>
              <p>Last updated: {site.taxRatesLastUpdated}</p>
              <p className="fx-hero-private">
                <Icon name="lock" size={16} />
                Free · Private · Runs in your browser
              </p>
            </div>
          </div>
        </section>
      )}
      <section className="fx-wrap fx-calc-wrap" id="calculator" aria-label="Income tax calculator">
        {children}
      </section>
    </>
  );
}
