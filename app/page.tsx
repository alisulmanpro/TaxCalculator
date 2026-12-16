import type { Metadata } from "next";
import SingleYearCalculator from "@/app/components/calculator/SingleYearCalculator";
import Hero from "@/app/components/sections/Hero";
import HomeHeroIntro from "@/app/components/sections/HomeHeroIntro";
import CommonSalariesSection from "@/app/components/sections/CommonSalariesSection";
import TaxSlabsSection from "@/app/components/sections/TaxSlabsSection";
import HomeMethodSection from "@/app/components/sections/HomeMethodSection";
import HowToUseSection from "@/app/components/sections/HowToUseSection";
import CalculationIncludesSection from "@/app/components/sections/CalculationIncludesSection";
import CompareYearsSection from "@/app/components/sections/CompareYearsSection";
import MethodologySection from "@/app/components/sections/MethodologySection";
import FaqSection from "@/app/components/sections/FaqSection";
import ExploreCalculatorsSection from "@/app/components/sections/ExploreCalculatorsSection";
import LearnMoreSection from "@/app/components/sections/LearnMoreSection";
import WhoWeAreSection from "@/app/components/sections/WhoWeAreSection";
import ResourcesSection from "@/app/components/sections/ResourcesSection";
import QuranReflection from "@/app/components/sections/QuranReflection";
import HelpSection from "@/app/components/sections/HelpSection";
import SectionNav from "@/app/components/sections/SectionNav";
import RiseOnScroll from "@/app/components/layout/RiseOnScroll";
import JsonLd from "@/app/components/seo/JsonLd";
import { singleYearFaqs } from "@/lib/faqs";
import { pageJsonLd, pageMetadata } from "@/lib/seo";
import "./calculator-theme.css";

export const metadata: Metadata = pageMetadata("home");

export default function Home() {
  return (
    <main id="main" className="fx-theme fx-home">
      <JsonLd data={pageJsonLd("home", singleYearFaqs)} />
      <Hero intro={<HomeHeroIntro />}>
        <SingleYearCalculator />
      </Hero>
      <HowToUseSection />
      <SectionNav
        links={[
          { href: "#common-salaries", label: "Common salaries" },
          { href: "#how-to-calculate", label: "How to calculate" },
          { href: "#tax-slabs", label: "Tax slabs" },
          { href: "#explore-calculators", label: "Calculators" },
          { href: "#faqs", label: "FAQs" },
          { href: "#resources", label: "Official resources" },
          { href: "#learn-more", label: "Guides" },
        ]}
      />
      <CommonSalariesSection />
      <HomeMethodSection />
      <TaxSlabsSection />
      <CalculationIncludesSection />
      <CompareYearsSection />
      <ExploreCalculatorsSection />
      <FaqSection faqs={singleYearFaqs} initialCount={7} />
      <MethodologySection />
      <ResourcesSection />
      <LearnMoreSection />
      <WhoWeAreSection />
      <QuranReflection variant="warm" />
      <HelpSection />
      <RiseOnScroll />
    </main>
  );
}
