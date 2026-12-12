import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PartnerLogos } from "@/components/partner-logos";

export const metadata = {
  title: { absolute: "Verveschool | The world moves for those who do." },
  description:
    "Explore roles in sales, education and customer service or hire with Verveschool.",
  alternates: { canonical: "/" },
};
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="editorial-wrap landing">
        <section className="opening">
          <div>
            <h1>
              The world moves
              <br /> for those who do.
            </h1>
            <p>Find your next role or the next person on your team.</p>
            <div className="editorial-actions">
              <Link className="editorial-button" href="/candidates">
                Find work
              </Link>
              <Link className="editorial-arrow" href="/partners">
                Hire with us
              </Link>
            </div>
          </div>
          <div className="sculpture">
            <Image
              unoptimized
              fill
              priority
              src="/brand/match.webp"
              alt=""
              sizes="(max-width:680px) 80vw, 400px"
            />
          </div>
        </section>
        <div className="proof-section">
          <PartnerLogos />
        </div>
        <nav className="home-index" aria-label="Explore Verveschool">
          {[
            ["Jobs", "Explore the work and practise for interviews.", "/jobs"],
            [
              "Candidates",
              "How introductions work and what to expect.",
              "/candidates",
            ],
            [
              "Hiring partners",
              "Share a role and meet your next hire.",
              "/partners",
            ],
            ["People", "Meet the team behind Verveschool.", "/people"],
            ["Essays", "Notes on hiring, sales and running a team.", "/essays"],
            ["Book", "Read Hope Is the Enemy by A. Duggal.", "/book"],
            ["Workspace", "Sign in to manage hiring.", "/workspace"],
            ["Contact", "Send a question to the team.", "/contact"],
          ].map(([label, detail, url]) => (
            <Link key={url} href={url}>
              <div>
                <strong>{label}</strong>
                <span>{detail}</span>
              </div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
