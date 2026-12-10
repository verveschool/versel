import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PartnerLogos } from "@/components/partner-logos";

const description = "Verveschool connects people with customer-facing roles and helps organisations build teams through thoughtful sourcing, assessment and hiring.";
export const metadata: Metadata = {
  title: { absolute: "Verveschool — Good work starts with good people." },
  description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="public-site">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="editorial-hero home-hero">
          <div className="editorial-wrap hero-grid">
            <div className="hero-copy">
              <h1>Good work starts with good people.</h1>
              <p>We connect people with customer-facing careers and help organisations hire for the work, not just the résumé.</p>
              <div className="editorial-actions">
                <Link className="editorial-button" href="/candidates">Find your next role <span aria-hidden="true">→</span></Link>
                <Link className="editorial-arrow" href="/partners">Hire with us <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <div className="hero-art">
              <Image src="/brand/match.webp" alt="" fill priority sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
          </div>
        </section>
        <section className="editorial-section editorial-wrap">
          <h2 className="section-display plum">Two sides. One better match.</h2>
          <div className="journey-columns">
            <div>
              <p className="section-label">For candidates</p>
              <h3>Find work that suits you.</h3>
              <p>Whether you’re starting out or making your next move, we’ll look for work that aligns with your strengths.</p>
              <Link className="editorial-arrow" href="/candidates">Explore your opportunities <span aria-hidden="true">→</span></Link>
            </div>
            <div>
              <p className="section-label">For hiring partners</p>
              <h3>Build a team that fits.</h3>
              <p>We assess communication, expectations and role fit before candidates meet your hiring team.</p>
              <Link className="editorial-arrow" href="/partners">Explore hiring <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
        <section className="editorial-band plum-band">
          <div className="editorial-wrap manifesto-grid">
            <h2>Hiring doesn’t end on the first day.</h2>
            <div><p>We find and assess candidates, coordinate introductions and stay in touch as people settle into their new roles.</p><Link className="editorial-arrow" href="/partners#how-hiring-works">Our hiring process <span aria-hidden="true">→</span></Link></div>
          </div>
        </section>
        <section className="editorial-section editorial-wrap proof-section">
          <h2 className="section-display">Organisations we’ve worked with.</h2>
          <PartnerLogos />
          <p className="proof-caption">Examples of past work; not a statement of current relationships or endorsement.</p>
        </section>
        <section className="editorial-band white-band">
          <div className="editorial-wrap ideas-grid">
            <h2 className="section-display">Ideas about work.</h2>
            <nav aria-label="Explore Verveschool">
              <Link className="editorial-arrow" href="/essays">Essays <span aria-hidden="true">→</span></Link>
              <Link className="editorial-arrow" href="/people">People <span aria-hidden="true">→</span></Link>
              <Link className="editorial-arrow" href="/book">Book <span aria-hidden="true">→</span></Link>
            </nav>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
