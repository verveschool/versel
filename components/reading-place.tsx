"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const key = "vs-bookmark-v1";
function read() {
  try {
    const v = JSON.parse(localStorage.getItem(key) || "null");
    if (
      v &&
      typeof v.slug === "string" &&
      Number.isFinite(v.fraction) &&
      v.fraction >= 0 &&
      v.fraction <= 1
    )
      return v as { slug: string; fraction: number };
  } catch {
    /* Browser storage can be disabled. */
  }
  return null;
}
function distance() {
  const article = document.querySelector("main article");
  return Math.max(
    1,
    Math.min(
      document.documentElement.scrollHeight,
      article
        ? article.getBoundingClientRect().bottom + scrollY + 48
        : Infinity,
    ) - innerHeight,
  );
}
export function MarkPlace({ slug }: { slug: string }) {
  const [label, show] = useState("Bookmark page");
  useEffect(() => {
    if (location.hash !== "#resume") return;
    const v = read();
    if (v?.slug !== slug) return;
    const frame = requestAnimationFrame(() =>
      scrollTo({ top: distance() * v.fraction, behavior: "instant" }),
    );
    return () => cancelAnimationFrame(frame);
  }, [slug]);
  return (
    <button
      type="button"
      className="mark-place"
      aria-live="polite"
      onClick={() => {
        try {
          const fraction = Math.max(0, Math.min(1, scrollY / distance()));
          localStorage.setItem(key, JSON.stringify({ slug, fraction }));
          show("Saved · " + Math.round(fraction * 100) + "%");
        } catch {
          show("Can’t save here");
        }
        setTimeout(() => show("Bookmark page"), 2200);
      }}
    >
      {label}
    </button>
  );
}
export function Resume({
  chapters,
}: {
  chapters: { title: string; slug: string }[];
}) {
  const [place, set] = useState<ReturnType<typeof read>>(null);
  useEffect(() => {
    const sync = () => set(read());
    sync();
    window.addEventListener("pageshow", sync);
    return () => window.removeEventListener("pageshow", sync);
  }, []);
  const chapter = chapters.find((c) => c.slug === place?.slug);
  if (!chapter || !place) return null;
  return (
    <div className="resume">
      <Link href={"/book/" + chapter.slug + "#resume"}>
        Resume {chapter.title} · {Math.round(place.fraction * 100)}% →
      </Link>
      <button
        onClick={() => {
          localStorage.removeItem(key);
          set(null);
        }}
      >
        Remove bookmark
      </button>
    </div>
  );
}
