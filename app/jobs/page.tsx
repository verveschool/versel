import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { jobs, status } from "@/lib/jobs";
import { Directory } from "@/components/directory";
import { Suspense } from "react";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Jobs",
  description: "Search role descriptions by company, city or experience.",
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
          {jobs.length && !jobs[0].published
            ? "These examples show how the directory works. They aren’t open vacancies."
            : "Find a role by company, location or skill."}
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
