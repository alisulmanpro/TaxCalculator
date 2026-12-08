import { Icon } from "@/app/components/info/icons";
import { site } from "@/lib/site";

/** Last block of the home page: write to us by email. No form, nothing is collected here. */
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
          <a className="help-button" href={`mailto:${site.contactEmail}`}>
            <Icon name="mail" size={20} />
            Contact Us
          </a>
          <p className="help-note">
            Opens your email app. You can also write to <span>{site.contactEmail}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
