import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClientItem } from "@/lib/data";

/** Slim logo strip right under the hero: who already trusts us, at a glance. */
export function TrustedBy({ clients }: { clients: ClientItem[] }) {
  const withLogo = clients.filter((c) => c.image);
  if (!withLogo.length) return null;

  return (
    <section aria-labelledby="trusted-by" className="bg-paper pt-14 pb-12 md:pt-16">
      <div className="container-x flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <p id="trusted-by" className="eyebrow flex items-center gap-3 text-buoy">
          <span className="h-px w-8 bg-buoy" />
          Trusted by {clients.length}+ government &amp; defence bodies
        </p>
        <Link
          href="/clients"
          className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-widest text-ink-muted transition-colors hover:text-buoy"
        >
          All clients <ArrowUpRight size={13} />
        </Link>
      </div>

      <div className="gallery-marquee mt-8">
        <div className="gallery-marquee__track">
          {[0, 1].map((copy) => (
            <ul key={copy} className="gallery-marquee__group items-center" aria-hidden={copy === 1}>
              {withLogo.map((c) => (
                <li
                  key={`${copy}-${c.name}`}
                  title={c.full}
                  className="flex w-36 shrink-0 flex-col items-center gap-2.5 px-2"
                >
                  <Image
                    src={c.image!}
                    alt={copy === 0 ? c.full : ""}
                    width={96}
                    height={96}
                    sizes="56px"
                    className="h-14 w-14 object-contain grayscale-[35%] transition hover:grayscale-0"
                  />
                  <span className="text-center font-mono text-[0.6rem] uppercase leading-tight tracking-[0.14em] text-ink-muted">
                    {c.name}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
