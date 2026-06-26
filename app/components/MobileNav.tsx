"use client";

import { useEffect, useState } from "react";
import { profile } from "@/app/data/content";

const links = [
  { href: "#about", label: "Philosophy" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

// Mobile-only navigation (the dot-nav is desktop-only). Top bar with a brand
// mark + hamburger that opens a full-screen menu.
export default function MobileNav() {
  const [open, setOpen] = useState(false);

  // lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      {/* top bar */}
      <div className="fixed inset-x-0 top-0 z-[60] flex items-center justify-between px-6 py-3">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-mono text-lg font-bold tracking-tighter text-text"
        >
          {profile.firstName.charAt(0)}
          {profile.lastName.charAt(0)}
          <span className="text-accent">.</span>
        </a>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-md border border-neutral-800 bg-base/60 text-text backdrop-blur"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* full-screen menu */}
      <div
        className={`fixed inset-0 z-[65] flex flex-col items-center justify-center gap-8 bg-base/95 backdrop-blur-md transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="px-6 py-2 text-3xl font-bold uppercase tracking-tight text-text transition-colors hover:text-accent"
          >
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
