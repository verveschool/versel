import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Verveschool collects, uses, and protects information shared by candidates, hiring partners, and website visitors.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Verveschool",
    description:
      "Learn how Verveschool collects, uses, and protects information shared by candidates, hiring partners, and website visitors.",
    url: "/privacy",
    images: [
      {
        url: "/verve-share.jpg",
        width: 1200,
        height: 630,
        alt: "Verveschool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Verveschool",
    description:
      "Learn how Verveschool collects, uses, and protects information shared by candidates, hiring partners, and website visitors.",
    images: ["/verve-share.jpg"],
  },
};

const sections = [
  {
    title: "Website enquiries",
    body: "When you submit a form we store your name, phone number, email, request and any profile link you provide in our private Workspace. Executive users review these details to respond, discuss hiring or consider you for roles. You can request a correction or deletion through our contact form.",
  },
  {
    title: "Saved on this device",
    body: "Your saved roles, recent role views and book bookmark stay in this browser. You can remove a bookmark, clear recent roles or clear this site’s data in your browser settings.",
  },
  {
    title: "Information we collect",
    body: "We may collect information you share directly with us, such as your name, contact details, professional background, hiring requirements, messages, and any other information included in email, forms, or WhatsApp conversations.",
  },
  {
    title: "How we use information",
    body: "We use information to respond to inquiries, evaluate candidate fit, coordinate partner opportunities, operate hiring support, improve our website, and communicate updates related to Verveschool's services.",
  },
  {
    title: "Sharing information",
    body: "We may share relevant candidate or partner information with the people and organizations involved in a hiring process, with service providers that help us operate, or when required by law. We do not sell personal information.",
  },
  {
    title: "Retention and security",
    body: "We keep information for as long as needed for the purposes described in this policy, unless a longer period is required or permitted by law. We use reasonable safeguards, but no internet or communications system is completely secure.",
  },
  {
    title: "Your choices",
    body: "You can ask us to update, correct, or delete information you have shared with us, subject to legal, operational, and legitimate business requirements. You can also opt out of non-essential communications.",
  },
  {
    title: "Policy updates",
    body: "We may update this policy when our website, communications, or services change. The latest version will be posted on this page with the updated date.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="standard-main">
        <div className="reading-column">
          <section>
            <p className="section-kicker mb-4">Legal</p>
            <h1 className="max-w-3xl font-semibold text-foreground">
              Privacy Policy
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              This policy explains how Verveschool handles information from
              candidates, hiring partners, and website visitors.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Last updated 12 December 2026
            </p>
          </section>

          <div className="mt-16 space-y-10">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl font-semibold text-foreground">
                  {section.title}
                </h2>
                <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <section className="mt-12 rounded-lg bg-card p-6">
            <h2 className="text-2xl font-semibold text-foreground">
              Contact us
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">
              For privacy questions or requests, contact us at{" "}
              <a
                href="mailto:talent@verveschool.com"
                className="text-primary transition-colors hover:text-foreground"
              >
                talent@verveschool.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
