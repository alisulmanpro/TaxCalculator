import { Icon, type IconName } from "@/app/components/info/icons";
import SectionHeader from "./SectionHeader";

const inputs: { icon: IconName; tone: string; title: string; text: string }[] = [
  {
    icon: "gift",
    tone: "bonus",
    title: "Annual Bonus",
    text: "Include a taxable annual bonus to understand its potential effect on your total yearly salary tax.",
  },
  {
    icon: "receipt",
    tone: "deductions",
    title: "Monthly Deductions",
    text: "Enter the monthly deductions supported by the calculator to calculate the relevant salary estimate.",
  },
  {
    icon: "fileCheck",
    tone: "withheld",
    title: "Tax Already Withheld",
    text: "Add income tax already deducted or paid during the year to help estimate any remaining tax liability.",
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
            lead="A salary tax estimate can involve more than your regular monthly salary. Changes in earnings, bonuses and tax already deducted during the year can affect the final amount of tax payable."
          />
          <p className="fx-lead">
            Find Tax Calculator provides optional inputs to help you account for additional salary information:
          </p>
          <p className="fx-lead">
            By considering these additional inputs, you can get a more informative salary tax estimate than a
            calculation based on monthly gross salary alone.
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
