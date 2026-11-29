import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CornerMarks } from "@/components/CornerMarks";
import type { CompanyInfo, ProprietorMessage } from "@/lib/data";

/** Short version of the proprietor's message; the full text lives on /about. */
export function ProprietorTeaser({
  message,
  company,
}: {
  message: ProprietorMessage;
  company: CompanyInfo;
}) {
  const lead = message.paragraphs[0];
  if (!lead) return null;

  return (
    <section className="border-t border-ink/10 bg-fog py-24 md:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
        {message.photo && (
          <Reveal className="md:col-span-4 lg:col-span-3">
            <div className="relative mx-auto max-w-[260px] overflow-hidden rounded-sm border border-ink/10 bg-ink md:max-w-none">
              <CornerMarks className="text-amber/70 z-10" />
              <div className="relative aspect-[4/5]">
                <Image
                  src={message.photo}
                  alt={company.proprietor}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 260px, 300px"
                />
              </div>
            </div>
          </Reveal>
        )}
        <Reveal delay={0.1} className="md:col-span-8 lg:col-span-9">
          <p className="eyebrow flex items-center gap-3 text-buoy">
            <span className="h-px w-8 bg-buoy" />
            Message from the Proprietor
          </p>
          <Quote className="mt-6 text-buoy/40" size={36} aria-hidden />
          <h2 className="font-display mt-2 text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink text-balance">
            {message.heading}
          </h2>
          <p className="mt-5 max-w-3xl text-[1.02rem] leading-relaxed text-ink-muted line-clamp-5">
            {lead}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div>
              <p className="font-display text-lg font-bold uppercase tracking-tight text-ink">
                {company.proprietor}
              </p>
              <p className="font-mono text-[0.65rem] uppercase tracking-widest text-buoy">
                {company.proprietorTitle}
              </p>
            </div>
            <Link
              href="/about#about"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition-colors hover:text-buoy"
            >
              Read the full message <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
