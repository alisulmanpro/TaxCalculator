import Link from "next/link";
import { Icon } from "@/app/components/info/icons";
import { site } from "@/lib/site";

/** Last block of the home page: the way to the contact form. Nothing is collected here. */
export default function HelpSection() {
  return (
    <section className="help-section" aria-labelledby="help-title">
      <div className="fx-wrap">
        <div className="help-card scroll-reveal">
          <p className="help-eyebrow">NEED HELP?</p>
          <h2 id="help-title">Have a Question or Found an Issue?</h2>
          <p className="help-text">
            Need help with the calculator, spotted a result that looks wrong, or have a suggestion? Send us
            your feedback. We would be happy to hear from you.
          </p>
          <Link className="help-button" href="/contact">
            <Icon name="mail" size={20} />
            Contact Us
          </Link>
          <p className="help-note">
            Opens our contact page. You can also write to <span>{site.contactEmail}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
