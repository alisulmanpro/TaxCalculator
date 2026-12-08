import { site } from "@/lib/site";
import { sourceLogo, type OfficialSourceId } from "@/lib/official-sources";
import SectionHeader from "./SectionHeader";

const resources: { id: OfficialSourceId; name: string; text: string; label: string; url: string }[] = [
  {
    id: "fbr",
    name: "Federal Board of Revenue",
    text: "Pakistan's official source for income tax information, forms and updates.",
    label: "Visit FBR",
    url: "https://www.fbr.gov.pk",
  },
  {
    id: "iris",
    name: "FBR Iris portal",
    text: "Access your official registration, income tax returns and filing records.",
    label: "Open Iris",
    url: "https://iris.fbr.gov.pk",
  },
  {
    id: "pakistan-code",
    name: "Pakistan Code",
    text: "Find federal legislation and review the laws behind your tax obligations.",
    label: "Explore legislation",
    url: "https://pakistancode.gov.pk",
  },
];

export interface ResourcesSectionProps {
  tagline?: string;
  title?: string;
  lead?: string;
}

function ResourceLogo({ id }: { id: OfficialSourceId }) {
  const logo = sourceLogo(id);
  return (
    <span className="resource-logo" data-source={id}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt="" width={logo.width} height={logo.height} loading="lazy" decoding="async" />
    </span>
  );
}

export default function ResourcesSection({
  tagline = "Trusted government sources",
  title = "Official resources. Reliable answers.",
  lead = "For the finer details, go directly to the people who write the rules.",
}: ResourcesSectionProps = {}) {
  return (
    <section className="fx-section" id="resources" aria-labelledby="resources-title">
      <div className="fx-wrap fx-stack scroll-reveal">
        <SectionHeader eyebrow={tagline} title={title} titleId="resources-title" lead={lead}>
          <p className="resources-review">
            <span className="resources-status-dot" aria-hidden="true" />
            Last reviewed: {site.officialResourcesLastReviewed}
          </p>
        </SectionHeader>
        <div className="resource-grid">
          {resources.map((resource) => (
            <a
              className="resource-card"
              key={resource.name}
              href={resource.url}
              target="_blank"
              rel="noreferrer noopener"
            >
              <ResourceLogo id={resource.id} />
              <h3>{resource.name}</h3>
              <p>{resource.text}</p>
              <span className="resource-link">
                {resource.label}
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
                  <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          ))}
        </div>
        <p className="resources-note">
          FindTaxCalculator is an independent website. It is not part of, or authorised by, the FBR or the Government
          of Pakistan.
        </p>
      </div>
    </section>
  );
}
