"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { href: "/jobs", label: "Jobs" },
  { href: "/candidates", label: "Candidates" },
  { href: "/partners", label: "Hiring partners" },
  { href: "/people", label: "People" },
  { href: "/essays", label: "Essays" },
  { href: "/book", label: "Book" },
];
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className="editorial-nav"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav className="editorial-wrap nav-inner" aria-label="Primary navigation">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="editorial-wordmark"
          aria-label="Verveschool home"
        >
          <img
            src="/logo.png"
            aria-hidden="true"
            alt=""
            width="34"
            height="34"
          />
          <span>Verveschool</span>
        </Link>
        <button
          ref={menuButton}
          className="nav-toggle"
          aria-controls="mobile-nav-menu"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}{" "}
          <span aria-hidden="true">{open ? "×" : "＋"}</span>
        </button>
        <div className="desktop-links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                pathname === link.href || pathname.startsWith(link.href + "/")
                  ? "page"
                  : undefined
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div id="mobile-nav-menu" className="mobile-links" hidden={!open}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={
                pathname === link.href || pathname.startsWith(link.href + "/")
                  ? "page"
                  : undefined
              }
            >
              {link.label}
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
