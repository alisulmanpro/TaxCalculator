import type { Metadata } from "next";
import Link from "next/link";
import MultiYearCalculator from "@/app/components/calculator/MultiYearCalculator";
import Hero from "@/app/components/sections/Hero";
import CalculationMethodSection from "@/app/components/sections/CalculationMethodSection";
import YearComparisonSection from "@/app/components/sections/YearComparisonSection";
import SalaryScenariosSection from "@/app/components/sections/SalaryScenariosSection";
import FaqSection from "@/app/components/sections/FaqSection";
import ExploreCalculatorsSection from "@/app/components/sections/ExploreCalculatorsSection";
import LearnMoreSection from "@/app/components/sections/LearnMoreSection";
import ResourcesSection from "@/app/components/sections/ResourcesSection";
import QuranReflection from "@/app/components/sections/QuranReflection";
import SectionNav from "@/app/components/sections/SectionNav";
import MethodologySection from "@/app/components/sections/MethodologySection";
import {
  MultiYearCompareSection,
  TaxYearsSection,
  WhyTaxChangesSection,
} from "@/app/components/sections/MultiYearContent";
import JsonLd from "@/app/components/seo/JsonLd";
import { multiYearFaqs } from "@/lib/faqs";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import { pages } from "@/lib/site";
import "../calculator-theme.css";

export const metadata: Metadata = pageMetadata("multiYear");

/** The owner's introduction under the H1. */
const intro = [
  "Compare your salary tax across different financial years in Pakistan with our free Multi-Year Salary Tax Calculator. Enter your salary and compare how different FBR income tax slabs affect your tax liability across available tax years.",
  "Whether you want to review previous salary tax rates or compare your income tax under FY 2025-26 and FY 2026-27, this calculator helps you understand how Pakistan's salary tax rules change over time. All calculations are based on the selected tax year's applicable rates.",
];

export default function MultiYearPage() {
  return (
    <main id="main" className="fx-theme">
      <JsonLd data={pageJsonLd("multiYear", multiYearFaqs)} />
      <Hero h1={pages.multiYear.h1} lead={intro}>
        <MultiYearCalculator />
      </Hero>
      <MultiYearCompareSection />
      <SectionNav
        links={[
          { href: "#year-comparison", label: "2025-26 vs 2026-27" },
          { href: "#salary-changes", label: "Salary changes" },
          { href: "#calculation-method", label: "Calculation method" },
          { href: "#tax-years", label: "Tax years" },
          { href: "#explore-calculators", label: "Calculators" },
          { href: "#faqs", label: "FAQs" },
          { href: "#learn-more", label: "Guides" },
          { href: "#resources", label: "Official resources" },
        ]}
      />
      <YearComparisonSection />
      <SalaryScenariosSection />
      <CalculationMethodSection />
      <WhyTaxChangesSection />
      <TaxYearsSection />
      <ExploreCalculatorsSection />
      <FaqSection
        badge="COMMON QUESTIONS"
        title="Frequently Asked Questions About Multi-Year Salary Tax"
        lead="Clear answers about multi-year salary periods, fiscal boundaries, and tax calculations in Pakistan."
        faqs={multiYearFaqs}
        initialCount={5}
      />
      <MethodologySection title="Official FBR Sources and Calculation Methodology">
        <p className="fx-lead">
          Find Tax Calculator uses the applicable Pakistani salary income tax rates and tax slabs for each supported
          financial year.
        </p>
        <p className="fx-lead">
          Historical and current tax calculations should be based on the relevant Finance Acts and income tax provisions
          applicable to the selected tax year. We aim to keep the calculator&apos;s{" "}
          <Link className="fx-text-link" href="/about#accuracy">
            tax rates and calculation methodology
          </Link>{" "}
          aligned with published official sources.
        </p>
        <p className="fx-lead">
          This is an independent estimation tool and is not affiliated with the Federal Board of Revenue (FBR). The
          results are intended for general information and should not be treated as an official tax assessment or
          professional tax advice.
        </p>
      </MethodologySection>
      <LearnMoreSection />
      <ResourcesSection
        tagline="OFFICIAL TAX REFERENCES"
        title="Official Pakistan Tax Resources"
        lead="Access official government resources and FBR publications to verify tax slabs, income tax rules, and relevant tax information."
      />
      <QuranReflection
        tagline="A REFLECTION"
        arabic="يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ"
        translation="O you who have believed, fulfill all contracts and obligations."
        surah="Surah Al-Ma'idah"
        ayah="5:1"
      />
    </main>
  );
}
