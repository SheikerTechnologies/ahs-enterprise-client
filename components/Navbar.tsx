"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LOGO_HEIGHT, LOGO_SRC, LOGO_WIDTH } from "@/lib/brand";
import { ScrollLink } from "./ScrollLink";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/supply-categories", label: "Supply" },
  { href: "/licenses", label: "Licenses" },
  { href: "/projects", label: "Projects" },
  { href: "/clients", label: "Clients" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_-24px_rgba(35,35,33,0.55)]" : ""
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 md:h-20">
        <ScrollLink
          href="/"
          aria-label="AHS Enterprise — home"
          className="flex shrink-0 items-center gap-2.5 py-2"
        >
          <Image
            src={LOGO_SRC}
            alt="AHS Enterprise"
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            priority
            sizes="64px"
            className="h-[34px] w-auto object-contain md:h-10"
          />
          <span className="font-display text-base leading-none font-extrabold uppercase tracking-wide text-steel md:text-lg">
            AHS <span className="text-buoy">Enterprise</span>
          </span>
        </ScrollLink>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <ScrollLink
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`eyebrow border-b-2 border-transparent pb-0.5 transition-colors hover:border-buoy hover:text-buoy ${
                isActive(l.href) ? "border-buoy text-buoy" : "text-steel"
              }`}
            >
              {l.label}
            </ScrollLink>
          ))}
        </nav>

        <ScrollLink
          href="/contact"
          className="hidden items-center gap-1.5 rounded-sm bg-buoy px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-ink lg:inline-flex"
        >
          Request a Quote
          <ArrowUpRight size={14} />
        </ScrollLink>

        <button
          onClick={() => setOpen((v) => !v)}
          className="p-2 text-steel transition-colors hover:text-buoy lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-paper lg:hidden">
          <nav className="container-x flex flex-col py-4 gap-1" aria-label="Mobile">
            {links.map((l) => (
              <ScrollLink
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`border-b border-line py-3 font-mono text-sm uppercase tracking-wider transition-colors last:border-none hover:text-buoy ${
                  isActive(l.href) ? "text-buoy" : "text-steel"
                }`}
              >
                {l.label}
              </ScrollLink>
            ))}
            <ScrollLink
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-sm bg-buoy px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-ink"
            >
              Request a Quote
              <ArrowUpRight size={14} />
            </ScrollLink>
          </nav>
        </div>
      )}
    </header>
  );
}
