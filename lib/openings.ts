import { cache } from "react";
import { jobs, status, type Job } from "./jobs";
const lines = (text: string) =>
  text
    .split(/\r?\n/)
    .map((v) => v.trim())
    .filter(Boolean);
export function toOpening(row: Record<string, unknown>): Job | null {
  if (!row || !/^[a-f0-9-]{36}$/i.test(String(row.id))) return null;
  const keys = [
    "company",
    "profile",
    "title",
    "city",
    "experience",
    "schedule",
    "pay",
    "summary",
    "duties",
    "criteria",
    "learning",
    "deadline",
  ];
  if (
    keys.some((k) => typeof row[k] !== "string" || !(row[k] as string).trim())
  )
    return null;
  const r = row as Record<string, string>;
  const job: Job = {
    slug: "opening-" + r.id,
    company: r.company,
    profile: r.profile,
    title: r.title,
    city: r.city,
    experience: r.experience,
    schedule: r.schedule,
    pay: r.pay,
    summary: r.summary,
    work: lines(r.duties),
    requirements: lines(r.criteria),
    learning: lines(r.learning),
    fresh: row.fresh === true,
    openThrough: r.deadline,
    published: true,
  };
  return status(job) === "Open" ? job : null;
}
export const openings = cache(async () => {
  try {
    if (
      process.env.VERCEL_ENV !== "production" &&
      !process.env.LOCAL_OPENINGS_URL
    )
      return { roles: jobs, offline: false };
    const url =
      process.env.VERCEL_ENV === "production"
        ? "https://susanoo.verveschool.com/api/openings"
        : process.env.LOCAL_OPENINGS_URL!;
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw Error();
    const list = await res.json();
    if (!Array.isArray(list)) throw Error();
    const published = list.map(toOpening).filter((r): r is Job => !!r);
    return { roles: [...published, ...jobs], offline: false };
  } catch {
    return { roles: jobs, offline: true };
  }
});
