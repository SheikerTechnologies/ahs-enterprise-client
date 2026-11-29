import { Reveal } from "./Reveal";
import type { ProcessStep } from "@/lib/data";

/** "From enquiry to handover" steps on a dark band (About and Services pages). */
export function ProcessSteps({ steps, roof = true }: { steps: ProcessStep[]; roof?: boolean }) {
  if (!steps.length) return null;
  return (
    <section
      className={`relative overflow-hidden border-t border-ink/10 bg-ink py-20 md:py-24 ${roof ? "roof-bottom pb-24 md:pb-28" : ""}`}
    >
      <div className="absolute inset-0 blueprint-grid" />
      <div className="container-x relative">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-amber">
            <span className="h-px w-8 bg-amber" />
            How We Work
          </p>
          <h2 className="font-display mt-5 text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white">
            From Enquiry to Handover
          </h2>
          <p className="mt-5 text-white/60 leading-relaxed">
            One accountable team follows every step of the engagement.
          </p>
        </Reveal>
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li key={`${step.step}-${i}`}>
              <Reveal delay={i * 0.05} className="relative h-full rounded-sm border border-white/10 bg-ink-2 p-5">
                <p className="font-mono text-xs tracking-widest text-amber">{step.step}</p>
                <p className="font-display mt-3 text-base font-bold uppercase tracking-tight text-white">
                  {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{step.detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
