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
            Find Tax Calculator uses published Pakistani income tax provisions and applicable salaried individual tax
            slabs to estimate salary income tax.
          </p>
          <p className="fx-lead">
            Our salary tax calculations are based on the selected fiscal year. The calculation considers annual taxable
            salary, applicable slab rates and the additional inputs supported by the calculator.
          </p>
          <p className="fx-lead">
            Tax laws and income tax rates can change through new Finance Acts and official amendments. We review the
            calculation methodology and update the applicable rates when relevant official changes take effect.
          </p>
          <p className="fx-lead">
            This calculator is an independent estimation tool and is not affiliated with the Federal Board of Revenue
            (FBR). Its results are intended for general informational purposes and should not replace professional tax
            advice.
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
