import Link from "next/link";
import { Logo } from "./Logo";
import CurrentYear from "./CurrentYear";
import SocialIcons from "./SocialIcons";
import { pages, site } from "@/lib/site";

const guides = [
  { label: "All Tax Guides", href: pages.guides.path },
  { label: "Understanding the Tax System", href: "/tax-guides/understanding-tax-system" },
  { label: "Income Tax Slabs & System", href: "/tax-guides/income-tax-slabs" },
  { label: "Tax Deductions & Credits", href: "/tax-guides/tax-deductions-and-credits" },
  { label: "Filing Your Tax Return", href: "/tax-guides/filing-your-tax-return" },
];

const officialPortals = [
  { label: "FBR Website", href: "https://www.fbr.gov.pk/" },
  { label: "IRIS Portal", href: "https://iris.fbr.gov.pk/" },
];

const usefulLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: pages.faqs.path },
  { label: pages.blog.navLabel, href: pages.blog.path },
  { label: pages.news.navLabel, href: pages.news.path },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Income Tax Slabs", href: pages.slabs.path },
  { label: pages.sitemap.navLabel, href: pages.sitemap.path },
];

/** The footer of every page (styles: app/chrome.css). */
export default function Footer() {
  return (
    <footer className="fx-footer">
      <div className="fx-wrap">
        <div className="fx-footer-grid">
          <div className="fx-footer-brand">
            <Logo footer />
            <p>
              Free Pakistan salary and income tax calculators. Results are general estimates, not tax or
              legal advice.
            </p>
            <SocialIcons />
          </div>

          <nav aria-labelledby="footer-guides-title">
            <h2 id="footer-guides-title">Tax Guides</h2>
            <ul>
              {guides.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
              {officialPortals.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer noopener">
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-links-title">
            <h2 id="footer-links-title">Useful Links</h2>
            <ul>
              {usefulLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="fx-footer-contact">
            <h2>Contact Us</h2>
            <dl>
              <div>
                <dt>Location</dt>
                <dd>{site.country}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
                </dd>
              </div>
              <div>
                <dt>Service Area</dt>
                <dd>All Pakistan Provinces</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="fx-footer-bottom">
          <p>
            © <CurrentYear buildYear={new Date().getFullYear()} /> {site.name}. All rights reserved.
          </p>
          {/* Rising steps, like tax slabs: decoration only. */}
          <span className="fx-footer-steps" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </footer>
  );
}
