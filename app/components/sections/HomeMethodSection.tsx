import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { salaryExamples } from "@/lib/examples";
import { currency } from "@/lib/tax";

// The figures come from the calculator's own code (lib/examples.ts), so the text cannot drift from it.
const example = salaryExamples.find((item) => item.monthly === 150_000)!;

const rows: { label: string; value: number; total?: boolean }[] = [
  { label: "Monthly gross salary", value: example.monthly },
  { label: "Annual salary", value: example.monthly * 12 },
  ...example.slabs.map((slab, index) => ({
    label: `${index === 0 ? "First" : index === example.slabs.length - 1 ? "Remaining" : "Next"} ${currency(slab.income)} at ${slab.rate}%`,
    value: slab.tax,
  })),
  { label: "Total annual income tax", value: example.taxYearly, total: true },
  { label: "Average monthly income tax", value: example.taxMonthly },
  { label: "Monthly take-home salary", value: example.takeHomeMonthly, total: true },
];

/** Home: how salary tax is worked out, with one example. */
export default function HomeMethodSection() {
  return (
    <section className="fx-section" id="how-to-calculate" aria-labelledby="how-to-calculate-title">
      <div className="fx-wrap method-split scroll-reveal">
        <div className="method-text">
          <SectionHeader
            eyebrow="CALCULATION METHOD"
            title="How Is Income Tax Calculated on Salary in Pakistan?"
            titleId="how-to-calculate-title"
          />
          <p className="fx-lead">
            Income tax on salary in Pakistan is calculated using the applicable annual taxable income slabs for the
            selected tax year. Instead of applying one tax rate to your entire salary, Pakistan uses a progressive tax
            system in which different portions of taxable income are taxed at different rates.
          </p>
          <p className="fx-lead">
            To estimate your annual salary tax, your monthly salary is converted into annual income. Any applicable
            taxable salary bonus is also considered. The resulting taxable income is then calculated against the
            relevant FBR salary tax slabs.
          </p>
          <p className="fx-lead">
            Once your estimated annual tax is determined, the calculator provides an average monthly tax amount and
            your estimated take-home salary.
          </p>
          <p className="fx-lead">
            The actual amount deducted by an employer may differ because of bonuses, salary changes during the year,
            applicable allowances, previous tax deductions and other adjustments.
          </p>
          <p className="fx-lead">
            <Link className="fx-text-link" href="/tax-guides/income-tax-slabs">
              See how progressive slabs work
            </Link>
          </p>
        </div>

        <div className="method-example">
          <h3>Example – Tax on Rs. 150,000 Monthly Salary</h3>
          <p>FY 2026–27. Illustrative salaried-income calculation. Assumes no additional income or other adjustments.</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Calculation</th>
                <th scope="col">Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className={row.total ? "is-total" : undefined}>
                  <th scope="row">{row.label}</th>
                  <td>{currency(row.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
