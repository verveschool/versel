import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PartnerLogos } from "@/components/partner-logos";
import { HiringProcess } from "@/components/hiring-process";
import { CommercialTerms } from "@/components/commercial-terms";

export const metadata: Metadata = {
  title: "Hiring partners",
  description:
    "Define your hiring requirement, find and assess relevant talent, and coordinate interviews with Verveschool.",
  openGraph: {
    title: "Hire with Verveschool",
    url: "/partners",
    description:
      "Share a hiring brief and discuss the skills your new hire needs on day one.",
    images: ["/social.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire with Verveschool",
    description:
      "Share a hiring brief and discuss the skills your new hire needs on day one.",
    images: ["/social.png"],
  },
  alternates: { canonical: "/partners" },
};

const briefHref = "/contact?type=hiring";

export default function PartnersPage() {
  return (
    <div className="public-site">
      <SiteHeader />
      <main className="reading" id="main-content" tabIndex={-1}>
        <header className="editorial-wrap detail-hero">
          <div>
            <h1>Who are you hiring?</h1>
            <p>
              What will your new hire need to do on their first Monday? Start
              there. We’ll use that work to find and assess candidates.
            </p>
            <div className="editorial-actions">
              <a className="editorial-button" href={briefHref}>
                Share a role
              </a>
              <a className="editorial-arrow" href="#commercial-terms">
                Commercial terms <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </header>
        <section
          id="how-hiring-works"
          className="editorial-wrap editorial-section"
        >
          <h2 className="section-display">How hiring works</h2>
          <HiringProcess />
        </section>
        <CommercialTerms />
        <section
          className="editorial-band white-band"
          id="what-partners-can-expect"
        >
          <div className="editorial-wrap proof-section">
            <PartnerLogos />
          </div>
        </section>
        <section id="next-steps" className="editorial-band plum-band">
          <div className="editorial-wrap manifesto-grid">
            <h2>Ready to hire?</h2>
            <div>
              <p>Include the location, pay range and number of openings.</p>
              <a className="editorial-button inverse-button" href={briefHref}>
                Share a role
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
