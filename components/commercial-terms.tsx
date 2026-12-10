import Link from "next/link";

const requestTermsMessage = "Hiring partner: request commercial terms";
const requestTermsHref = `mailto:talent@verveschool.com?subject=${encodeURIComponent(requestTermsMessage)}`;

export function CommercialTerms() {
  return (
    <section
      id="commercial-terms"
      className="upgrade-section"
      aria-labelledby="commercial-title"
    >
      <h2 id="commercial-title">Commercial Terms</h2>
      <p className="commercial-intro">
        We agree commercial terms in writing for each hiring relationship.
        Request a proposal for your organisation and hiring requirement.
      </p>
      <dl className="commercial-terms">
        <div>
          <dt>Placement fee</dt>
          <dd>The agreed fee and calculation basis, including which compensation components are included or excluded.</dd>
        </div>
        <div>
          <dt>Payment timing</dt>
          <dd>When the fee becomes earned and payable, and the conditions that apply to payment.</dd>
        </div>
        <div>
          <dt>Replacement coverage</dt>
          <dd>Any applicable coverage period, eligibility, exclusions and remedy under your agreement.</dd>
        </div>
      </dl>
      <div className="upgrade-actions">
        <a className="verve-primary upgrade-button" href={requestTermsHref}>
          Request your commercial terms <span aria-hidden="true">→</span>
        </a>
        <Link className="upgrade-text-link" href="/terms">Read our Terms of Use</Link>
      </div>
      <p className="terms-note">
        Specific recruiting terms are agreed separately in writing.
      </p>
    </section>
  );
}
