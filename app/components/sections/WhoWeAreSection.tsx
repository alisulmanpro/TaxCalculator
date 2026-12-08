import SectionHeader from "./SectionHeader";
import { Icon, type IconName } from "@/app/components/info/icons";

/** Each point describes something the calculators already do. */
const points: { icon: IconName; text: string }[] = [
  { icon: "wallet", text: "Understand your salary income tax." },
  { icon: "table", text: "Explore Pakistan income tax slabs." },
  { icon: "calculator", text: "Estimate your take-home salary." },
  { icon: "calendarRange", text: "Compare tax calculations across financial years." },
];

/** Short introduction on the home page, between the calculator directory and the official resources. */
export default function WhoWeAreSection() {
  return (
    <section className="fx-section" id="who-we-are" aria-labelledby="who-we-are-title">
      <div className="fx-wrap scroll-reveal">
        <div className="who-card">
          <div className="who-intro">
            <SectionHeader
              eyebrow="WHO WE ARE"
              title="Making Pakistan Income Tax Easier to Understand"
              titleId="who-we-are-title"
              lead="FindTaxCalculator is a free online tool for salaried people in Pakistan. Enter your salary to estimate your income tax and take-home pay, and see the tax slabs behind the figures."
            />
            <a className="who-cta" href="#calculator">
              Calculate your tax
            </a>
          </div>
          <ul className="who-points">
            {points.map(({ icon, text }) => (
              <li key={text}>
                <span className="who-icon">
                  <Icon name={icon} size={22} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
