import Link from "next/link";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import type { CompanyInfo } from "@/lib/data";

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
const waHref = (phone: string) => {
  const raw = phone.replace(/[^\d]/g, "");
  return `https://wa.me/${raw.startsWith("880") ? raw : `88${raw}`}`;
};

/** Closing call to action just above the footer. */
export function ContactCta({ company }: { company: CompanyInfo }) {
  const phone = company.phones[0];

  return (
    <section className="relative overflow-hidden bg-buoy text-white">
      <div className="absolute inset-0 blueprint-grid opacity-40" aria-hidden />
      <div className="container-x relative flex flex-col gap-10 py-16 md:py-20 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow text-white/75">Tender, supply or site work?</p>
          <h2 className="font-display mt-4 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight">
            Let&apos;s talk about your next project
          </h2>
          <p className="mt-4 text-white/80 leading-relaxed">
            Send us the tender, item list or site details — we reply with a
            quote and a realistic timeline.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-ink"
          >
            Request a quote <ArrowUpRight size={15} />
          </Link>
          {phone && (
            <a
              href={telHref(phone)}
              className="inline-flex items-center gap-2 rounded-sm border border-white/50 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-buoy"
            >
              <Phone size={15} aria-hidden /> {phone}
            </a>
          )}
          {phone && (
            <a
              href={waHref(phone)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-white/50 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-buoy"
            >
              <MessageCircle size={15} aria-hidden /> WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
