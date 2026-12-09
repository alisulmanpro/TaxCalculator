import type { salaryExamples } from "@/lib/examples";
import { currency } from "@/lib/tax";

const rupees = (value: number) => currency(Math.round(value));

/**
 * One worked salary: the salary and its effective rate, tax a month and a year, how each slab adds to it,
 * and the take-home pay. Every figure comes from lib/examples.ts (the calculator's own code).
 */
export default function SalaryExampleCard({
  example,
  title,
}: {
  example: (typeof salaryExamples)[number];
  title: string;
}) {
  const rate = `${example.effectiveRate.toFixed(2)}%`;
  return (
    <article className="fx-pay-card fx-rise">
      <h3>{title}</h3>

      <dl className="fx-pay-head">
        <div>
          <dt>Monthly gross salary</dt>
          <dd>{rupees(example.monthly)}</dd>
        </div>
        <div>
          <dt>Effective tax rate</dt>
          <dd>{rate}</dd>
        </div>
      </dl>
      {/* The tax share of the salary, drawn to scale. The percentage above says the same in words. */}
      <div className="fx-pay-bar" aria-hidden="true">
        <span style={{ width: `${example.effectiveRate}%` }} />
      </div>

      <dl className="fx-pay-totals">
        <div>
          <dt>Tax a month</dt>
          <dd>{rupees(example.taxMonthly)}</dd>
        </div>
        <div>
          <dt>Tax for the year</dt>
          <dd>{rupees(example.taxYearly)}</dd>
        </div>
      </dl>

      <p className="fx-pay-label">How each slab adds up (yearly)</p>
      <ul className="fx-pay-slabs">
        {example.slabs.map((slab, index) => (
          <li key={slab.rate}>
            <span className="fx-pay-rate">{slab.rate}%</span>
            <span>
              {index === 0 ? "First" : "Next"} {rupees(slab.income)}
            </span>
            <strong>{rupees(slab.tax)}</strong>
          </li>
        ))}
      </ul>

      <p className="fx-pay-home">
        Take-home salary is <strong>{rupees(example.takeHomeMonthly)}</strong> a month, or{" "}
        {rupees(example.takeHomeYearly)} a year.
      </p>
    </article>
  );
}
