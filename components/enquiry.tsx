"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
export function Enquiry({
  initial: kind,
  close,
  subject,
}: {
  initial: string;
  close?: () => void;
  subject: string;
}) {

  const [state, set] = useState("idle");
  const [error, show] = useState("");
  const id = useRef("");
  const heading = useRef<HTMLHeadingElement>(null);
  const candidate = kind === "candidate",
    general = kind === "contact";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (
      !String(data.name || "").trim() ||

      !String(data.phone || "").trim()
    ) {
      show("Fill in the required fields before sending.");
      return;
    }
    const phone = String(data.phone).trim();
    if (!/^\+?[0-9 ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
      show("Check your phone number and include the country code if you’re outside India.");
      return;
    }
    set("sending");
    show("");
    try {
      id.current ||= crypto.randomUUID();
      const res = await fetch("https://susanoo.verveschool.com/api/enquiries", {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          subject: subject || String(data.subject || "").trim() || (candidate ? "Candidate enquiry" : general ? "Callback" : kind === "terms" ? "Commercial terms" : "Hiring enquiry"),
          note: `Phone: ${phone}`,
          kind,
          id: id.current,
          consent: data.consent === "on",
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        set("idle");
        show(
          res.status === 429
            ? "Too many requests. Please try again in an hour."
            : res.status === 400
              ? "Check your email and any profile link, then try again."
              : "We couldn’t send this. Your details are still here. Please retry.",
        );
        return;
      }
      set("sent");
      requestAnimationFrame(() => heading.current?.focus());
    } catch {
      set("idle");
      show(
        "We couldn’t confirm delivery. Check your connection and try again.",
      );
    }
  }
  const titleId = close ? "callback-title" : undefined;
  if (state === "sent") return (
    <div role="status">
      <h1 id={titleId} ref={heading} tabIndex={-1}>Request received.</h1>
      <p>{candidate ? "A scout will call if there’s a match." : "Our team will call you about your request."}</p>
      {close ? <button className="editorial-button" onClick={close}>Done</button> :
        <Link className="editorial-arrow" href={candidate ? "/jobs" : "/"}>{candidate ? "Explore jobs" : "Back home"}</Link>}
    </div>
  );
  return (
    <>
      <h1 id={titleId}>{candidate ? "Share your profile" : kind === "terms" ? "Request terms" : kind === "hiring" ? "Hire with us" : "Request a call"}</h1>
      {subject && <p>{subject}</p>}
      <form onSubmit={submit}>
        <fieldset disabled={state === "sending"}>
          <label>Name<input name="name" autoComplete="name" maxLength={100} required /></label>
          <label>Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={30} required /></label>
          <label>{candidate || general ? "Email" : "Work email"}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
          {!subject && !general && <label>{candidate ? "Preferred role" : "Organisation"} <small>Optional</small>
            <input name="subject" autoComplete={candidate ? "off" : "organization"} maxLength={200} />
          </label>}
          {candidate && <label>LinkedIn or résumé link <small>Optional</small>
            <input name="profile" type="url" pattern="https://.+" placeholder="https://" maxLength={500} />
          </label>}
          <input type="hidden" name="website" value="" />
          <label className="agree"><input name="consent" type="checkbox" required />
            <span>I agree to be contacted about this request. <Link href="/privacy" target="_blank">Privacy policy</Link></span>
          </label>
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <button disabled={state === "sending"} className="editorial-button" type="submit">
          {state === "sending" ? "Sending…" : candidate ? "Send profile" : kind === "terms" ? "Request terms" : "Request a call"}
        </button>
      </form>
    </>
  );
}
