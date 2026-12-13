"use client";
import { useEffect, useRef, useState } from "react";
import { hiringPartners } from "@/lib/hiring";

const marks = [
  { name: "Akrys AI", src: "/logos/akrys-ai.webp" },
  { name: "Meritshot", src: "/logos/meritshot.webp" },
  { name: "Cerebrate Solutions", src: "/logos/cerebrate.webp" },
  { name: "Ikigai School of AI", src: "/logos/ikigai.webp" },
  ...hiringPartners.map((p) =>
    p.name === "Leverage Edu"
      ? { ...p, src: "/logos/leverage-current.webp" }
      : p,
  ),
];
const priority = [
  "Project Studio",
  "Scaler",
  "Akrys AI",
  "YesMadam",
  "Meritshot",
  "University Living",
  "Cerebrate Solutions",
  "Vedantu",
  "Ikigai School of AI",
  "Leverage Edu",
];
const ordered = [
  ...priority.map((name) => marks.find((m) => m.name === name)!),
  ...marks.filter((m) => !priority.includes(m.name)),
];
export function PartnerLogos() {
  const track = useRef<HTMLDivElement>(null),
    position = useRef(0),
    drag = useRef<number | null>(null);
  const [paused, pause] = useState(true);
  const hover = useRef(false);
  const stepping = useRef(0);
  const paint = () => {
    const el = track.current;
    if (!el) return;
    const w = el.scrollWidth / 2;
    if (!w) return;
    position.current = ((position.current % w) + w) % w;
    el.style.transform = "translate3d(" + -position.current + "px,0,0)";
  };
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      pause(media.matches);
    }
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("resize", paint);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("resize", paint);
      cancelAnimationFrame(stepping.current);
    };
  }, []);
  useEffect(() => {
    if (paused) return;
    let handle = 0,
      last = 0;
    function tick(t: number) {
      if (
        !hover.current &&
        drag.current === null &&
        !stepping.current &&
        last
      ) {
        position.current += Math.min(50, t - last) * 0.028;
        paint();
      }
      last = t;
      handle = requestAnimationFrame(tick);
    }
    const obs = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(handle);
      last = 0;
      if (entry.isIntersecting) handle = requestAnimationFrame(tick);
    });
    obs.observe(track.current!);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(handle);
    };
  }, [paused]);
  function step(dir: number) {
    cancelAnimationFrame(stepping.current);
    const amount =
      ((track.current?.scrollWidth || 0) / (ordered.length * 2)) * dir;
    const start = performance.now(),
      from = position.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function move(t: number) {
      const p = reduced ? 1 : Math.min(1, Math.max(0, (t - start) / 380));
      position.current = from + amount * (1 - (1 - p) ** 3);
      paint();
      stepping.current = p < 1 ? requestAnimationFrame(move) : 0;
    }
    move(start);
  }
  return (
    <div
      className="rail"
      role="group"
      tabIndex={0}
      aria-label="Organisations we’ve worked with. Use the left and right arrow keys to browse."
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div
        className="rail-window"
        onPointerEnter={(e) => {
          hover.current = e.pointerType === "mouse";
        }}
        onPointerLeave={() => {
          hover.current = false;
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          cancelAnimationFrame(stepping.current);
          stepping.current = 0;
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current !== null) {
            position.current += drag.current - e.clientX;
            drag.current = e.clientX;
            paint();
          }
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <div ref={track} className="rail-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {ordered.map(({ name, src }) => (
                <li key={name}>
                  <img
                    draggable={false}
                    src={src}
                    width="132"
                    height="40"
                    alt={name}
                    data-brand={name}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="rail-controls">
        {[-1, 0, 1].map((dir) => (
          <button
            type="button"
            key={dir}
            onClick={() => (dir ? step(dir) : pause(!paused))}
            aria-label={
              dir === 0
                ? paused
                  ? "Play logos"
                  : "Pause logos"
                : dir < 0
                  ? "Previous logo"
                  : "Next logo"
            }
          >
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {dir ? (
                <path d={dir < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              ) : paused ? (
                <path d="M7 4v16l12-8z" fill="currentColor" />
              ) : (
                <path d="M9 5v14M15 5v14" strokeWidth="3" />
              )}
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
