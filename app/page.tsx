import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PartnerLogos } from "@/components/partner-logos";
import { jobs as catalogue, status } from "@/lib/jobs";

export const dynamic = "force-dynamic";
export const metadata = {
  title: { absolute: "Verveschool | The world moves for those who do." },
  description:
    "Explore roles in sales, education and customer service or hire with Verveschool.",
  alternates: { canonical: "/" },
};
export default function Home() {
  const jobs = catalogue.filter((job) => status(job) !== "Closed");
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
            <p>
              Explore roles in sales, education and customer care. Talk to a
              scout about the ones that fit.
            </p>
            <div className="editorial-actions">
              <Link
                className="editorial-button"
                href={jobs.length ? "/jobs" : "/candidates"}
              >
                {jobs.length ? "Explore jobs" : "For candidates"}
              </Link>
              <Link className="editorial-arrow" href="/partners">
                Hire with us →
              </Link>
            </div>
          </div>
          <div className="sculpture">
            <Image
              fill
              priority
              src="/brand/match.webp"
              alt=""
              sizes="(max-width:680px) 80vw, 400px"
            />
          </div>
        </section>
        {jobs.length > 0 && (
          <section className="featured">
            <div className="count">
              <h2>
                {jobs[0].published ? "Job descriptions" : "Example roles"}
              </h2>
              <Link className="editorial-arrow" href="/jobs">
                View all {jobs.length} →
              </Link>
            </div>
            {jobs.slice(0, 3).map((j) => (
              <Link key={j.slug} href={"/jobs/" + j.slug}>
                <span>{j.company}</span>
                <strong>{j.title}</strong>
                <small>{j.city}</small>
                <span aria-hidden="true">›</span>
              </Link>
            ))}
          </section>
        )}
        <section className="proof-section">
          <h2>Organisations we’ve worked with</h2>
          <PartnerLogos />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
