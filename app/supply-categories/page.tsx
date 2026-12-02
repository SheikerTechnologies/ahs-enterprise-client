import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowUpRight, Globe, PackageCheck, FileCheck2, Package } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { getSupplyCategories } from "@/lib/content";
import { dgdpEnlistment, dgdpGroups, type SupplyCategory } from "@/lib/data";
import { ORGANIZATION_ID, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/jsonLd";

const PATH = "/supply-categories";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Supply Categories — DGDP Enlisted Supplier",
    description:
      "DGDP-enlisted supplier in local and foreign currency: motor transport spares & batteries, signal & electrical equipment, medical equipment, workshop tools, construction hardware, paints, chemicals and more.",
    path: PATH,
  }),
  keywords: [
    "DGDP enlisted supplier",
    "defence supplier Bangladesh",
    "motor transport spares supplier Bangladesh",
    "electrical equipment supplier Bangladesh",
    "medical equipment supplier Bangladesh",
    "construction hardware supplier Bangladesh",
    "import supplier Bangladesh",
    "AHS Enterprise",
  ],
};

export const revalidate = 300;

const pad = (n: number) => String(n).padStart(2, "0");

const steps = [
  { icon: FileCheck2, title: "Share your requirement", detail: "Send the tender, item list or specification." },
  { icon: Globe, title: "Source & import", detail: "We source locally or import from approved manufacturers." },
  { icon: PackageCheck, title: "Inspect & deliver", detail: "Items are checked against the specification and delivered on time." },
];

export default async function SupplyCategoriesPage() {
  const categories = await getSupplyCategories();
  // Keep the admin's order: a group appears where its first category is.
  const sections: { key: string; group: number | null; title: string; items: SupplyCategory[] }[] = [];
  for (const c of categories) {
    const group = c.group ?? null;
    const key = group == null ? "other" : String(group);
    let section = sections.find((s) => s.key === key);
    if (!section) {
      section = { key, group, title: group == null ? "Other Supply Items" : dgdpGroups[group] ?? `Group ${group}`, items: [] };
      sections.push(section);
    }
    section.items.push(c);
  }
  const groupCount = sections.filter((s) => s.group != null).length;

  const catalogLd = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Import & Supply Categories",
    url: `${SITE_URL}${PATH}`,
    provider: { "@id": ORGANIZATION_ID },
    itemListElement: categories.map((c, i) => ({
      "@type": "OfferCatalog",
      position: i + 1,
      name: c.group != null ? `DGDP Group ${c.group}: ${c.title}` : c.title,
      description: c.description || undefined,
      image: c.image ? (c.image.startsWith("/") ? `${SITE_URL}${c.image}` : c.image) : undefined,
      itemListElement: c.items.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: item },
      })),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(catalogLd) }} />
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="Supply Categories"
          path={PATH}
          eyebrow="Import & Supply"
          title="Supply Categories"
          subtitle="Spares, equipment and stores we import and supply to defence, government and industrial buyers across Bangladesh."
        />

        {/* DGDP enlistment as a credential */}
        <section className="pt-16 md:pt-20">
          <div className="container-x">
            <Reveal className="grid gap-6 rounded-sm border border-ink/10 bg-fog p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-10 md:p-8">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-sm bg-ink text-amber">
                <ShieldCheck size={28} strokeWidth={1.6} />
              </span>
              <div>
                <p className="eyebrow text-buoy">Enlisted Supplier</p>
                <h2 className="font-display mt-2 text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">
                  DGDP Enlisted — {dgdpEnlistment.currency}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  M/S A H S Enterprise is enlisted with the {dgdpEnlistment.authority} to deal in{" "}
                  {dgdpEnlistment.currency.toLowerCase()}
                  {groupCount ? ` across ${groupCount} supply groups` : ""}.
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 font-mono text-xs md:grid-cols-1">
                <div>
                  <dt className="uppercase tracking-widest text-ink-muted">Letter no.</dt>
                  <dd className="mt-0.5 text-ink">{dgdpEnlistment.reference}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-widest text-ink-muted">Dated</dt>
                  <dd className="mt-0.5 text-ink">{dgdpEnlistment.date}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Categories, grouped under their DGDP group */}
        <section className="py-16 md:py-20">
          <div className="container-x space-y-16 md:space-y-20">
            {sections.length ? (
              sections.map((section) => (
                <section key={section.key} aria-labelledby={`group-${section.key}`}>
                  <div className="flex flex-col gap-2 border-b border-ink/10 pb-4 md:flex-row md:items-end md:gap-5">
                    <p className="font-display text-5xl font-extrabold leading-none text-buoy/90">
                      {section.group != null ? pad(section.group) : "—"}
                    </p>
                    <div>
                      <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-widest text-ink-muted">
                        {section.group != null ? `DGDP Group ${section.group}` : "Other supply"}
                      </p>
                      <h2 id={`group-${section.key}`} className="font-display mt-1 text-2xl font-extrabold uppercase leading-tight tracking-tight text-ink md:text-3xl">
                        {section.title}
                      </h2>
                    </div>
                  </div>
                  <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {section.items.map((c) => (
                      <li key={c.title} className="group flex flex-col overflow-hidden rounded-sm border border-ink/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(35,35,33,0.6)]">
                        <figure className="relative aspect-[4/3] overflow-hidden bg-fog">
                          {c.image ? (
                            <Image
                              src={c.image}
                              alt={c.title}
                              fill
                              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                              // Wikimedia serves ready-sized thumbnails and limits automated fetches, so the browser loads them directly.
                              unoptimized={c.image.includes("wikimedia.org")}
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-ink/20">
                              <Package size={56} strokeWidth={1.2} />
                            </div>
                          )}
                          {c.imageCredit && (
                            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-1.5 pt-6 text-right text-[0.6rem] leading-tight text-white/85">
                              {c.imageSource ? (
                                <a href={c.imageSource} target="_blank" rel="noopener noreferrer nofollow" className="hover:underline">
                                  {c.imageCredit}
                                </a>
                              ) : (
                                c.imageCredit
                              )}
                            </figcaption>
                          )}
                        </figure>
                        <div className="flex flex-1 flex-col p-6">
                          <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-ink">
                            {c.title}
                          </h3>
                          {c.description && (
                            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.description}</p>
                          )}
                          {c.items.length > 0 && (
                            <ul className="mt-4 flex flex-wrap gap-2 border-t border-ink/10 pt-4" aria-label={`Items in ${c.title}`}>
                              {c.items.map((item) => (
                                <li key={item} className="rounded-sm border border-ink/15 bg-paper px-2.5 py-1.5 text-xs text-steel">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ))
            ) : (
              <p className="text-center text-ink-muted">The supply list is being updated. Please contact us for your requirement.</p>
            )}
          </div>
        </section>

       
{/* How it works + CTA */}
<section className="bg-amber py-16 text-ink md:py-20">
  <div className="container-x">
    {/* Process Steps */}
    <div className="grid gap-px overflow-hidden rounded-sm border border-ink/15 bg-ink/15 md:grid-cols-3">
      {steps.map(({ icon: Icon, title, detail }, i) => (
        <div
          key={title}
          className="bg-white/20 p-7 transition-colors duration-300 hover:bg-white/35"
        >
          <div className="flex items-center justify-between">
            <Icon
              className="text-ink"
              size={24}
              strokeWidth={1.6}
            />

            <span className="font-mono text-[0.7rem] text-ink/60">
              {pad(i + 1)}
            </span>
          </div>

          <p className="font-display mt-5 text-lg font-bold uppercase tracking-tight">
            {title}
          </p>

          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            {detail}
          </p>
        </div>
      ))}
    </div>

    {/* CTA */}
    <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div>
        <p className="font-display text-2xl font-extrabold uppercase tracking-tight">
          Need an item that&apos;s not listed?
        </p>

        <p className="mt-2 text-sm text-ink/75">
          Send us your item list or tender schedule and we&apos;ll get back with a quotation.
        </p>
      </div>

      <Link
        href="/contact"
        className="inline-flex items-center gap-2 rounded-sm bg-ink px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-all duration-300 hover:bg-[#333333] hover:shadow-lg"
      >
        Request a Quote
        <ArrowUpRight size={14} />
      </Link>
    </div>
  </div>
</section>

      </main>
      <Footer />
    </>
  );
}
