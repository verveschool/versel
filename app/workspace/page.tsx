import type { Metadata } from "next";
import Image from "next/image";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const description =
  "Track a role from the first hiring brief to the day someone joins.";

export const metadata: Metadata = {
  title: "Verveschool Workspace",
  description,
  alternates: { canonical: "/workspace" },
  openGraph: { title: "Verveschool Workspace", description, url: "/workspace" },
};

const capabilities = [
  {
    title: "Hiring and introductions",
    description:
      "Keep hiring requirements, candidate introductions, interview outcomes, and placements connected.",
  },
  {
    title: "Partner relationships",
    description:
      "Review the roles a partner needs to fill and the agreements behind them.",
  },
  {
    title: "Financial operations",
    description:
      "Invoice tracking and payment reconciliation are planned. Live financial posting is unavailable.",
  },
  {
    title: "Ownership and history",
    description:
      "Record who owns the next action, what was decided, and the evidence behind changes.",
  },
];

export default function WorkspacePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="upgrade-main">
        <header className="workspace-intro">
          <h1>Verveschool Workspace</h1>
          <p className="page-lede">{description}</p>
          <div className="upgrade-actions">
            <a
              className="verve-primary upgrade-button"
              href="#workspace-access"
            >
              Workspace access
            </a>
            <a
              className="upgrade-text-link"
              href="https://susanoo.verveschool.com/"
            >
              Sign in to Workspace <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <figure className="workspace-preview">
          <Image
            src="/workspace-demo.webp"
            alt="Workspace requirements view showing a role alongside its partner, owner, and review status"
            width={1140}
            height={640}
            sizes="(max-width: 1200px) 88vw, 1060px"
          />
          <figcaption>Example requirements with sample data.</figcaption>
        </figure>

        <section
          className="upgrade-section"
          aria-labelledby="workspace-purpose"
        >
          <h2 id="workspace-purpose">Inside Workspace</h2>
          <div className="workspace-capabilities">
            {capabilities.map((capability) => (
              <div key={capability.title}>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="workspace-access"
          className="upgrade-section workspace-access"
          aria-labelledby="access-title"
        >
          <h2 id="access-title">Authorized access</h2>
          <p>
            Sign in with the account Verveschool set up for you. Partners can
            see only the records shared with them.
          </p>
          <div className="upgrade-actions">
            <a
              className="verve-primary upgrade-button"
              href="https://susanoo.verveschool.com/"
            >
              Sign in <span aria-hidden="true">↗</span>
            </a>
            <a
              className="upgrade-text-link"
              href="mailto:talent@verveschool.com?subject=VerveSchool%20Workspace%20access"
            >
              Contact VerveSchool about access
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
