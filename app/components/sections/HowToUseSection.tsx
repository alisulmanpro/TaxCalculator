import SectionHeader from "./SectionHeader";

const steps = [
  {
    title: "Select Your Tax Year",
    text: "Choose the financial year for which you want to calculate your salary income tax. For current calculations, select FY 2026–27 (Tax Year 2027).",
  },
  {
    title: "Enter Your Monthly Salary",
    text: "Enter your gross monthly salary in Pakistani Rupees (PKR). You can also provide your annual bonus, monthly deductions and tax already paid in the optional fields.",
  },
  {
    title: "Calculate Your Salary Tax",
    text: "Click Calculate Tax to view your estimated monthly income tax, yearly tax liability and take-home salary after tax.",
  },
  {
    title: "Review Your Results",
    text: "Use the results to understand your salary after tax and compare calculations for different fiscal years.",
  },
];

/** Home: four short steps directly under the calculator. */
export default function HowToUseSection() {
  return (
    <section className="fx-section fx-howto" id="how-to-use" aria-labelledby="how-to-use-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader title="How to Use the Pakistan Salary Tax Calculator" titleId="how-to-use-title" />
        <ol className="howto-grid">
          {steps.map((item, index) => (
            <li className="calc-method-card" key={item.title}>
              <span className="calc-method-step" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
