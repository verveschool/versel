import type { Metadata } from "next";
import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export const metadata: Metadata = { title: "Candidates", description: "Find customer-facing opportunities with Verveschool, from application to employer introduction.", alternates: { canonical: "/candidates" } };

const applyHref = "https://wa.me/917042873035?text=" + encodeURIComponent("Hi Verveschool,\n\nI would like to apply for customer-facing roles.\n\nName:\nCity:\nCurrent role:\nYears of experience:\nLinkedIn:\nResume:\nWhy do you think you would do well in a customer-facing role?");
const stages = [
  ["Tell us about yourself", "Share your résumé, city, experience and a little about why customer-facing work suits you. We review against current hiring requirements."],
  ["Meet your scout", "If there is a match, we’ll discuss your goals, expectations and experience. Screening and human assessment help us understand your fit."],
  ["Meet the hiring team", "When there is a fit, we coordinate the introduction. The employer interviews and makes the final decision."],
];
const faqs = [
  ["Do I need previous experience?", "No. We work with freshers as well as experienced candidates. We look for clear communication, sincere intent and a willingness to learn."],
  ["Can I work remotely?", "Most roles involve regular office presence. Flexibility, compensation and incentives vary by role and employer."],
  ["Will I get an interview or an offer?", "An application does not guarantee an interview or offer. We contact you if there is a relevant opportunity; timelines vary."],
  ["What happens after I join?", "We stay in touch as you settle in. Talk to your scout if a role is not working out. We can discuss your situation and relevant opportunities, but cannot promise another role."],
];
export default function CandidatesPage() {
  return (
    <div className="public-site">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <header className="editorial-wrap detail-hero">
          <div>
            <h1>Find work that brings out your potential.</h1>
            <p>Customer-facing opportunities for people who are ready to learn, communicate and grow.</p>
            <div className="editorial-actions"><a className="editorial-button" href={applyHref}>Apply on WhatsApp <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4H12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a><a className="editorial-arrow" href="#after-applying">What happens next <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="detail-aside"><p className="section-label">Experience</p><p>For freshers and experienced candidates alike.</p></div>
        </header>
        <section className="editorial-band white-band" id="roles">
          <div className="editorial-wrap">
            <h2 className="section-display" id="what-we-value">What we look for.</h2>
            <div className="qualities">
              <div><h3>Clear communication.</h3><p>You can listen, understand and express yourself well in English.</p></div>
              <div><h3>Composure.</h3><p>You can stay thoughtful under pressure and work with customers.</p></div>
              <div><h3>A learning attitude.</h3><p>You’re open to feedback, new skills and unfamiliar work.</p></div>
            </div>
            <p id="how-this-works" className="support-note">Sales, business development, customer success, counselling and support. Most roles require regular office presence.</p>
          </div>
        </section>
        <section id="after-applying" className="editorial-wrap editorial-section">
          <h2 className="section-display">From application to introduction.</h2>
          <ol className="editorial-steps">
            {stages.map(([title,description], index) => <li key={title}><span className="step-number" aria-hidden="true">0{index+1}</span><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
          <p className="support-note">Your WhatsApp application opens as a draft. Review it before sending. Send follow-ups or corrections to <a href="mailto:talent@verveschool.com">talent@verveschool.com</a>.</p>
        </section>
        <section id="faq" className="editorial-band white-band">
          <div className="editorial-wrap faq-layout">
            <h2 className="section-display">A few things to know.</h2>
            <div className="editorial-faq">{faqs.map(([question,answer]) => <details key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div>
          </div>
        </section>
        <section className="editorial-wrap editorial-section information-section">
          <h2>About your information</h2>
          <p>We use the details you share to assess fit and coordinate opportunities. When we arrange an introduction, relevant information may be shared with the hiring organisation and the people involved. Ask us about what is shared or request a correction at any time.</p>
          <Link className="editorial-arrow" href="/privacy">Privacy Policy <span aria-hidden="true">→</span></Link>
        </section>
        <section className="editorial-band plum-band">
          <div className="editorial-wrap manifesto-grid"><h2>Ready to make your next move?</h2><div><p>Tell us a little about yourself. We’ll take it from there if there’s a match.</p><a className="editorial-button inverse-button" href={applyHref}>Apply on WhatsApp <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4H12V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div></div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
