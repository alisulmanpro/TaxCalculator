import Link from "next/link";
import SectionHeader from "./SectionHeader";

/* Multi-year page: the owner's explanatory copy. The links sit on words already in that copy. */

/** Directly below the calculator. */
export function MultiYearCompareSection() {
  return (
    <section className="fx-section" id="compare-years" aria-labelledby="compare-years-title">
      <div className="fx-wrap compare-years scroll-reveal">
        <SectionHeader title="Compare Salary Tax Across Different Tax Years" titleId="compare-years-title" />
        <p className="fx-lead">
          Use the multi-year income tax calculator to see how the same salary is affected by Pakistan&apos;s{" "}
          <Link className="fx-text-link" href="/income-tax-slabs">
            salary tax slabs
          </Link>{" "}
          in different fiscal years.
        </p>
        <p className="fx-lead">
          Tax rates and income brackets can change through annual Finance Acts. By comparing your salary under different
          tax years, you can understand whether your estimated tax liability increased, decreased or remained unchanged.
        </p>
        <p className="fx-lead">
          Add a salary period for each tax year you want to compare and review the results to understand the differences
          between historical and current salary tax rates.
        </p>
      </div>
    </section>
  );
}

export function WhyTaxChangesSection() {
  return (
    <section className="fx-section" id="why-tax-changes" aria-labelledby="why-tax-changes-title">
      <div className="fx-wrap fx-split scroll-reveal">
        <SectionHeader title="Why Does Salary Tax Change Every Year in Pakistan?" titleId="why-tax-changes-title" />
        <div className="method-text">
          <p className="fx-lead">
            Salary tax in Pakistan can change from one financial year to another because the government may revise{" "}
            <Link className="fx-text-link" href="/income-tax-slabs#what-changed">
              income tax slabs
            </Link>
            , tax rates and applicable provisions through the annual Finance Act.
          </p>
          <p className="fx-lead">
            This means the same annual salary may result in a different tax liability under different tax years. Changes
            in income thresholds and tax rates can affect how much tax an individual pays.
          </p>
          <p className="fx-lead">
            A multi-year salary tax comparison helps you understand these changes by calculating the same income under the
            relevant historical or{" "}
            <Link className="fx-text-link" href="/tax-guides/income-tax-slabs">
              current tax rules
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export function TaxYearsSection() {
  return (
    <section className="fx-section" id="tax-years" aria-labelledby="tax-years-title">
      <div className="fx-wrap scroll-reveal">
        <div className="method-example tax-years-card">
          <SectionHeader title="Understanding Tax Years in Pakistan" titleId="tax-years-title" />
          <p className="fx-lead">
            Pakistan&apos;s normal income tax year is a 12-month period ending on 30 June. It generally starts on 1 July
            of the previous calendar year and ends on 30 June of the year used to identify that tax year.
          </p>
          <p className="fx-lead">
            For example, <strong>Tax Year 2027 (FY 2026-27)</strong> covers <strong>1 July 2026 to 30 June 2027</strong>.
          </p>
          <p className="fx-lead">
            Each tax year has its own applicable income tax rules and salary tax slabs. Therefore, selecting the correct
            tax year is important when calculating or comparing{" "}
            <Link className="fx-text-link" href="/">
              historical salary tax
            </Link>{" "}
            in Pakistan.
          </p>
        </div>
      </div>
    </section>
  );
}
