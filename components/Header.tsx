"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/Button";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-white">
      <img src="https://ik.imagekit.io/vpzyg1mrm/cursor%20offices/images/logo.png" alt="" className="max-w-[120px] sm:max-w-[140px]" />
    </Link>
  );
}

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/product", label: "Product" },
  { href: "/innovation", label: "Innovation" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full left-0">
      <div className="mx-auto flex h-16 max-w-8xl items-center justify-between px-[4vw] md:grid md:grid-cols-3">
        <Logo />

        <nav className="hidden items-center justify-center gap-8 md:flex lg:gap-15">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-inter text-[16px] text-[#E2E6EC] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden justify-end md:flex">
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""
              }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : "opacity-100"
              }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""
              }`}
          />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-transparent px-[4vw] pb-6 pt-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-inter text-[16px] text-[#E2E6EC] transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5">
            <Button href="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}