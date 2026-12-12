import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { openings } from "@/lib/openings";
import { status } from "@/lib/jobs";
import { Directory } from "@/components/directory";
import { Suspense } from "react";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Jobs",
  description:
    "Explore the day-to-day work, skills and interview questions for customer-facing roles.",
  openGraph: {
    title: "Explore jobs",
    url: "/jobs",
    description:
      "Find a role, practise interview questions and check current openings.",
    images: ["/verve-share.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore jobs",
    description:
      "Find a role, practise interview questions and check current openings.",
    images: ["/verve-share.jpg"],
  },
  alternates: { canonical: "/jobs" },
};
export default async function Jobs() {
  const { roles: jobs, offline } = await openings();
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
          {offline
            ? "Openings are temporarily unavailable. You can still explore the role guides."
            : jobs.some((j) => !j.guide)
              ? "Browse current openings and explore the work behind each role."
              : "Explore the work, practise an interview question and ask a scout about openings."}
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
