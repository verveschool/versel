"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
const key = "vs-history";
export function RoleActions({ slug }: { slug: string }) {
  const [saved, save] = useState(false),
    [message, show] = useState("");
  useEffect(() => {
    try {
      const recent = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(
        key,
        JSON.stringify(
          [slug, ...recent.filter((v: string) => v !== slug)].slice(0, 4),
        ),
      );
      const sync = () =>
        save(
          JSON.parse(localStorage.getItem("vs-roles") || "[]").includes(slug),
        );
      sync();
      window.addEventListener("storage", sync);
      return () => window.removeEventListener("storage", sync);
    } catch {
      show("Saving is unavailable in this browser.");
    }
  }, [slug]);
  return (
    <>
      <button
        className="editorial-arrow"
        aria-pressed={saved}
        onClick={() => {
          try {
            const ids: string[] = JSON.parse(
              localStorage.getItem("vs-roles") || "[]",
            );
            const was = ids.includes(slug);
            localStorage.setItem(
              "vs-roles",
              JSON.stringify(
                was ? ids.filter((v) => v !== slug) : [...ids, slug],
              ),
            );
            save(!was);
          } catch {
            show("Saving is unavailable in this browser.");
          }
        }}
      >
        {saved ? "✓ Saved" : "Save role"}
      </button>
      {message && <small role="status">{message}</small>}
    </>
  );
}
export function Recent({
  roles,
}: {
  roles: { slug: string; title: string }[];
}) {
  const [ids, set] = useState<string[]>([]);
  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(data)) set(data);
    } catch {
      /* Browser storage can be disabled. */
    }
  }, []);
  const items = ids
    .map((id) => roles.find((r) => r.slug === id))
    .filter((r) => !!r);
  if (!items.length) return null;
  return (
    <section className="recent">
      <div className="count">
        <h2>Recently viewed</h2>
        <button
          onClick={() => {
            try {
              localStorage.removeItem(key);
              set([]);
            } catch {
              /* Browser storage can be disabled. */
            }
          }}
        >
          Clear history
        </button>
      </div>
      {items.map((j) => (
        <Link className="row-link" key={j.slug} href={"/jobs/" + j.slug}>
          {j.title}
          <span>→</span>
        </Link>
      ))}
    </section>
  );
}
