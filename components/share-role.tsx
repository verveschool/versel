"use client";
import { useState } from "react";
export function ShareRole() {
  const [label, set] = useState("Copy JD link");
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
            set("Link copied");
            setTimeout(() => set("Copy JD link"), 2200);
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
          aria-label="JD link"
          value={url}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  );
}
