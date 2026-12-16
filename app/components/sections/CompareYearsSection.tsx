import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { pages } from "@/lib/site";

/** Home: why the fiscal year matters, with the link to the Multi-Year Calculator. */
export default function CompareYearsSection() {
  return (
    <section className="fx-section" id="compare-years" aria-labelledby="compare-years-title">
      <div className="fx-wrap fx-stack compare-years scroll-reveal">
        <SectionHeader title="Compare Salary Tax Across Different Tax Years" titleId="compare-years-title" />
        <p className="fx-lead">
          Income tax rates and salary tax slabs can change from one fiscal year to another. A salary that results in a
          particular tax liability in one year may have a different tax outcome in another year.
        </p>
        <p className="fx-lead">
          Use our Multi-Year Income Tax Calculator to compare salary tax across available fiscal years. This helps you
          understand how changes in FBR tax slabs affect your annual tax liability and take-home salary.
        </p>
        <p className="fx-lead">
          Whether you are reviewing an earlier tax year or comparing your current and previous salary tax estimates,
          selecting the correct fiscal year is essential for an accurate calculation.
        </p>
        <p className="fx-lead">
          <Link className="fx-text-link" href={pages.multiYear.path}>
            Explore the Multi-Year Income Tax Calculator
          </Link>{" "}
          to compare your salary tax across different years.
        </p>
      </div>
    </section>
  );
}
