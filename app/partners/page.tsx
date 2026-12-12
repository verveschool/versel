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

const briefHref =
  "https://wa.me/917042873035?text=" +
  encodeURIComponent(
    "Hi Verveschool,\n\nI'd like to discuss a hiring requirement.\n\nOrganisation:\nRole(s) and number of openings:\nLocation / working arrangement:\nKey responsibilities and capabilities:\nCompensation range (if available):\nHiring contact:",
  );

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
                Share a role on WhatsApp{" "}
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 12 12 4M5 4H12V11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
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
            <h2 className="section-display">Organisations we’ve worked with</h2>
            <PartnerLogos />
            <p className="proof-caption">
              Examples of past work; not a statement of current relationships or
              endorsement.
            </p>
          </div>
        </section>
        <section id="next-steps" className="editorial-band plum-band">
          <div className="editorial-wrap manifesto-grid">
            <h2>Send us your JD</h2>
            <div>
              <p>Include the location, pay range and number of openings.</p>
              <a className="editorial-button inverse-button" href={briefHref}>
                Start a hiring conversation{" "}
                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 12 12 4M5 4H12V11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
