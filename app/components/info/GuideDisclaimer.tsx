import { Icon } from "./icons";

/** The closing disclaimer of a guide: after the content, above the FAQs. One wording and look for every guide. */
export default function GuideDisclaimer() {
  return (
    <div className="ft-wrap fr-disclaimer-wrap">
      <div className="fr-disclaimer" role="note">
        <Icon name="alert" size={20} />
        <p>
          <strong>Disclaimer:</strong> This guide is general information, not tax or legal advice. FindTaxCalculator is
          independent, is not part of the FBR and does not file returns. Rules, limits and dates can change, so check FBR
          IRIS and the official law, or ask a qualified tax adviser before you act.
        </p>
      </div>
    </div>
  );
}
