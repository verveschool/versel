import { openings } from "@/lib/openings";
import { RoleActions } from "@/components/role-history";
import { jobs, status, paths } from "@/lib/jobs";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ShareRole } from "@/components/share-role";
import { notFound } from "next/navigation";
import Link from "next/link";
export const dynamic = "force-dynamic";
type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  params: Promise<{ slug: string }>;
};
async function getRole({ params }: Props) {
  const { slug } = await params;
  if (!slug.startsWith("opening-"))
    return jobs.find((j) => j.slug === slug) ?? notFound();
  const { roles, offline } = await openings();
  if (offline) throw Error("Listings temporarily unavailable");
  return roles.find((j) => j.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const j = await getRole(props);
  const title = j.guide
    ? j.title + " | Role guide"
    : j.title + " at " + j.company;
  const url = "/jobs/" + j.slug;
  return {
    title,
    description: j.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      url,
      images: [j.guide ? `/share/jobs/${j.slug}` : "/verve-share.jpg"],
      description: j.summary,
    },
    twitter: {
      card: "summary_large_image",
      images: [j.guide ? `/share/jobs/${j.slug}` : "/verve-share.jpg"],
      title,
      description: j.summary,
    },
    robots: { index: !!j.guide || (!!j.published && status(j) === "Open") },
  };
}
export default async function Description(props: Props) {
  const j = await getRole(props),
    state = status(j);
  const path = paths[j.slug];
  const filters = new URLSearchParams();
  const query = await props.searchParams;
  for (const key of ["q", "fresh", "saved", "city", "field"]) {
    const value = query[key];
    if (typeof value === "string" && value) filters.set(key, value);
  }

  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="editorial-wrap jd">
        <Link
          className="editorial-arrow"
          href={filters.size ? "/jobs?" + filters : "/jobs"}
        >
          ← {filters.size ? "Back to results" : "All jobs"}
        </Link>
        <p className="employer">
          {j.company}
          {j.guide && " · Role guide"}
        </p>
        <h1>{j.title}</h1>
        <p>{j.summary}</p>
        <div className="editorial-actions">
          <RoleActions slug={j.slug} />
          <ShareRole guide={j.guide} />
        </div>
        {j.profile && (
          <section>
            <h2>About {j.company}</h2>
            <p>{j.profile}</p>
          </section>
        )}
        {!j.guide && (
          <div className="facts">
            {[
              ["Location", j.city],
              ["Experience", j.experience],
              ["Schedule", j.schedule],
              ["Apply by", j.openThrough],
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
        )}
        {state === "Check availability" && (
          <p className="jobsnote">
            Current openings and terms need confirmation. Ask a scout before
            applying.
          </p>
        )}
        <section>
          <h2>What you’ll do</h2>
          <ul>
            {j.work.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
        {j.learning && (
          <section>
            <h2>How you’ll learn</h2>
            {j.learning.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </section>
        )}
        {j.requirements.length > 0 && (
          <section>
            <h2>What you’ll need</h2>
            <ul>
              {j.requirements.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        )}
        {path && (
          <section>
            <h2>Where this can lead</h2>
            <p>{path.next}</p>
          </section>
        )}
        {j.practice && (
          <section className="practice">
            <h2>Try an interview question</h2>
            <p>{j.practice}</p>
            {path && (
              <details>
                <summary>How to approach it</summary>
                <p>{path.tip}</p>
              </details>
            )}
          </section>
        )}
        <section>
          <h2>{j.guide ? "Interested in this role?" : "Next steps"}</h2>
          {j.guide && (
            <p>
              Share your profile to ask a scout about employers, locations and
              pay.
            </p>
          )}
          <div className="editorial-actions">
            {state === "Closed" ? (
              <strong>Applications closed</strong>
            ) : (
              <Link
                className="editorial-button"
                href={
                  "/contact?type=candidate&role=" +
                  encodeURIComponent(
                    j.guide ? j.title : j.title + " at " + j.company,
                  )
                }
              >
                {j.guide ? "Ask about openings" : "Apply now"}
              </Link>
            )}
          </div>
        </section>
        <div className="editorial-actions">
          <Link className="editorial-arrow" href="/candidates#after-applying">
            How applications work →
          </Link>
          <Link className="editorial-arrow" href="/privacy">
            Privacy
          </Link>
        </div>
        {path && (
          <section>
            <h2>Related roles</h2>
            {path.related.map((slug) => (
              <Link className="row-link" href={"/jobs/" + slug} key={slug}>
                {jobs.find((j) => j.slug === slug)?.title}
                <span>→</span>
              </Link>
            ))}
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
