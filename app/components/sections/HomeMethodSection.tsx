import Link from "next/link";
import LevelLegend from "./LevelLegend";
import SectionHeader from "./SectionHeader";
import { salaryExamples } from "@/lib/examples";
import { currency } from "@/lib/tax";
import { shareLevel, slabLevel } from "@/lib/tax-level";

// The figures come from the calculator's own code (lib/examples.ts), so the text cannot drift from it.
const example = salaryExamples.find((item) => item.monthly === 150_000)!;

// Salary amounts are blue; tax amounts are coloured by how heavy the tax is.
const taxLevel = shareLevel(example.effectiveRate);

const rows: { label: string; value: number; tone: string; total?: boolean }[] = [
  { label: "Monthly gross salary", value: example.monthly, tone: "info" },
  { label: "Annual salary", value: example.monthly * 12, tone: "info" },
  ...example.slabs.map((slab, index) => ({
    label: `${index === 0 ? "First" : index === example.slabs.length - 1 ? "Remaining" : "Next"} ${currency(slab.income)} at ${slab.rate}%`,
    value: slab.tax,
    tone: slabLevel(slab.rate),
  })),
  { label: "Total annual income tax", value: example.taxYearly, tone: taxLevel, total: true },
  { label: "Average monthly income tax", value: example.taxMonthly, tone: taxLevel },
  { label: "Monthly take-home salary", value: example.takeHomeMonthly, tone: "info", total: true },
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
            Income tax on salary in Pakistan is calculated using the annual taxable income slabs of the tax year
            you choose. Pakistan has a progressive tax system: there is no single rate on your whole salary, and
            each part of your taxable income has its own rate.
          </p>
          <p className="fx-lead">
            To estimate your annual salary tax, we turn your monthly salary into yearly income and add any
            taxable bonus. Then the FBR salary tax slabs are applied to that taxable income.
          </p>
          <p className="fx-lead">
            The calculator then shows your average monthly tax and your estimated take-home salary.
          </p>
          <p className="fx-lead">
            Your employer may deduct a different amount because of bonuses, salary changes during the year,
            allowances, tax already deducted and other adjustments.
          </p>
          <p className="fx-lead">
            <Link className="fx-text-link" href="/tax-guides/income-tax-slabs">
              See how progressive slabs work
            </Link>
          </p>
        </div>

        <div className="method-example">
          <h3>Example – Tax on Rs. 150,000 Monthly Salary</h3>
          <p>FY 2026–27. An example for salary income, with no other income or adjustments.</p>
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
                  <td>
                    <span className={`lvl lvl-${row.tone}`}>{currency(row.value)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <LevelLegend />
        </div>
      </div>
    </section>
  );
}
