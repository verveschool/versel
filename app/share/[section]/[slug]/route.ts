import { ImageResponse } from "next/og";
import { createElement as h } from "react";
import { jobs } from "@/lib/jobs";
import { getAllWriting } from "@/lib/writing";
import { getAllBookChapters } from "@/lib/book";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ section: string; slug: string }> },
) {
  const { section, slug } = await params;
  const source =
    section === "essays"
      ? getAllWriting()
      : section === "book"
        ? getAllBookChapters()
        : section === "jobs"
          ? jobs
          : [];
  const entry = source.find((e) => e.slug === slug);
  if (!entry) return new Response(null, { status: 404 });
  const label =
    section === "essays"
      ? "Essays"
      : section === "jobs"
        ? "Role guide"
        : "Hope Is the Enemy";
  return new ImageResponse(
    h(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          width: "100%",
          background: "#19191c",
          color: "#fafafa",
          padding: "72px 84px",
          fontFamily: "sans-serif",
        },
      },
      h(
        "div",
        { style: { fontSize: 42, letterSpacing: "-2px" } },
        "Verveschool",
      ),
      h(
        "div",
        {
          style: {
            fontSize: entry.title.length > 50 ? 66 : 82,
            letterSpacing: "-3px",
            lineHeight: 1.07,
            fontWeight: 700,
          },
        },
        entry.title,
      ),
      h("div", { style: { fontSize: 34, color: "#c8b5ff" } }, label),
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=3600" },
    },
  );
}
