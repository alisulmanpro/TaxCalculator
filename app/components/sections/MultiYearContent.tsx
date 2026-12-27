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
          Use the multi-year income tax calculator to see what Pakistan&apos;s{" "}
          <Link className="fx-text-link" href="/income-tax-slabs">
            salary tax slabs
          </Link>{" "}
          do to the same salary in different fiscal years.
        </p>
        <p className="fx-lead">
          Each year&apos;s Finance Act can change tax rates and income brackets. Compare your salary under
          different tax years to see if your estimated tax liability went up, down or stayed the same.
        </p>
        <p className="fx-lead">
          Add a salary period for each tax year you want to compare. The results show how older and current
          salary tax rates differ.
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
            , tax rates and rules in the annual Finance Act.
          </p>
          <p className="fx-lead">
            So the same annual salary may have a different tax liability in different tax years. New income
            limits and tax rates change how much a person pays.
          </p>
          <p className="fx-lead">
            A multi-year salary tax comparison shows the change. It works out the same income under older and{" "}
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
            Each tax year has its own income tax rules and salary tax slabs. So choose the correct tax year when you
            calculate or compare{" "}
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
