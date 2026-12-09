import { Icon, type IconName } from "@/app/components/info/icons";
import HeroArt from "./HeroArt";
import { pages, site } from "@/lib/site";
import { FISCAL_YEARS, type FiscalYear } from "@/lib/tax";

/** "2026" → "2026–27" */
const shortYear = (year: FiscalYear) => `${year}–${String(Number(year) + 1).slice(-2)}`;

const points: { icon: IconName; label: string }[] = [
  { icon: "zap", label: "Free to use" },
  { icon: "userCheck", label: "No sign-up" },
  { icon: "lock", label: "Private calculations" },
];

/** Home page hero: heading and short points on the left, illustration and current fiscal year card on the right. */
export default function HomeHeroIntro() {
  const newest = FISCAL_YEARS[0];
  const oldest = FISCAL_YEARS[FISCAL_YEARS.length - 1];
  // The year at the end of the H1 is coloured; the heading text itself stays as written in lib/site.ts.
  const [, heading = pages.home.h1, year] = pages.home.h1.match(/^(.*) (\d{4}-\d{2})$/) ?? [];

  return (
    <section className="fx-hero fx-home-hero hero-surface" aria-labelledby="page-title">
      <div className="fx-wrap fx-hero-grid">
        <div>
          <p className="fx-home-badge">FY 2026–27 · Tax Year 2027</p>
          <h1 id="page-title">
            {heading}
            {year ? <> <span className="fx-hero-accent">{year}</span></> : null}
          </h1>
          <p className="fx-hero-lead">{pages.home.lead}</p>
          <ul className="fx-home-points">
            {points.map(({ icon, label }) => (
              <li key={label}>
                <span className="fx-point-icon">
                  <Icon name={icon} size={16} />
                </span>
                {label}
              </li>
            ))}
          </ul>
          {/* Typed by hand in lib/site.ts when the rates are checked; never generated. */}
          <p className="fx-home-updated">
            <span className="fx-point-icon">
              <Icon name="calendar" size={16} />
            </span>
            Last updated: {site.taxRatesLastUpdated}
          </p>
        </div>
        <div className="fx-hero-visual">
          <HeroArt />
          <div className="fx-year-card">
            <p className="fx-year-label">Current fiscal year</p>
            <p className="fx-year-value">{shortYear(newest)}</p>
            <p className="fx-year-title">Salary tax, made simple.</p>
            <p className="fx-year-note">
              Compare fiscal years from <span>{shortYear(oldest)}</span> onwards.
            </p>
            <a className="fx-year-link" href="#tax-slabs">
              Explore tax slabs below <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
