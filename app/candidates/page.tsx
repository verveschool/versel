import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Candidates",
  description:
    "Find customer-facing opportunities with Verveschool, from application to employer introduction.",
  openGraph: {
    title: "Find your next role",
    url: "/candidates",
    description:
      "Prepare for interviews and share your profile with a Verveschool scout.",
    images: ["/social.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Find your next role",
    description:
      "Prepare for interviews and share your profile with a Verveschool scout.",
    images: ["/social.png"],
  },
  alternates: { canonical: "/candidates" },
};

const applyHref =
  "https://wa.me/917042873035?text=" +
  encodeURIComponent(
    "Hi Verveschool,\n\nI would like to apply for customer-facing roles.\n\nName:\nCity:\nCurrent role:\nYears of experience:\nLinkedIn:\nResume:\nWhy do you think you would do well in a customer-facing role?",
  );
const stages = [
  [
    "We read your application",
    "We compare your experience, location and interests with the roles employers are filling.",
  ],
  [
    "Meet your scout",
    "If a role looks promising, a recruiter from Verveschool calls you to discuss the work. Ask about pay, hours and the interview process.",
  ],
  [
    "Meet the hiring team",
    "If you decide to go ahead and make the shortlist, we arrange an introduction. The employer runs the interview and makes the hiring decision.",
  ],
];
const faqs = [
  [
    "Do I need previous experience?",
    "No. We work with freshers as well as experienced candidates. We look for clear communication, sincere intent and a willingness to learn.",
  ],
  [
    "Can I work remotely?",
    "Most roles involve regular office presence. Flexibility, compensation and incentives vary by role and employer.",
  ],
  [
    "Will I get an interview or an offer?",
    "An application does not guarantee an interview or offer. We contact you if there is a relevant opportunity; timelines vary.",
  ],
  [
    "What happens after I join?",
    "We stay in touch as you settle in. Talk to your scout if a role is not working out. We can discuss your situation and relevant opportunities, but cannot promise another role.",
  ],
];
export default function CandidatesPage() {
  return (
    <div className="public-site">
      <SiteHeader />
      <main className="reading" id="main-content" tabIndex={-1}>
        <header className="editorial-wrap detail-hero">
          <div>
            <h1>Find your next role.</h1>
            <p>
              Choose a role. See what a day on the job looks like and try a
              question you might hear in an interview.
            </p>
            <div className="editorial-actions">
              <Link className="editorial-button" href="/jobs">
                Explore jobs
              </Link>
              <a className="editorial-arrow" href={applyHref}>
                Apply on WhatsApp{" "}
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
        </header>
        <section className="editorial-band white-band" id="roles">
          <div className="editorial-wrap">
            <h2 className="section-display" id="what-we-value">
              How to prepare
            </h2>
            <p id="how-this-works" className="reading-copy">
              Think of a time someone was unhappy with a service. How did you
              find out what went wrong? What did you say to them? What would you
              do differently now?
            </p>
            <p className="reading-copy">
              Try answering in English. Ask a friend where you lost them. Then
              tell the story again. We pay attention to what changes between
              those two attempts.
            </p>
          </div>
        </section>
        <section className="editorial-wrap editorial-section">
          <h2 className="section-display">Before the interview</h2>
          <p className="reading-copy">
            Ask your scout what the first month looks like. Check the working
            days, office location and how much of the pay depends on targets.
          </p>
          <Link
            className="editorial-arrow"
            href="/essays/hiring-is-about-predicting-growth"
          >
            How we think about hiring →
          </Link>
        </section>
        <section
          id="after-applying"
          className="editorial-wrap editorial-section"
        >
          <h2 className="section-display">After you apply</h2>
          <ol className="editorial-steps">
            {stages.map(([title, description], index) => (
              <li key={title}>
                <span className="step-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <p className="support-note">
            Your WhatsApp application opens as a draft. Review it before
            sending. Send corrections to{" "}
            <a href="mailto:talent@verveschool.com">talent@verveschool.com</a>.
          </p>
        </section>
        <section id="faq" className="editorial-band white-band">
          <div className="editorial-wrap faq-layout">
            <h2 className="section-display">Questions about applying</h2>
            <div className="editorial-faq">
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <span aria-hidden="true">＋</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="editorial-wrap editorial-section information-section">
          <h2>About your information</h2>
          <p>
            We use the details you share to assess fit and coordinate
            opportunities. When we arrange an introduction, relevant information
            may be shared with the hiring organisation and the people involved.
            Ask us about what is shared or request a correction at any time.
          </p>
          <Link className="editorial-arrow" href="/privacy">
            Privacy Policy <span aria-hidden="true">→</span>
          </Link>
        </section>
        <section className="editorial-band plum-band">
          <div className="editorial-wrap manifesto-grid">
            <h2>Share your profile</h2>
            <div>
              <p>
                Send your résumé and city. A scout will contact you if a role
                fits.
              </p>
              <a className="editorial-button inverse-button" href={applyHref}>
                Apply on WhatsApp{" "}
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
