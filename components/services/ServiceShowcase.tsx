import Image from "next/image";
import Link from "next/link";
import {
  Anchor,
  ArrowUpRight,
  Globe,
  HardHat,
  ShipWheel,
  Sun,
  Waves,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import type { Project, Service } from "@/lib/data";

/**
 * Which projects belong to which service. Matched on the service title, so the
 * admin can rename or reorder services; an unmatched service simply shows no projects.
 */
const rules: { service: RegExp; project: RegExp; icon: LucideIcon }[] = [
  { service: /civil/i, project: /road|civil|interior|tower|building|damp|fit-out|gate/i, icon: HardHat },
  { service: /marine|submarine/i, project: /navigation|chain|shackle|buoy|coil|marine (hardware|spares)|bundling|submarine/i, icon: Anchor },
  { service: /riverbank|protection/i, project: /geo-bag|riverbank/i, icon: Waves },
  { service: /channel|dredg/i, project: /dredg|channel/i, icon: ShipWheel },
  { service: /ferry|pontoon/i, project: /pontoon|ferry|ramp/i, icon: Wrench },
  { service: /power|renewable|solar/i, project: /solar|power plant/i, icon: Sun },
  { service: /indent|export|import/i, project: /procurement|import|indent/i, icon: Globe },
  { service: /electric/i, project: /electric/i, icon: Zap },
];

function related(service: Service, projects: Project[]) {
  const rule = rules.find((r) => r.service.test(service.title));
  const list = rule
    ? projects.filter((p) => rule.project.test(`${p.title} ${p.scope}`))
    : [];
  return { icon: rule?.icon ?? HardHat, list };
}

/** Services page: each service with a project photo, its related projects and a quote button. */
export function ServiceShowcase({ services, projects }: { services: Service[]; projects: Project[] }) {
  return (
    <section id="services" className="bg-paper py-20 md:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-buoy">
            <span className="h-px w-8 bg-buoy" />
            What We Do
          </p>
          <h2 className="font-display mt-5 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
            {services.length} Lines of Work
          </h2>
          <p className="mt-5 text-ink-muted leading-relaxed">
            Construction, marine engineering, river works, supply and power —
            each backed by projects we have delivered.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const { icon: Icon, list } = related(s, projects);
            const cover = list.find((p) => p.image)?.image;
            return (
              <li key={s.code}>
                <Reveal delay={(i % 2) * 0.06} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-sm border border-ink/10 bg-white">
                    <div className="relative aspect-[16/7] overflow-hidden bg-ink">
                      {cover ? (
                        <Image
                          src={cover}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover opacity-85"
                        />
                      ) : (
                        <div className="absolute inset-0 blueprint-grid" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-amber text-ink">
                            <Icon size={20} strokeWidth={1.8} aria-hidden />
                          </span>
                          <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-white sm:text-2xl">
                            {s.title}
                          </h3>
                        </div>
                        <span className="font-mono text-[0.7rem] text-white/50">{s.code}</span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-medium text-ink">{s.short}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.description}</p>

                      {list.length > 0 && (
                        <div className="mt-5 border-t border-ink/10 pt-4">
                          <p className="font-mono text-[0.62rem] uppercase tracking-widest text-ink-muted">
                            {list.length} related project{list.length > 1 ? "s" : ""}
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {list.slice(0, 3).map((p) => (
                              <li key={p.slug}>
                                <Link
                                  href={`/projects/${p.slug}`}
                                  className="group inline-flex items-start gap-1.5 text-sm text-ink transition-colors hover:text-buoy"
                                >
                                  <ArrowUpRight size={14} className="mt-0.5 shrink-0 text-buoy" aria-hidden />
                                  <span>
                                    {p.title}
                                    <span className="text-ink-muted"> · {p.year}</span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-auto pt-6">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-4 py-2.5 font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-ink transition-colors hover:border-buoy hover:bg-buoy hover:text-white"
                        >
                          Request a quote <ArrowUpRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
