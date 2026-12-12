"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
const options: Record<string, string> = {
  contact: "Ask a question",
  candidate: "Share my profile",
  hiring: "Share a hiring brief",
  terms: "Request commercial terms",
};
export function Enquiry({
  initial,
  subject,
}: {
  initial: string;
  subject: string;
}) {
  const [kind, change] = useState(initial);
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
      !String(data.subject || "").trim() ||
      ((general || kind === "hiring") && !String(data.note || "").trim())
    ) {
      show("Fill in the required fields before sending.");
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
  if (state === "sent")
    return (
      <div role="status">
        <h1 ref={heading} tabIndex={-1}>
          {candidate
            ? "Profile received."
            : kind === "hiring"
              ? "Brief received."
              : "Message received."}
        </h1>
        <p>
          {candidate
            ? "A scout will email you if there’s a match."
            : "Your message is in the team’s inbox. We’ll reply by email."}
        </p>
        <Link className="editorial-arrow" href={candidate ? "/jobs" : "/"}>
          {candidate ? "Explore jobs" : "Back home"}
        </Link>
      </div>
    );
  return (
    <>
      <h1>
        {candidate
          ? "Share your profile."
          : kind === "hiring"
            ? "Who are you hiring?"
            : kind === "terms"
              ? "Request terms."
              : "Get in touch."}
      </h1>
      <p>
        {candidate
          ? "Tell us what you’d like to do next. A scout will read your profile."
          : kind === "terms"
            ? "Give us a little context so we can discuss fees, payment and replacement terms."
            : kind === "hiring"
              ? "What will the person do in their first month? A short brief is enough."
              : "Send a message straight to the Verveschool team."}
      </p>
      <form onSubmit={submit}>
        <fieldset disabled={state === "sending"}>
          <label>
            I’d like to
            <select
              value={kind}
              onChange={(e) => {
                change(e.target.value);
                show("");
              }}
            >
              {Object.entries(options).map(([k, v]) => (
                <option value={k} key={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            Name
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            {candidate || general ? "Email" : "Work email"}
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </label>
          <label key={kind}>
            {candidate
              ? "Role you’re interested in"
              : general
                ? "Subject"
                : "Organisation"}
            <input
              name="subject"
              defaultValue={kind === initial ? subject : ""}
              autoComplete={candidate || general ? "off" : "organization"}
              maxLength={200}
              required
            />
          </label>
          {candidate && (
            <label>
              LinkedIn or résumé link <small>Optional</small>
              <input
                name="profile"
                type="url"
                pattern="https://.+"
                placeholder="https://"
                maxLength={500}
              />
            </label>
          )}
          <label>
            {candidate
              ? "City, experience and availability"
              : general
                ? "Message"
                : kind === "terms"
                  ? "Hiring plans"
                  : "Role, location, pay and openings"}
            {(candidate || kind === "terms") && <small> Optional</small>}
            <textarea
              key={kind}
              name="note"
              rows={4}
              required={general || kind === "hiring"}
              maxLength={2000}
            />
          </label>
          <input
            type="text"
            hidden
            aria-hidden="true"
            tabIndex={-1}
            autoComplete="off"
            name="website"
          />
          <label className="agree">
            <input name="consent" type="checkbox" required />I agree to
            Verveschool using these details to respond to my request.
          </label>
          <Link className="policy-link" href="/privacy" target="_blank">
            Privacy policy
          </Link>
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <button
          disabled={state === "sending"}
          className="editorial-button"
          type="submit"
        >
          {state === "sending"
            ? "Sending…"
            : candidate
              ? "Send profile"
              : kind === "hiring"
                ? "Send hiring brief"
                : kind === "terms"
                  ? "Request terms"
                  : "Send message"}
        </button>
      </form>
    </>
  );
}
