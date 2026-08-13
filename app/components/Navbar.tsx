"use client";

import { useState } from "react";
import Image from "next/image";
import OrderNowButton from "@/app/components/OrderNowButton";

const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Sauces", href: "#sauces" },
  { label: "Find Us", href: "#findus" },
  { label: "Catering", href: "#catering" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/92 backdrop-blur-md">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-6 py-4 sm:px-7">
        <a href="#top" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Empanada Gal"
            width={2000}
            height={2000}
            priority
            className="h-11 w-11 mix-blend-multiply sm:h-12 sm:w-12"
          />
        </a>

        <div className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="opacity-85 transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
          <OrderNowButton className="btn btn-chili" />
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/20 text-ink md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      <div
        className={`border-t border-line bg-paper px-6 pb-6 pt-2 md:hidden ${open ? "block" : "hidden"}`}
      >
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-base font-medium text-ink transition-colors hover:text-chili"
            >
              {link.label}
            </a>
          ))}
          <OrderNowButton
            className="btn btn-chili mt-2 w-full justify-center"
            onOpen={() => setOpen(false)}
          />
        </div>
      </div>
    </header>
  );
}
