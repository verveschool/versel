import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { jobs, status } from "@/lib/jobs";
import { Directory } from "@/components/directory";
import { Suspense } from "react";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Jobs",
  description:
    "Explore the day-to-day work, skills and interview questions for customer-facing roles.",
  alternates: { canonical: "/jobs" },
};
export default function Jobs() {
  return (
    <>
      <SiteHeader />
      <main
        className="editorial-wrap directory"
        id="main-content"
        tabIndex={-1}
      >
        <h1>Explore jobs.</h1>
        <p>
          See what each role involves and how to prepare. Ask a scout about
          current openings.
        </p>
        <Suspense fallback={<p>Loading roles…</p>}>
          <Directory
            roles={jobs
              .filter((j) => status(j) !== "Closed")
              .map((j) => ({ ...j, state: status(j) }))}
          />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
