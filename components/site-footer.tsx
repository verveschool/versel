import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="editorial-footer">
      <div className="editorial-wrap">
        <div className="footer-top">
          <div><Link href="/" className="editorial-wordmark">Verveschool</Link><p>The world moves for those who do.</p></div>
          <nav aria-label="Company"><p className="section-label">Company</p><Link href="/jobs">Jobs</Link><Link href="/candidates">Candidates</Link><Link href="/partners">Hiring partners</Link><Link href="/people">People</Link></nav>
          <nav aria-label="Resources"><p className="section-label">Read and explore</p><Link href="/essays">Essays</Link><Link href="/book">Hope Is the Enemy</Link><Link href="/workspace">Workspace</Link></nav>
          <div><p className="section-label">Get in touch</p><a href="mailto:talent@verveschool.com">talent@verveschool.com</a><a href="https://wa.me/917042873035">+91 70428 73035</a><address>20, H-1/A, Sec 63, Noida 201301</address></div>
        </div>
        <div className="footer-bottom"><p>© 2026 JIRAIYA EDUCATION LLP</p><nav aria-label="Legal"><Link href="/terms">Terms of Use</Link><Link href="/privacy">Privacy Policy</Link></nav></div>
      </div>
    </footer>
  )
}
