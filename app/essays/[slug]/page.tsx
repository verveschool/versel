import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import {
  formatWritingDate,
  getAllWriting,
  getWritingBySlug,
  getWritingSlugs,
} from "@/lib/writing";
import { MarkdownRenderer } from "@/lib/markdown";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = "https://www.verveschool.com";

const publisherJsonLd = {
  "@type": "Organization",
  name: "Verveschool",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
};

type EssayPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getWritingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EssayPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!getWritingSlugs().includes(slug)) {
    return {};
  }

  const piece = getWritingBySlug(slug);

  return {
    title: piece.title,
    description: piece.description,
    authors: [{ name: piece.author }],
    alternates: {
      canonical: `/essays/${piece.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: piece.title,
      description: piece.description,
      images: [`/share/essays/${piece.slug}`],
    },
    openGraph: {
      title: piece.title,
      description: piece.description,
      type: "article",
      url: `/essays/${piece.slug}`,
      images: [`/share/essays/${piece.slug}`],
      publishedTime: piece.date,
      authors: [piece.author],
    },
  };
}

export default async function EssayPage({ params }: EssayPageProps) {
  const { slug } = await params;

  if (!getWritingSlugs().includes(slug)) {
    notFound();
  }

  const piece = getWritingBySlug(slug);
  const canonicalUrl = `${siteUrl}/essays/${piece.slug}`;
  const essayJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: piece.title,
    description: piece.description,
    author: {
      "@type": "Person",
      name: piece.author,
    },
    datePublished: piece.date,
    url: canonicalUrl,
    mainEntityOfPage: canonicalUrl,
    publisher: publisherJsonLd,
    image: `${siteUrl}/share/essays/${piece.slug}`,
  };
  const relatedPieces = getAllWriting()
    .filter((other) => other.slug !== piece.slug)
    .sort(
      (a, b) =>
        Number(b.category === piece.category) -
        Number(a.category === piece.category),
    )
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <Script
        id={`essay-jsonld-${piece.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(essayJsonLd) }}
      />

      <main id="main-content" tabIndex={-1} className="standard-main">
        <article className="reading-column">
          <Link
            href="/essays"
            className="mb-10 inline-flex text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            ← all essays
          </Link>
          <header className="mb-12">
            <h1 className="mb-8 font-serif text-foreground">{piece.title}</h1>
            <p className="mb-8 text-lg leading-8 text-muted-foreground">
              {piece.description}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span>{formatWritingDate(piece.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{piece.readingTime}</span>
              <span aria-hidden="true">·</span>
              <span>by {piece.author}</span>
            </div>
          </header>

          <MarkdownRenderer content={piece.content} />
        </article>

        {relatedPieces.length ? (
          <section className="reading-column mt-16">
            <h2>Keep reading</h2>
            <div className="grid">
              {relatedPieces.map((relatedPiece) => (
                <Link
                  key={relatedPiece.slug}
                  href={`/essays/${relatedPiece.slug}`}
                  className="row-link"
                >
                  {relatedPiece.title}
                  <span>→</span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  );
}
