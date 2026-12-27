import { Icon, type IconName } from "@/app/components/info/icons";
import SectionHeader from "./SectionHeader";

const inputs: { icon: IconName; tone: string; title: string; text: string }[] = [
  {
    icon: "gift",
    tone: "bonus",
    title: "Annual Bonus",
    text: "Add a taxable annual bonus to see how it changes your yearly salary tax.",
  },
  {
    icon: "receipt",
    tone: "deductions",
    title: "Monthly Deductions",
    text: "Enter monthly deductions, such as provident fund, to see your take-home salary after them.",
  },
  {
    icon: "fileCheck",
    tone: "withheld",
    title: "Tax Already Withheld",
    text: "Add income tax already deducted or paid this year to see how much is still left to pay.",
  },
];

/** Home: the optional calculator inputs, after the slab table. Text on the left, the three inputs on the right. */
export default function CalculationIncludesSection() {
  return (
    <section className="fx-section" id="calculation-includes" aria-labelledby="calculation-includes-title">
      <div className="fx-wrap includes-split scroll-reveal">
        <div className="method-text">
          <SectionHeader
            title="What Does Your Salary Tax Calculation Include?"
            titleId="calculation-includes-title"
            lead="Your monthly salary is not the only thing that counts. A pay change, a bonus or tax already deducted during the year can change the tax you still have to pay."
          />
          <p className="fx-lead">
            Find Tax Calculator has optional fields for these details:
          </p>
          <p className="fx-lead">
            Filling them in gives you a closer salary tax estimate than your gross monthly salary alone.
          </p>
        </div>
        <ul className="includes-list">
          {inputs.map((item) => (
            <li className="includes-item" key={item.title}>
              <span className="includes-icon" data-tone={item.tone}>
                <Icon name={item.icon} size={26} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
