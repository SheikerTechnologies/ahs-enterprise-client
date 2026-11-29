import Image from "next/image";
import Link from "next/link";
import { Anchor, ArrowUpRight, Landmark, Shield, Building } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { ClientItem, Project } from "@/lib/data";

/**
 * Sectors by client short name. A client the admin adds later that is not listed
 * here appears under "Other Clients", so nothing is ever hidden.
 */
const sectors = [
  {
    title: "Defence & Security",
    icon: Shield,
    names: ["bangladesh navy", "nssd", "dgdp", "mes", "coast guard", "dhaka cantonment board"],
  },
  {
    title: "Ports & Waterways",
    icon: Anchor,
    names: ["biwta", "cpa", "mpa", "ppa"],
  },
  {
    title: "Government Works & Utilities",
    icon: Landmark,
    names: ["rajuk", "pwd", "rhd", "hed", "dphe", "caab", "badc", "govt. of bangladesh"],
  },
];

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 4);

/** Every client grouped by sector, with full name and the projects we did for them. */
export function ClientDirectory({ clients, projects }: { clients: ClientItem[]; projects: Project[] }) {
  const key = (c: ClientItem) => c.name.trim().toLowerCase();
  const known = new Set(sectors.flatMap((s) => s.names));
  const groups = [
    ...sectors.map((s) => ({ ...s, list: clients.filter((c) => s.names.includes(key(c))) })),
    { title: "Other Clients", icon: Building, names: [], list: clients.filter((c) => !known.has(key(c))) },
  ].filter((g) => g.list.length);

  const projectCount = (c: ClientItem) =>
    projects.filter((p) => p.client.trim().toLowerCase() === key(c)).length;

  return (
    <section id="directory" className="border-t border-ink/10 bg-paper py-24 md:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-buoy">
            <span className="h-px w-8 bg-buoy" />
            Client Directory
          </p>
          <h2 className="font-display mt-5 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
            Who We Work With
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed">
            {clients.length} public bodies across defence, ports and government
            works — grouped by sector.
          </p>
        </Reveal>

        <div className="mt-14 space-y-14">
          {groups.map((g) => {
            const Icon = g.icon;
            return (
              <section key={g.title} aria-labelledby={`sector-${g.title}`}>
                <div className="flex items-center gap-3 border-b border-ink/10 pb-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-ink text-amber">
                    <Icon size={18} strokeWidth={1.7} aria-hidden />
                  </span>
                  <h3 id={`sector-${g.title}`} className="font-display text-xl font-bold uppercase tracking-tight text-ink">
                    {g.title}
                  </h3>
                  <span className="ml-auto font-mono text-[0.65rem] uppercase tracking-widest text-ink-muted">
                    {g.list.length} {g.list.length === 1 ? "client" : "clients"}
                  </span>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {g.list.map((c, i) => {
                    const n = projectCount(c);
                    return (
                      <li key={c.name}>
                        <Reveal delay={(i % 3) * 0.05} className="h-full">
                          <div className="card flex h-full items-center gap-4 p-4">
                            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-fog">
                              {c.image ? (
                                <Image src={c.image} alt="" width={96} height={96} sizes="56px" className="h-12 w-12 object-contain" />
                              ) : (
                                <span aria-hidden className="font-display text-lg font-extrabold text-ink-muted">
                                  {initials(c.name)}
                                </span>
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="font-display text-base font-bold uppercase leading-tight tracking-tight text-ink">
                                {c.name}
                              </p>
                              {c.full && c.full !== c.name && (
                                <p className="mt-0.5 text-sm leading-snug text-ink-muted">{c.full}</p>
                              )}
                              {n > 0 && (
                                <Link
                                  href="/projects"
                                  className="mt-1.5 inline-flex items-center gap-1 font-mono text-[0.62rem] font-semibold uppercase tracking-widest text-buoy hover:text-ink"
                                >
                                  {n} project{n > 1 ? "s" : ""} <ArrowUpRight size={12} />
                                </Link>
                              )}
                            </div>
                          </div>
                        </Reveal>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
