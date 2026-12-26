import Link from "next/link";
import SectionHeader from "./SectionHeader";
import { Icon, type IconName } from "@/app/components/info/icons";
import { pages, type PageKey } from "@/lib/site";

/*
 * Links from a calculator page to the explanations behind it: the slab tables, the four guides, the tax FAQs and
 * how the site keeps its information accurate. Names and descriptions come from lib/site.ts.
 */

const links: { key: PageKey; icon: IconName }[] = [
  { key: "slabs", icon: "table" },
  { key: "guideSystem", icon: "globe" },
  { key: "guideSlabs", icon: "chart" },
  { key: "guideDeductions", icon: "receipt" },
  { key: "guideFiling", icon: "fileCheck" },
  { key: "faqs", icon: "help" },
  { key: "news", icon: "news" },
];

const Chevron = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export default function LearnMoreSection() {
  return (
    <section className="fx-section" id="learn-more" aria-labelledby="learn-more-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader
          eyebrow="LEARN MORE"
          title="Understand Your Tax: Slabs, Guides and FAQs"
          titleId="learn-more-title"
          lead="Read how the slabs work, what deductions and credits mean and how to file a return, then check the answers to common questions."
        />
        <div className="tools-grid learn-grid">
          {links.map(({ key, icon }) => (
            <Link key={key} className="tool-card" href={pages[key].path}>
              <span className="tool-card-icon-wrap">
                <Icon name={icon} size={26} />
              </span>
              <span className="tool-card-content">
                <span className="tool-card-title-row">
                  <span className="tool-card-title">{pages[key].navLabel}</span>
                </span>
                <span className="tool-card-desc">{pages[key].lead}</span>
              </span>
              <span className="tool-card-chevron">
                <Chevron />
              </span>
            </Link>
          ))}
          <Link className="tool-card" href="/about#accuracy">
            <span className="tool-card-icon-wrap">
              <Icon name="shield" size={26} />
            </span>
            <span className="tool-card-content">
              <span className="tool-card-title-row">
                <span className="tool-card-title">How we keep information accurate</span>
              </span>
              <span className="tool-card-desc">How the tax is calculated, where the rates come from and how errors are corrected.</span>
            </span>
            <span className="tool-card-chevron">
              <Chevron />
            </span>
          </Link>
        </div>
        <p className="learn-all">
          <Link href={pages.guides.path}>Browse all tax guides</Link>
        </p>
      </div>
    </section>
  );
}
