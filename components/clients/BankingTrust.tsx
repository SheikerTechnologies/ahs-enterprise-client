import { Landmark, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";

/** Banking partners and solvency letters (Clients page). */
export function BankingTrust({
  bankingPartners,
  bankSolvency,
}: {
  bankingPartners: string[];
  bankSolvency: { banks: string[]; note: string };
}) {
  if (!bankingPartners.length && !bankSolvency.banks.length) return null;
  return (
    <section className="relative overflow-hidden bg-ink py-20 md:py-24">
      <div className="absolute inset-0 blueprint-grid" />
      <div className="container-x relative grid grid-cols-1 gap-10 md:grid-cols-2 md:items-center">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-amber">
            <Landmark size={14} aria-hidden />
            Banking Partners
          </p>
          <h2 className="font-display mt-5 text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-white">
            Financially Backed
          </h2>
          <ul className="mt-7 flex flex-wrap gap-3">
            {bankingPartners.map((b) => (
              <li
                key={b}
                className="rounded-sm border border-white/15 bg-white/5 px-4 py-2.5 font-display text-sm font-semibold uppercase tracking-wide text-white/85"
              >
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        {bankSolvency.banks.length > 0 && (
          <Reveal delay={0.1} className="rounded-sm border border-chart-green-light/30 bg-chart-green-light/10 p-7 md:p-8">
            <ShieldCheck className="text-chart-green-light" size={30} strokeWidth={1.6} aria-hidden />
            <p className="font-display mt-5 text-xl font-bold uppercase tracking-tight text-white">
              Financial Solvency Verified
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              Certified financially solvent, with official reference letters on
              file from {bankSolvency.banks.join(" and ")}. Copies are shared on
              request for tender submissions.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
