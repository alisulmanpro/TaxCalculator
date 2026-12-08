import SectionHeader from "./SectionHeader";
import { salaryScenarios } from "@/lib/examples";
import { currency } from "@/lib/tax";

/** Multi-year page: increment, job change and mid-year joining, computed by the multi-year engine. */
export default function SalaryScenariosSection() {
  return (
    <section className="fx-section" id="salary-changes" aria-labelledby="salary-changes-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader
          eyebrow="SALARY CHANGES"
          title="Tax after a salary increment, job change or mid-year joining"
          titleId="salary-changes-title"
          lead="Three examples for FY 2026–27. All salary received inside one fiscal year is added together before the slabs apply."
        />
        <div className="calc-method-grid">
          {salaryScenarios.map((item) => (
            <div className="calc-method-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.story}</p>
              <p>
                Salary in the year: <strong>{currency(item.gross)}</strong>
                <br />
                Estimated income tax: <strong>{currency(item.tax)}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
