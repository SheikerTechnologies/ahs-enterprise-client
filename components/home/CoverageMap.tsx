import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BangladeshMap } from "@/components/BangladeshMap";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/lib/data";

/** Home-page teaser of the project map: every pin is a real engagement. */
export function CoverageMap({ projects }: { projects: Project[] }) {
  const ongoing = projects.filter((p) => p.status === "ONGOING").length;
  const completed = projects.length - ongoing;
  const locations = new Set(projects.map((p) => p.geo?.place ?? p.location).filter(Boolean)).size;
  const figures = [
    { value: projects.length, label: "Projects on the map" },
    { value: completed, label: "Completed" },
    { value: ongoing, label: "Ongoing" },
    { value: locations, label: "Locations" },
  ];

  return (
    <section className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="absolute inset-0 blueprint-grid" />
      <div className="container-x relative">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-3 text-amber">
              <span className="h-px w-8 bg-amber" />
              Nationwide Coverage
            </p>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-white">
              Work Across Bangladesh
            </h2>
            <p className="mt-5 max-w-md text-white/60 leading-relaxed">
              From the ferry ghats of Aricha to the port city of Chittagong —
              tap a pin to open the project behind it.
            </p>
            <Link
              href="/projects"
              className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-amber transition-colors hover:text-white"
            >
              Explore all projects <ArrowUpRight size={14} />
            </Link>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-6">
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10">
              {figures.map((f) => (
                <div key={f.label} className="flex flex-col-reverse bg-ink-2 p-5">
                  <dt className="mt-1 text-[0.7rem] uppercase tracking-wide text-white/55">{f.label}</dt>
                  <dd className="font-display text-4xl font-extrabold tracking-tight text-amber">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-12">
          <BangladeshMap projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}
