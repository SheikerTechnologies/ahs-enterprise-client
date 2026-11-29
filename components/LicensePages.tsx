"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { LicenseDoc } from "@/lib/data";

/** All page scans of one licence, large; click a page to view it full screen. */
export function LicensePages({ license }: { license: LicenseDoc }) {
  const [open, setOpen] = useState<number | null>(null);
  const count = license.images.length;
  return (
    <>
      <ul className="space-y-6">
        {license.images.map((src, i) => (
          <li key={`${src}-${i}`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full overflow-hidden rounded-sm border border-ink/10 bg-white p-2 text-left shadow-[0_18px_40px_-32px_rgba(35,35,33,0.6)]"
              aria-label={`View ${license.title}${count > 1 ? `, page ${i + 1}` : ""} full screen`}
            >
              <Image
                src={src}
                alt={`${license.title}${count > 1 ? ` — page ${i + 1} of ${count}` : ""}`}
                width={1200}
                height={1600}
                sizes="(min-width: 1024px) 60vw, 100vw"
                priority={i === 0}
                className="h-auto w-full"
              />
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-sm bg-ink/85 px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-widest text-white">
                <Expand size={12} />
                {count > 1 ? `Page ${i + 1} of ${count}` : "Full screen"}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Viewer license={license} page={open} onPage={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

function Viewer({
  license,
  page,
  onPage,
  onClose,
}: {
  license: LicenseDoc;
  page: number;
  onPage: (page: number) => void;
  onClose: () => void;
}) {
  const count = license.images.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => onPage((page + d + count) % count), [page, count, onPage]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (count > 1 && e.key === "ArrowRight") go(1);
      if (count > 1 && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, count]);

  const nav = "absolute top-1/2 z-10 -translate-y-1/2 rounded-sm bg-white/10 p-2.5 text-white hover:bg-white/25";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={license.title}
      className="fixed inset-0 z-[60] flex flex-col bg-[rgba(12,12,11,0.96)] text-white"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-bold uppercase tracking-tight">{license.title}</p>
          <p className="truncate font-mono text-[0.65rem] uppercase tracking-widest text-white/60">
            {license.issuer}
            {count > 1 ? ` · Page ${page + 1} of ${count}` : ""}
          </p>
        </div>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="rounded-sm p-2 hover:bg-white/15">
          <X size={22} />
        </button>
      </div>
      <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
        <Image
          key={license.images[page]}
          src={license.images[page]}
          alt={`${license.title}${count > 1 ? ` — page ${page + 1}` : ""}`}
          fill
          sizes="100vw"
          className="object-contain p-2 md:p-6"
        />
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous page" onClick={() => go(-1)} className={`${nav} left-2 md:left-6`}>
              <ChevronLeft size={24} />
            </button>
            <button type="button" aria-label="Next page" onClick={() => go(1)} className={`${nav} right-2 md:right-6`}>
              <ChevronRight size={24} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
