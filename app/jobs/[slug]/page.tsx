import { jobs, status, enquiry } from "@/lib/jobs";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShareRole } from "@/components/share-role";
import { notFound } from "next/navigation";
import Link from "next/link";
export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
async function getRole({ params }: Props) {
  const { slug } = await params;
  return jobs.find((j) => j.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const j = await getRole(props);
  const title = j.title + " at " + j.company;
  const url = "/jobs/" + j.slug;
  return {
    title,
    description: j.summary,
    alternates: { canonical: url },
    openGraph: { title, url, description: j.summary },
    twitter: { title, description: j.summary },
    robots: { index: !!j.published && status(j) === "Open" },
  };
}
export default async function Description(props: Props) {
  const j = await getRole(props),
    state = status(j);
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="editorial-wrap jd">
        <Link className="editorial-arrow" href="/jobs">
          ← All jobs
        </Link>
        <p className="employer">{j.company}</p>
        <h1>{j.title}</h1>
        <p>{j.summary}</p>
        <div className="facts">
          {[
            ["Location", j.city],
            ["Experience", j.experience],
            ["Schedule", j.schedule],
            [
              "Compensation",
              j.pay ||
                (!j.published
                  ? "Example only"
                  : "Ask a scout for the current range."),
            ],
          ].map(([k, v]) => (
            <div key={k}>
              <small>{k}</small>
              {v}
            </div>
          ))}
        </div>
        {state === "Check availability" && (
          <p className="jobsnote">
            Current openings and terms need confirmation. Ask a scout before
            applying.
          </p>
        )}
        <div className="editorial-actions">
          {!j.published ? (
            <Link className="editorial-button" href="/candidates">
              Find similar roles
            </Link>
          ) : state === "Closed" ? (
            <strong>Applications closed</strong>
          ) : (
            <a className="editorial-button" href={enquiry(j)}>
              {state === "Open" ? "Apply" : "Check availability"} on WhatsApp
            </a>
          )}
          <ShareRole />
        </div>
        {[j.work, j.requirements].map((lines, i) => (
          <section key={i}>
            <h2>{i ? "What you’ll need" : "What you’ll do"}</h2>
            <ul>
              {lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        ))}
        <div className="editorial-actions">
          <Link className="editorial-arrow" href="/candidates#after-applying">
            How applications work →
          </Link>
          <Link className="editorial-arrow" href="/privacy">
            Privacy
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
