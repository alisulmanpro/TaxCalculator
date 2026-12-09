import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ContactForm from "@/app/components/contact/ContactForm";
import JsonLd from "@/app/components/seo/JsonLd";
import { Icon, type IconName } from "@/app/components/info/icons";
import PageHero from "@/app/components/info/PageHero";
import { Callout, LinkCards } from "@/app/components/info/parts";
import { infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { longDate, pageDates, pages, site } from "@/lib/site";
import "@/app/components/contact/contact.css";

/*
 * The form sends through Web3Forms (lib/contact.ts); the Privacy Policy describes it. When the wording changes,
 * update `pageDates.contact` in lib/site.ts.
 */

export const metadata: Metadata = pageMetadata("contact");

// On narrow screens the address may only break after the "@".
const [mailbox, domain] = site.contactEmail.split("@");

const details: { icon: IconName; label: string; value: ReactNode; href?: string }[] = [
  {
    icon: "mail",
    label: "Email Address",
    value: (
      <>
        {mailbox}@<wbr />
        {domain}
      </>
    ),
    href: `mailto:${site.contactEmail}`,
  },
  { icon: "pin", label: "Location", value: site.country },
  { icon: "clock", label: "Response Time", value: site.responseTime },
];

export default function ContactPage() {
  const page = pages.contact;
  return (
    <main id="main" className="ft-page">
      <JsonLd data={infoPageJsonLd("contact", "Home")} />
      <PageHero
        art="contact"
        eyebrow="Get in touch"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: page.navLabel }]}
        updated={{ iso: pageDates.contact, label: longDate(pageDates.contact) }}
      />

      <div className="ft-wrap">
        <div className="cf-card">
          <section className="cf-connect dk-panel" aria-labelledby="connect-title">
            <h2 id="connect-title">Connect With Us</h2>
            <p>
              Found a bug, have an idea for a new feature or a question about a calculator? Send a message with the
              form, or write to us by email.
            </p>
            <ul className="cf-info">
              {details.map((item) => (
                <li key={item.label}>
                  <span className="cf-badge">
                    <Icon name={item.icon} size={21} />
                  </span>
                  <div>
                    <span className="cf-info-label">{item.label}</span>
                    {item.href ? <a href={item.href}>{item.value}</a> : <span>{item.value}</span>}
                  </div>
                </li>
              ))}
            </ul>
            <span className="cf-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
          </section>

          <section className="cf-form-card" aria-labelledby="form-title">
            <h2 id="form-title">Send us a message</h2>
            <ContactForm address={site.contactEmail} responseTime={site.responseTime} />
          </section>
        </div>

        <Callout title="Please do not send personal tax documents" tone="warm">
          <p>
            Leave out your CNIC, NTN, bank details, passwords and tax returns. We cannot give tax or legal advice, and
            we cannot look up or change your FBR account. See our <Link href="/privacy-policy">Privacy Policy</Link> for
            how messages are handled.
          </p>
        </Callout>

        <div className="ft-linkcards-wrap">
          <h2>You may find the answer here</h2>
          <LinkCards
            items={[
              { href: "/faqs", title: "FAQs", text: "Answers about the calculators and tax slabs.", icon: "info" },
              { href: "/income-tax-slabs", title: "Income tax slabs", text: "Rates and bands for each fiscal year.", icon: "chart" },
              { href: "/about", title: "About us", text: "What the site does and does not cover.", icon: "book" },
              { href: "/terms-of-use", title: "Terms of use", text: "The limits of the estimates.", icon: "scale" },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
