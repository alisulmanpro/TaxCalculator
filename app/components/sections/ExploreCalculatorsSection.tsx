import Link from "next/link";
import { Icon, type IconName } from "@/app/components/info/icons";
import SectionHeader from "./SectionHeader";
import { toolCategories, type CalculatorTool, type ToolCategory } from "@/lib/tools-directory";

/** Names used in lib/tools-directory.ts → names of the website's icon set. */
const toolIcons: Record<CalculatorTool["icon"] | ToolCategory["icon"], IconName> = {
  calculator: "calculator",
  "calendar-range": "calendarRange",
  wallet: "wallet",
  briefcase: "briefcase",
  target: "target",
  globe: "globe",
  "trending-up": "trending",
};

interface ExploreCalculatorsSectionProps {
  categories?: ToolCategory[];
  eyebrow?: string;
  title?: string;
  description?: string;
}

/**
 * Reusable Explore Calculators Section.
 * Placed immediately after the FAQ section on both Single-Year and Multi-Year calculator pages.
 * Category grouping with wallet icon and a card for each available calculator.
 */
export default function ExploreCalculatorsSection({
  categories = toolCategories,
  eyebrow = "EXPLORE OUR TOOLS",
  title = "Explore Our Tax Calculators",
  description = "Choose the right calculator for your salary and income decisions. Explore our tools to calculate your tax with confidence.",
}: ExploreCalculatorsSectionProps) {
  return (
    <section className="fx-section" id="explore-calculators" aria-labelledby="explore-calculators-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader
          eyebrow={eyebrow}
          icon={<Icon name="shield" size={16} />}
          title={title}
          titleId="explore-calculators-title"
          lead={description}
        />

        {/* Directory Container */}
        <div className="fx-stack">
          {categories.map((category) => {
            const count = category.tools.length;
            const countLabel = `${count} ${count === 1 ? "Calculator" : "Calculators"}`;

            return (
              <div key={category.id} className="tools-category">
                {/* Category Header */}
                <div className="tools-category-header">
                  <div className="tools-category-title-group">
                    <span className="tools-category-dot" aria-hidden="true" />
                    <span className="tools-category-icon" aria-hidden="true">
                      <Icon name={toolIcons[category.icon]} size={18} />
                    </span>
                    <h3 className="tools-category-name">{category.name}</h3>
                  </div>

                  <div className="tools-category-divider" aria-hidden="true" />

                  <span className="tools-category-badge">{countLabel}</span>
                </div>

                {/* Cards Grid */}
                <div className="tools-grid">
                  {category.tools.map((tool) => (
                    <Link
                      key={tool.id}
                      href={tool.href}
                      className="tool-card"
                      aria-label={`${tool.name} — ${tool.description}`}
                    >
                      <div className="tool-card-icon-wrap" aria-hidden="true">
                        <Icon name={toolIcons[tool.icon]} size={26} />
                      </div>

                      <div className="tool-card-content">
                        <div className="tool-card-title-row">
                          <span className="tool-card-title">{tool.name}</span>
                          {tool.badge && (
                            <span className="tool-card-badge">{tool.badge}</span>
                          )}
                        </div>
                        <p className="tool-card-desc">{tool.description}</p>
                      </div>

                      <div className="tool-card-chevron" aria-hidden="true">
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
