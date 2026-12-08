import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { calculateTax, currency } from "@/lib/tax";

const monthly = 200_000;
const example = calculateTax({ income: monthly * 12, year: "2026" });

const steps = [
  {
    step: "01",
    title: "Find your annual taxable salary",
    text: "Multiply your monthly gross salary by 12 and add any bonus paid in the same fiscal year (1 July to 30 June).",
  },
  {
    step: "02",
    title: "Apply the salaried slabs",
    text: "Each rate applies only to the income inside its band. Add the tax of every band you reach to get the annual tax.",
  },
  {
    step: "03",
    title: "Work out monthly tax and take-home",
    text: "Divide the annual tax by 12 for the monthly tax. Salary minus tax is your take-home pay before other deductions.",
  },
];

/** Home: the method behind the calculator, with one example computed by the same engine. */
export default function HomeMethodSection() {
  return (
    <section className="fx-section" id="how-to-calculate" aria-labelledby="how-to-calculate-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader
          eyebrow="CALCULATION METHOD"
          title="How to calculate income tax on salary in Pakistan"
          titleId="how-to-calculate-title"
          lead="The calculator uses the progressive salaried schedule applied under FBR rules. These are the three steps."
        />
        <div className="calc-method-grid">
          {steps.map((item) => (
            <div className="calc-method-card" key={item.step}>
              <div>
                <span className="calc-method-step" aria-label={`Step ${item.step}`}>
                  {item.step}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        <p className="fx-lead">
          Example for FY 2026–27: {currency(monthly)} a month is {currency(example.income)} a year. The annual tax is{" "}
          {currency(example.tax)}, which is {currency(example.tax / 12)} a month.{" "}
          <Link className="fx-text-link" href="/tax-guides/income-tax-slabs">
            See the slab-by-slab working
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
