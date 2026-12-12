import type { ReactNode } from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Candidates",
  description:
    "Apply for customer-facing roles with companies that value communication, ownership, and long-term growth.",
  alternates: {
    canonical: "/candidates",
  },
  openGraph: {
    title: "Candidates | Verveschool",
    description:
      "Apply for customer-facing roles with companies that value communication, ownership, and long-term growth.",
    url: "/candidates",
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
    title: "Candidates | Verveschool",
    description:
      "Apply for customer-facing roles with companies that value communication, ownership, and long-term growth.",
    images: ["/verve-share.jpg"],
  },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
