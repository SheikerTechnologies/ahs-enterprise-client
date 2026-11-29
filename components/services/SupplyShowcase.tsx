import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Package, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { SupplyCategory } from "@/lib/data";

/** One category per DGDP group (admin order), up to `limit`. */
export function pickSupplyHighlights(categories: SupplyCategory[], limit = 8): SupplyCategory[] {
  const seen = new Set<string>();
  const picked: SupplyCategory[] = [];
  for (const c of categories) {
    const key = c.group == null ? `other-${c.title}` : String(c.group);
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(c);
    if (picked.length === limit) break;
  }
  return picked;
}

/** Supply categories as photo cards (Services page). */
export function SupplyShowcase({ categories }: { categories: SupplyCategory[] }) {
  const shown = pickSupplyHighlights(categories);
  if (!shown.length) return null;

  return (
    <section id="supply" className="border-t border-ink/10 bg-paper py-24 md:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow flex items-center gap-3 text-buoy">
              <ShieldCheck size={14} aria-hidden />
              DGDP-Enlisted Supplier
            </p>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
              What We Supply
            </h2>
            <p className="mt-5 text-ink-muted leading-relaxed">
              Registered with the Directorate General of Defence Purchase to
              supply in local and foreign currency — {categories.length} categories
              of spares, equipment and stores.
            </p>
          </Reveal>
          <Link
            href="/supply-categories"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-ink px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-buoy"
          >
            All supply categories <ArrowUpRight size={14} />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
          {shown.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <Link
                  href="/supply-categories"
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-ink/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(35,35,33,0.6)]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-fog">
                    {c.image ? (
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-ink/20">
                        <Package size={40} aria-hidden />
                      </span>
                    )}
                  </span>
                  <span className="flex flex-1 flex-col p-4">
                    {c.group != null && (
                      <span className="font-mono text-[0.6rem] uppercase tracking-widest text-buoy">
                        DGDP Group {c.group}
                      </span>
                    )}
                    <span className="font-display mt-1 text-sm font-bold uppercase leading-tight tracking-tight text-ink sm:text-base">
                      {c.title}
                    </span>
                    {c.items.length > 0 && (
                      <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                        {c.items.slice(0, 4).join(" · ")}
                      </span>
                    )}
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
