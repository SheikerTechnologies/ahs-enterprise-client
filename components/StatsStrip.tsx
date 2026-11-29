import type { Stat } from "@/lib/data";

/** Key figures in a bordered row, used right under a page header. */
export function StatsStrip({ stats }: { stats: Stat[] }) {
  if (!stats.length) return null;
  return (
    <section aria-label="Key figures" className="bg-paper pt-14 md:pt-16">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse bg-white p-6 md:p-7">
              <dt className="mt-1.5 text-[0.7rem] uppercase leading-snug tracking-wide text-ink-muted">{s.label}</dt>
              <dd className="font-display text-4xl font-extrabold tracking-tight text-buoy md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
