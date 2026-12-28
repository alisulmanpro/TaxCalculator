// Worked figures shown in page text. Everything is computed by the same code as the calculators, so the text cannot
// drift from them.
import { calculateTax } from "./tax.ts";
import { calculateSalaryHistory, type SalaryPeriod } from "./salary-history.ts";

/** Monthly salaries people search for ("tax on 150000 salary"). */
export const salaryExamples = [100_000, 150_000, 200_000, 300_000].map((monthly) => {
  const result = calculateTax({ income: monthly * 12, year: "2026" });
  return {
    monthly,
    taxMonthly: result.tax / 12,
    takeHomeMonthly: result.takeHome / 12,
    taxYearly: result.tax,
    takeHomeYearly: result.takeHome,
    /** Tax as a percentage of the whole salary. */
    effectiveRate: result.effective,
    /** The part of the annual salary that falls in each slab it reaches, and the tax on that part. */
    slabs: result.bands.filter((band) => band.income > 0).map(({ income, rate, tax }) => ({ income, rate, tax })),
  };
});

/** The same salary under FY 2025–26 and FY 2026–27 (annual tax, no bonus). */
export const yearComparison = [100_000, 200_000, 300_000, 500_000, 1_000_000].map((monthly) => {
  const previous = calculateTax({ income: monthly * 12, year: "2025" }).tax;
  const current = calculateTax({ income: monthly * 12, year: "2026" }).tax;
  return { monthly, previous, current, saving: previous - current };
});

/** Monthly salary of the step-by-step example on /income-tax-slabs (FY 2026–27, no bonus). */
export const SLAB_EXAMPLE_MONTHLY = 200_000;
export const SLAB_EXAMPLE_BONUS = 200_000;
export const slabExample = (() => {
  const result = calculateTax({ income: SLAB_EXAMPLE_MONTHLY * 12, year: "2026" });
  const withBonus = calculateTax({ income: SLAB_EXAMPLE_MONTHLY * 12 + SLAB_EXAMPLE_BONUS, year: "2026" });
  return {
    annual: result.income,
    tax: result.tax,
    monthlyTax: result.tax / 12,
    /** The slabs the salary reaches, in order. */
    bands: result.bands.filter((band) => band.income > 0),
    annualWithBonus: withBonus.income,
    taxWithBonus: withBonus.tax,
  };
})();

const period = (id: number, start: string, end: string, salary: number): SalaryPeriod => ({
  id,
  start,
  end,
  salary: String(salary),
  monthlyBonus: "",
  monthlyDeductions: "",
  bonuses: [],
});

const scenario = (title: string, story: string, periods: SalaryPeriod[]) => {
  const [year] = calculateSalaryHistory(periods);
  return { title, story, gross: year.gross, tax: year.tax };
};

/** Three common cases inside FY 2026–27. */
export const salaryScenarios = [
  scenario(
    "Salary increment during the year",
    "Rs. 150,000 a month from July to December 2026, then Rs. 200,000 from January to June 2027.",
    [period(1, "2026-07-01", "2026-12-31", 150_000), period(2, "2027-01-01", "2027-06-30", 200_000)],
  ),
  scenario(
    "Job change with a one-month gap",
    "Rs. 200,000 a month from July to September 2026, no salary in October, then Rs. 250,000 from November to June 2027.",
    [period(1, "2026-07-01", "2026-09-30", 200_000), period(2, "2026-11-01", "2027-06-30", 250_000)],
  ),
  scenario(
    "Joining a job mid-year",
    "First salary of the year in January 2027: Rs. 150,000 a month until June 2027.",
    [period(1, "2027-01-01", "2027-06-30", 150_000)],
  ),
];
