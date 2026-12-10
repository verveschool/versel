import Link from "next/link";

export function CommercialTerms() {
  return (
    <section
      id="commercial-terms"
      className="upgrade-section"
      aria-labelledby="commercial-title"
    >
      <h2 id="commercial-title">Commercial Terms</h2>
      <p className="terms-note commercial-qualifier">Indicative headline terms. The applicable rate, fee entitlement, payment timing and replacement coverage depend on your written agreement.</p>
      <dl className="commercial-terms">
        <div>
          <dt>10%</dt>
          <dd>Success fee on fixed annual CTC</dd>
        </div>
        <div>
          <dt>Net 30</dt>
          <dd>Payment terms</dd>
        </div>
        <div>
          <dt>90 Days</dt>
          <dd>Replacement guarantee</dd>
        </div>
      </dl>
      <p className="terms-note">
        No upfront hiring fee. Commercial terms and replacement coverage are
        subject to the agreement with your organisation.
      </p>
      <p className="terms-note">
        Before proceeding, request the written agreement for the fee basis and due date,
        payment period, and the applicable replacement window, eligibility and exclusions.
        The <Link className="text-primary underline underline-offset-4" href="/terms">Terms of Use</Link> explain that specific recruiting terms are agreed separately in writing.
      </p>
      <a className="upgrade-text-link" href="mailto:talent@verveschool.com?subject=Hiring%20partner%20commercial%20terms">Request written commercial terms <span aria-hidden="true">→</span></a>
    </section>
  );
}
