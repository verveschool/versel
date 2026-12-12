import Link from "next/link";
const groups = [
  [
    "Explore",
    ["Jobs", "/jobs"],
    ["Candidates", "/candidates"],
    ["Hiring partners", "/partners"],
  ],
  [
    "Verveschool",
    ["People", "/people"],
    ["Essays", "/essays"],
    ["Book", "/book"],
  ],
  [
    "Connect",
    ["Share your profile", "/contact?type=candidate"],
    ["Share a role", "/contact?type=hiring"],
    ["Contact us", "/contact"],
  ],
] as const;
export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="editorial-wrap">
        <div className="foot-head">
          <Link href="/" className="editorial-wordmark">
            <img src="/logo.png" width="30" height="30" alt="" />
            Verveschool
          </Link>
          <Link href="/workspace">
            Workspace
          </Link>
        </div>
        <div className="foot-links">
          {groups.map(([name, ...links]) => (
            <nav key={name} aria-label={name}>
              <h2>{name}</h2>
              {links.map(([label, href]) => (
                <Link key={label} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <address className="footer-contact">
          <a href="tel:+917042873035">+91 70428 73035</a>
          <a href="mailto:talent@verveschool.com">talent@verveschool.com</a>
          <span>20 H 1A, Sector 63, Noida 201301</span>
        </address>
        <div className="foot-tail">
          <p>© {new Date().getFullYear()} Jiraiya Education LLP</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
