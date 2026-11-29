import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileBadge } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { LicenseDoc } from "@/lib/data";
import { licenseSlug } from "@/lib/licenseSlug";

/**
 * Up to four licences with a scan, at most two per category, enlistments before
 * trade/tax papers, keeping the admin's order otherwise.
 */
function pickHighlights(licenses: LicenseDoc[]): LicenseDoc[] {
  const withScan = licenses.filter((l) => l.images[0]);
  const isPaperwork = (l: LicenseDoc) => /trade|tax/i.test(l.category);
  const ordered = [...withScan.filter((l) => !isPaperwork(l)), ...withScan.filter(isPaperwork)];
  const perCategory = new Map<string, number>();
  const picked: LicenseDoc[] = [];
  for (const l of ordered) {
    const n = perCategory.get(l.category) ?? 0;
    if (n >= 2) continue;
    perCategory.set(l.category, n + 1);
    picked.push(l);
    if (picked.length === 4) break;
  }
  return picked.length ? picked : withScan.slice(0, 4);
}

/** A few licence scans on the home page, linking to the full /licenses gallery. */
export function LicenseHighlights({ licenses }: { licenses: LicenseDoc[] }) {
  const shown = pickHighlights(licenses);
  if (!shown.length) return null;

  return (
    <section id="licenses" className="border-t border-ink/10 bg-paper py-24 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-buoy">
              <span className="h-px w-8 bg-buoy" />
              Licenses &amp; Enlistments
            </p>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
              Registered. Enlisted. Verified.
            </h2>
            <p className="mt-5 text-ink-muted leading-relaxed">
              {licenses.length} licences and enlistments with defence, port and
              government authorities let us bid, supply and build — the
              documents are on file and open to inspection.
            </p>
          </Reveal>
          <Link
            href="/licenses"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-ink px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-buoy"
          >
            View all {licenses.length} licences <ArrowUpRight size={14} />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {shown.map((l, i) => (
            <li key={l.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <Link
                  href={`/licenses/${licenseSlug(l.title)}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-ink/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(35,35,33,0.6)]"
                >
                  <span className="relative block aspect-[4/5] overflow-hidden bg-fog">
                    <Image
                      src={l.images[0]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="flex flex-1 flex-col border-t border-ink/10 p-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-widest text-buoy">
                      <FileBadge size={12} aria-hidden /> {l.category || l.issuer}
                    </span>
                    <span className="font-display mt-1.5 text-sm font-bold uppercase leading-tight tracking-tight text-ink sm:text-base">
                      {l.title}
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
