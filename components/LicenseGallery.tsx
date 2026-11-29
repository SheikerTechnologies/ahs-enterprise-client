"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, FileBadge } from "lucide-react";
import type { LicenseDoc } from "@/lib/data";
import { licenseSlug } from "@/lib/licenseSlug";

/** Licence cards with a category filter. Each card opens the licence's own page. */
export function LicenseGallery({ licenses }: { licenses: LicenseDoc[] }) {
  const categories = useMemo(
    () => Array.from(new Set(licenses.map((l) => l.category).filter(Boolean))),
    [licenses]
  );
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? licenses : licenses.filter((l) => l.category === filter);

  if (!licenses.length) {
    return <p className="text-center text-ink-muted">The licence list is being updated. Please contact us for details.</p>;
  }

  return (
    <>
      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-sm border px-3.5 py-2 font-mono text-[0.7rem] font-semibold uppercase tracking-widest transition-colors ${
                filter === c ? "border-buoy bg-buoy text-white" : "border-ink/15 bg-white text-steel hover:border-buoy hover:text-buoy"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((l) => (
          <li key={l.title}>
            <Link
              href={`/licenses/${licenseSlug(l.title)}`}
              className="group flex h-full flex-col overflow-hidden rounded-sm border border-ink/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(35,35,33,0.6)] focus-visible:outline-2 focus-visible:outline-buoy"
            >
            <div className="relative block aspect-[4/5] w-full overflow-hidden bg-fog">
              {l.images[0] ? (
                <Image
                  src={l.images[0]}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <span className="flex h-full items-center justify-center text-ink/20">
                  <FileBadge size={56} strokeWidth={1.2} />
                </span>
              )}
              {l.images.length > 1 && (
                <span className="absolute right-3 bottom-3 rounded-sm bg-ink/85 px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-widest text-white">
                  {l.images.length} pages
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              {l.category && <p className="eyebrow text-buoy">{l.category}</p>}
              <h3 className="font-display mt-2 text-xl font-bold uppercase leading-tight tracking-tight text-ink group-hover:text-buoy">{l.title}</h3>
              <p className="mt-1 font-mono text-[0.65rem] uppercase leading-relaxed tracking-widest text-ink-muted">{l.issuer}</p>
              {l.description && <p className="mt-3 text-sm leading-relaxed text-ink-muted">{l.description}</p>}
              {(l.reference || l.validity) && (
                <dl className="mt-4 grid gap-2 border-t border-ink/10 pt-4 font-mono text-xs">
                  {l.reference && (
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="uppercase tracking-widest text-ink-muted">Ref.</dt>
                      <dd className="text-ink">{l.reference}</dd>
                    </div>
                  )}
                  {l.validity && (
                    <div className="flex flex-wrap gap-x-2">
                      <dt className="uppercase tracking-widest text-ink-muted">Validity</dt>
                      <dd className="text-ink">{l.validity}</dd>
                    </div>
                  )}
                </dl>
              )}
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-buoy">
                View details <ArrowUpRight size={13} />
              </span>
            </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

