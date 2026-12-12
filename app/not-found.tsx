import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        tabIndex={-1}
        className="editorial-wrap directory"
      >
        <p className="text-primary">404</p>
        <h1>We can’t find that page.</h1>
        <p className="mt-4 text-muted-foreground">
          The link may have changed or the role may have closed.
        </p>
        <div className="upgrade-actions">
          <Link className="verve-primary upgrade-button" href="/jobs">
            Explore jobs
          </Link>
          <Link className="upgrade-text-link" href="/">
            Back home →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
