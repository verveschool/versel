"use client";
import { Recent } from "./role-history";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Job } from "@/lib/jobs";
import { useEffect, useState, useRef } from "react";
export function Directory({ roles }: { roles: (Job & { state: string })[] }) {
  const params = useSearchParams();
  const search = useRef<HTMLInputElement>(null);
  const fields = roles.some((r) => !r.guide) ? "" : params.get("field") || "";
  const categories = Array.from(
    new Set(roles.filter((j) => j.guide).map((j) => j.company)),
  ).sort();

  const [q, setQuery] = useState(params.get("q") || "");
  useEffect(() => {
    const sync = () =>
      setQuery(new URLSearchParams(location.search).get("q") || "");
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const city = roles.some((r) => !r.guide) ? params.get("city") || "" : "",
    fresh = params.has("fresh"),
    saved = params.has("saved");
  const [ready, markReady] = useState(false);
  const [ids, set] = useState<string[]>([]);
  const [notice, msg] = useState("");
  useEffect(() => {
    try {
      const a = JSON.parse(localStorage.getItem("vs-roles") || "[]");
      if (Array.isArray(a)) set(a);
      const sync = () => {
        try {
          set(JSON.parse(localStorage.getItem("vs-roles") || "[]"));
        } catch {
          /* Browser storage can be disabled. */
        }
      };
      window.addEventListener("storage", sync);
      return () => window.removeEventListener("storage", sync);
    } catch {
      msg("Saved roles are unavailable in this browser.");
    } finally {
      markReady(true);
    }
  }, []);
  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
    set(next);
    try {
      localStorage.setItem("vs-roles", JSON.stringify(next));
      msg(next.includes(id) ? "Role saved." : "Role removed from saved.");
    } catch {
      msg("Saved only until you leave this page.");
    }
  }
  function change(key: string, value: string) {
    msg("");
    const p = new URLSearchParams(window.location.search);
    if (value) p.set(key, value);
    else p.delete(key);
    window.history.replaceState(null, "", p.size ? "/jobs?" + p : "/jobs");
  }
  const cities = Array.from(
    new Set(roles.flatMap((j) => j.city.split(" · ")).filter(Boolean)),
  ).sort();
  const normal = (s: string) =>
    s
      .toLowerCase()
      .replaceAll("bangalore", "bengaluru")
      .replaceAll("gurgaon", "gurugram")
      .replace(/\bsdr\b/g, "sales development representative")
      .replace(/\bcsm\b/g, "customer success manager")
      .replace(/\bbda\b/g, "business development associate")
      .replaceAll("counselor", "counsellor");
  const list = roles.filter(
    (j) =>
      (!fields || (j.guide && j.company === fields)) &&
      (!city || j.city.split(" · ").includes(city)) &&
      (!fresh || j.fresh) &&
      (!saved || ids.includes(j.slug)) &&
      normal(q.trim())
        .split(/\s+/)
        .every((w) =>
          normal(
            [
              j.company,
              j.title,
              j.city,
              j.summary,
              j.profile,
              j.schedule,
              j.pay,
              ...j.work,
              ...(j.learning || []),
              j.experience,
              ...j.requirements,
            ].join(" "),
          ).includes(w),
        ),
  );
  if (!roles.length)
    return (
      <p>
        We’re updating the role directory.{" "}
        <Link href="/candidates">Share your profile →</Link>
      </p>
    );
  return (
    <>
      <div className="filters" role="search">
        <input
          type="search"
          aria-label="Search roles"
          ref={search}
          placeholder="Search roles or skills"
          value={q}
          onChange={(e) => {
            setQuery(e.target.value);
            change("q", e.target.value);
          }}
        />
        {cities.length === 0 ? (
          <select
            aria-label="Field"
            value={fields}
            onChange={(e) => change("field", e.target.value)}
          >
            <option value="">All fields</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        ) : (
          <select
            aria-label="Location"
            value={city}
            onChange={(e) => change("city", e.target.value)}
          >
            <option value="">All locations</option>
            {cities.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        )}
        <button
          aria-pressed={fresh}
          onClick={() => change("fresh", fresh ? "" : "1")}
        >
          Freshers
        </button>
        <button
          aria-pressed={saved}
          onClick={() => change("saved", saved ? "" : "1")}
        >
          Saved ({roles.filter((j) => ids.includes(j.slug)).length})
        </button>
      </div>
      <div className="count">
        <span role="status">
          {list.length} {list.length === 1 ? "role" : "roles"} {notice}
        </span>
        {params.size > 0 && (
          <button
            onClick={() => {
              search.current?.focus();
              msg("");
              setQuery("");
              window.history.replaceState(null, "", "/jobs");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {saved && !ready ? (
        <p>Loading saved roles…</p>
      ) : (
        !list.length && (
          <p>
            {saved
              ? "No saved roles here. Clear filters and use the bookmark beside a role to save it."
              : "No matches. Try a different skill or clear the filters."}
          </p>
        )
      )}
      {list.map((j) => (
        <div key={j.slug} className="jobrow">
          <Link
            href={
              "/jobs/" + j.slug + (params.size ? "?" + params.toString() : "")
            }
          >
            <div>
              <small>{j.company}</small>
              <h2>{j.title}</h2>
            </div>
            {j.guide ? (
              <p>Role guide · {j.experience}</p>
            ) : (
              <div>
                {j.city}
                <small>{j.experience}</small>
              </div>
            )}
            {!j.guide && (
              <small>
                {j.state} · {j.pay}
              </small>
            )}
          </Link>
          <button
            aria-label={"Save " + j.title + (j.guide ? "" : " at " + j.company)}
            aria-pressed={ids.includes(j.slug)}
            onClick={() => toggle(j.slug)}
          >
            <svg
              width="18"
              height="22"
              viewBox="0 0 18 22"
              fill={ids.includes(j.slug) ? "currentColor" : "none"}
              aria-hidden="true"
            >
              <path
                d="M3 2h12v17l-6-4-6 4z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      ))}
      <p className="jobsnote">
        Saved roles and recent views stay in this browser.
      </p>
      {!params.size && <Recent roles={roles} />}
    </>
  );
}
