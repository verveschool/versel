"use client";
import { useState } from "react";
export function ShareRole({ guide }: { guide?: boolean }) {
  const initial = guide ? "Copy role link" : "Copy JD link";
  const [label, set] = useState(initial);
  const [url, show] = useState("");
  return (
    <>
      <button
        className="editorial-arrow"
        aria-live="polite"
        onClick={async () => {
          const link = location.origin + location.pathname;
          try {
            await navigator.clipboard.writeText(link);
            show("");
            set("Link copied");
            setTimeout(() => set(initial), 2200);
          } catch {
            show(link);
          }
        }}
      >
        {label}
      </button>
      {url && (
        <input
          readOnly
          aria-label="Role link"
          value={url}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}
