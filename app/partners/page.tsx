import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PartnerLogos } from "@/components/partner-logos";
import { HiringProcess } from "@/components/hiring-process";
import { CommercialTerms } from "@/components/commercial-terms";
import { supportedFunctions } from "@/lib/hiring";

export const metadata: Metadata = { title: "Hiring partners", description: "Define your hiring requirement, find and assess relevant talent, and coordinate interviews with Verveschool.", alternates: { canonical: "/partners" } };

const briefHref = "https://wa.me/917042873035?text=" + encodeURIComponent("Hi Verveschool,\n\nI'd like to discuss a hiring requirement.\n\nOrganisation:\nRole(s) and number of openings:\nLocation / working arrangement:\nKey responsibilities and capabilities:\nCompensation range (if available):\nHiring contact:");

export default function PartnersPage() {
  return (
    <div className="public-site">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="editorial-wrap detail-hero">
          <div><h1>Hire for the work. Not just the résumé.</h1><p>Define the role with us. Meet people assessed for it. Make the final hiring decision yourself.</p>
            <div className="editorial-actions"><a className="editorial-button" href={briefHref}>Discuss a hiring requirement <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4H12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a><a className="editorial-arrow" href="#commercial-terms">Commercial terms <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="detail-aside"><p className="section-label">For companies and institutions</p><p>From a single key role to a growing business or academic team.</p></div>
        </header>
        <section id="how-hiring-works" className="editorial-wrap editorial-section">
          <h2 className="section-display">From requirement to retention.</h2>
          <HiringProcess />
        </section>
        <section className="editorial-band white-band" id="growth-needs-people">
          <div className="editorial-wrap detail-split">
            <div id="how-we-help"><h2 className="section-display">Less searching.<br />More hiring.</h2><p>Our scouts identify, approach and qualify relevant people, so your team can focus on interviewing and choosing the right candidate.</p></div>
            <div id="who-we-work-with"><h3>Teams we help build</h3><ul className="role-list">{supportedFunctions.map(role => <li key={role}>{role}</li>)}</ul></div>
          </div>
        </section>
        <CommercialTerms />
        <section className="editorial-band white-band" id="what-partners-can-expect">
          <div className="editorial-wrap proof-section">
            <h2 className="section-display">Organisations we’ve worked with.</h2>
            <PartnerLogos />
            <p className="proof-caption">Examples of past work; not a statement of current relationships or endorsement.</p>
          </div>
        </section>
        <section id="next-steps" className="editorial-band plum-band">
          <div className="editorial-wrap manifesto-grid">
            <h2>Tell us what you’re building.</h2>
            <div><p>Share the role, the work and the people you need. We’ll start there.</p><a className="editorial-button inverse-button" href={briefHref}>Start a hiring conversation <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4H12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
