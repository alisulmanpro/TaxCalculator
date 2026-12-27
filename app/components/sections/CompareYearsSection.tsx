import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { pages } from "@/lib/site";

/** Home: why the fiscal year matters, with the link to the Multi-Year Calculator. */
export default function CompareYearsSection() {
  return (
    <section className="fx-section" id="compare-years" aria-labelledby="compare-years-title">
      <div className="fx-wrap compare-years scroll-reveal">
        <SectionHeader title="Compare Salary Tax Across Different Tax Years" titleId="compare-years-title" />
        <p className="fx-lead">
          Income tax rates and salary tax slabs can change every fiscal year, so the same salary can carry a
          different tax liability in another year.
        </p>
        <p className="fx-lead">
          Use our Multi-Year Income Tax Calculator to compare salary tax across the fiscal years it covers. You will see how changes in FBR tax slabs
          move your annual tax liability and take-home salary.
        </p>
        <p className="fx-lead">
          Checking an earlier tax year, or comparing it with this one? Choose the right fiscal year, or the
          result will be wrong.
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
