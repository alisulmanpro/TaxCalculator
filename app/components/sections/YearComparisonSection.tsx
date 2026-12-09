import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { yearComparison } from "@/lib/examples";
import { currency } from "@/lib/tax";

/** Multi-year page: the same salaries under the two latest fiscal years. */
export default function YearComparisonSection() {
  return (
    <section className="fx-section" id="year-comparison" aria-labelledby="year-comparison-title">
      <div className="fx-wrap scroll-reveal">
        <div className="dk-panel fx-panel fx-panel-compare fx-stack">
          <SectionHeader
            eyebrow="COMPARE TAX YEARS"
            title="Salary tax comparison: 2025-26 vs 2026-27"
            titleId="year-comparison-title"
            lead="Annual income tax on the same monthly salary in Tax Year 2026 and Tax Year 2027, with no bonus or deductions."
          />
          <div>
            <div className="tax-table-wrap">
              <table className="tax-data-table tax-data-table-common">
                <caption className="sr-only">Annual salary tax in FY 2025-26 and FY 2026-27</caption>
                <thead>
                  <tr>
                    <th scope="col">Monthly salary</th>
                    <th scope="col">Annual tax 2025–26</th>
                    <th scope="col">Annual tax 2026–27</th>
                    <th scope="col" className="col-key">
                      Less tax in 2026–27
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {yearComparison.map((row) => (
                    <tr key={row.monthly}>
                      <td className="cell-num">{currency(row.monthly)}</td>
                      <td>{currency(row.previous)}</td>
                      <td>{currency(row.current)}</td>
                      <td className="cell-takehome-amt">{currency(row.saving)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="tax-table-footnote">
              To compare your own salary, add one period for each year in the calculator above. It covers FY 2024–25 to
              2026–27. See <Link href="/income-tax-slabs#what-changed">how the slabs changed</Link>, or use the{" "}
              <Link href="/">salary tax calculator</Link> for a single year back to 2020–21.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
