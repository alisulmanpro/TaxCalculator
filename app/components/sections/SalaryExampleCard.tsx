import type { salaryExamples } from "@/lib/examples";
import { currency } from "@/lib/tax";
import { shareLevel, slabLevel } from "@/lib/tax-level";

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
  const level = shareLevel(example.effectiveRate);
  const tone = `lvl lvl-${level}`;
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
          <dd>
            <span className={tone}>{rate}</span>
          </dd>
        </div>
      </dl>
      {/* The tax share of the salary, drawn to scale. The percentage above says the same in words. */}
      <div className="fx-pay-bar" aria-hidden="true">
        <span className={`lvl-bar-${level}`} style={{ width: `${example.effectiveRate}%` }} />
      </div>

      <dl className="fx-pay-totals">
        <div>
          <dt>Tax a month</dt>
          <dd>
            <span className={tone}>{rupees(example.taxMonthly)}</span>
          </dd>
        </div>
        <div>
          <dt>Tax for the year</dt>
          <dd>
            <span className={tone}>{rupees(example.taxYearly)}</span>
          </dd>
        </div>
      </dl>

      <p className="fx-pay-label">How each slab adds up (yearly)</p>
      <ul className="fx-pay-slabs">
        {example.slabs.map((slab, index) => (
          <li key={slab.rate}>
            <span className={`fx-pay-rate lvl-${slabLevel(slab.rate)}`}>{slab.rate}%</span>
            <span>
              {index === 0 ? "First" : "Next"} {rupees(slab.income)}
            </span>
            <strong>
              <span className={`lvl lvl-${slabLevel(slab.rate)}`}>{rupees(slab.tax)}</span>
            </strong>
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
