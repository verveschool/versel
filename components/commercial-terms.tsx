import Link from "next/link";
export function CommercialTerms() {
  return (
    <section id="commercial-terms" className="editorial-section editorial-wrap terms-block">
      <div><h2 className="section-display">Commercial terms, built around your needs.</h2><p>Every hiring relationship starts with an agreed set of written terms. We’ll tailor a proposal to your requirement.</p>
        <a className="editorial-button" href="mailto:talent@verveschool.com?subject=Hiring%20partner%3A%20request%20commercial%20terms">Request commercial terms <span aria-hidden="true">→</span></a>
      </div>
      <dl><div><dt>Placement fee</dt><dd>Agreed fee and compensation basis.</dd></div><div><dt>Payment timing</dt><dd>When your fee becomes earned and payable.</dd></div><div><dt>Replacement coverage</dt><dd>Eligibility, exclusions and remedies in your agreement.</dd></div><div><Link className="editorial-arrow" href="/terms">Terms of Use <span aria-hidden="true">→</span></Link></div></dl>
    </section>
  )
}
