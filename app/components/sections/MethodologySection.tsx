import type { ReactNode } from "react";
import { Icon, type IconName } from "@/app/components/info/icons";
import SectionHeader from "./SectionHeader";
import { methodologySources, sourceLogo, type OfficialSourceId } from "@/lib/official-sources";
import { site } from "@/lib/site";

/** One icon for each entry of methodologySources, in the same order. */
const sourceIcons: IconName[] = ["table", "scale", "book", "globe"];

/** The owner's FBR or IRIS logo, in a tile as large as the icon tile. */
function SourceLogoTile({ id }: { id: OfficialSourceId }) {
  const logo = sourceLogo(id);
  return (
    <span className="source-icon source-logo" data-source={id}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt="" width={logo.width} height={logo.height} loading="lazy" decoding="async" />
    </span>
  );
}

function HomeText() {
  return (
    <>
          <p className="fx-lead">
            Find Tax Calculator estimates salary income tax using Pakistan&apos;s published income tax law and
            the slabs for salaried individuals.
          </p>
          <p className="fx-lead">
            Our salary tax calculations use the fiscal year you choose, your annual taxable salary, that
            year&apos;s slab rates and any optional details you add.
          </p>
          <p className="fx-lead">
            New Finance Acts and official amendments can change tax laws and income tax rates. When an official
            change takes effect, we check our calculation method and update the rates.
          </p>
          <p className="fx-lead">
            This calculator is an independent tool and is not affiliated with the Federal Board of Revenue
            (FBR). Its results are general information only and do not replace professional tax advice.
          </p>
    </>
  );
}

/** How the estimate is made and the FBR pages it rests on. The multi-year page passes its own title and text. */
export default function MethodologySection({
  title = "Official Sources and Salary Tax Calculation Methodology",
  logos = false,
  children,
}: {
  title?: string;
  /** Show the FBR and IRIS logos in place of the icons (multi-year page). */
  logos?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="fx-section" id="official-sources" aria-labelledby="official-sources-title">
      <div className="fx-wrap method-split scroll-reveal">
        <div className="method-text">
          <SectionHeader
            title={title}
            titleId="official-sources-title"
          />
          {children ?? <HomeText />}
        </div>

        <div className="method-example sources-card">
          <ul className="source-list">
            {methodologySources.map((source, index) => (
              <li className="source-row" key={source.href}>
                {logos ? (
                  <SourceLogoTile id={source.href.includes("iris.") ? "iris" : "fbr"} />
                ) : (
                  <span className="source-icon">
                    <Icon name={sourceIcons[index]} size={22} />
                  </span>
                )}
                <span className="source-text">
                  {/* The link covers the whole row (see .source-link::after). */}
                  <a className="source-link" href={source.href} target="_blank" rel="noreferrer noopener">
                    {source.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className="source-use">{source.use}</span>
                </span>
                <span className="source-share">
                  <Icon name="external" size={18} />
                </span>
              </li>
            ))}
          </ul>
          <p>Tax rates last updated: {site.taxRatesLastUpdated}</p>
        </div>
      </div>
    </section>
  );
}
