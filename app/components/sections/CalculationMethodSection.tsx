import { Icon } from "@/app/components/info/icons";
import SectionHeader from "./SectionHeader";

export const calculationSteps = [
  {
    step: "01",
    title: "Enter Your Salary",
    text: "Enter your monthly salary. To compare tax years fairly, use the same amount for each.",
  },
  {
    step: "02",
    title: "Select the Tax Years",
    text: "Set each period's start and end dates to the fiscal years you want to compare, such as FY 2024-25, FY 2025-26 and FY 2026-27.",
  },
  {
    step: "03",
    title: "Apply the Relevant FBR Tax Slabs",
    text: "The calculator applies each tax year&apos;s own salary income tax rates. It does not use today&apos;s rates for older years.",
  },
  {
    step: "04",
    title: "Review the Comparison",
    text: "Compare the tax and other results to see how your estimated salary tax changes between years.",
  },
];

export default function CalculationMethodSection() {
  return (
    <section className="fx-section" id="calculation-method" aria-labelledby="calc-method-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader
          eyebrow="CALCULATION METHOD"
          icon={<Icon name="calculator" size={16} />}
          title="How Does the Multi-Year Salary Tax Calculator Work?"
          titleId="calc-method-title"
          lead={
            <>
              Pakistan&apos;s tax year runs from 1 July to 30 June. If your salary changes or you start a new job, your income may fall in more than one fiscal year.
              Here is how the calculator handles it.
            </>
          }
        />

        <div className="calc-method-grid is-four">
          {calculationSteps.map((item) => (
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
      </div>
    </section>
  );
}
