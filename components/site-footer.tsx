import Link from "next/link";
const links = [
["Jobs", "/jobs"],
["Candidates", "/candidates"],
["Hiring partners", "/partners"],
["People", "/people"],
["Essays", "/essays"],
["Book", "/book"],
["Share your profile", "/contact?type=candidate"],
["Share a role", "/contact?type=hiring"],
["Contact us", "/contact"],
] as const;
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="editorial-wrap">

          <Link href="/" className="editorial-wordmark">
            <img src="/logo.png" width="30" height="30" alt="" />
            Verveschool
          </Link>
          <address>
            <a href="tel:+917042873035">+91 70428 73035</a>
            <a href="mailto:talent@verveschool.com">talent@verveschool.com</a>
            <a href="https://www.google.com/maps/search/?api=1&amp;query=20+H+1A+Sector+63+Noida+201301" target="_blank" rel="noopener noreferrer">
              20 H 1A, Sector 63, Noida, Uttar Pradesh 201301
            </a>
          </address>
        <details>
          <summary>Explore Verveschool
            <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </summary>
          <nav aria-label="Site directory">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
        </details>
        <div className="foot-tail">
          <p>© {new Date().getFullYear()} Jiraiya Education LLP</p>
          <nav aria-label="Legal">
            <Link href="/workspace">Workspace</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
