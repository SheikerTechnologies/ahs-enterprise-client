import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BadgeCheck, Building2, CalendarCheck, FileText, Hash } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { LicensePages } from "@/components/LicensePages";
import { getLicense, getLicenses } from "@/lib/content";
import { licenseSlug } from "@/lib/licenseSlug";
import { pageMetadata } from "@/lib/seo";
import type { LicenseDoc } from "@/lib/data";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getLicenses()).map((l) => ({ slug: licenseSlug(l.title) }));
}

/**
 * Some licence descriptions are one short line, too thin for a search snippet, so the
 * issuer and validity are added. pageMetadata trims the result to snippet length.
 */
function licenseDescription(license: LicenseDoc) {
  const base = license.description || `${license.title}, issued by ${license.issuer}.`;
  if (base.length >= 120) return base;
  const issuer = base.toLowerCase().includes(license.issuer.toLowerCase()) ? "" : ` Issued by ${license.issuer}.`;
  const validity = license.validity ? ` ${license.validity.replace(/\.?\s*$/, ".")}` : "";
  const text = `${base.replace(/\.?\s*$/, ".")}${issuer}${validity}`;
  const holder = " Held by M/S A H S Enterprise, Bangladesh.";
  return text.length + holder.length <= 158 ? text + holder : text;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const license = await getLicense(slug);
  if (!license) return { title: "License Not Found" };
  const meta = pageMetadata({
    title: license.title,
    description: licenseDescription(license),
    path: `/licenses/${slug}`,
  });
  // Use the licence scan as the share image.
  const image = license.images[0];
  return image
    ? {
        ...meta,
        openGraph: { ...meta.openGraph, images: [{ url: image, alt: license.title }] },
        twitter: { ...meta.twitter, images: [image] },
      }
    : meta;
}

export default async function LicensePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const license = await getLicense(slug);
  if (!license) notFound();

  const others = (await getLicenses()).filter((l) => l.title !== license.title).slice(0, 6);
  const count = license.images.length;

  const facts = [
    { icon: Building2, label: "Issued by", value: license.issuer },
    { icon: BadgeCheck, label: "Category", value: license.category },
    { icon: Hash, label: "Licence / ref. no.", value: license.reference },
    { icon: CalendarCheck, label: "Validity", value: license.validity },
    { icon: FileText, label: "Pages", value: count > 0 ? String(count) : "" },
  ].filter((f) => f.value);

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader crumb={license.title} parents={[{ name: "Licenses", path: "/licenses" }]} path={`/licenses/${slug}`} eyebrow={license.category || "License"} title={license.title} subtitle={license.issuer} />

        <section className="py-14 md:py-20">
          <div className="container-x">
            <Link
              href="/licenses"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-steel hover:text-buoy"
            >
              <ArrowLeft size={14} /> All licenses
            </Link>

            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
              <div className="min-w-0">
                {count ? (
                  <LicensePages license={license} />
                ) : (
                  <p className="rounded-sm border border-dashed border-ink/20 p-10 text-center text-sm text-ink-muted">No image added yet.</p>
                )}
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <div className="rounded-sm border border-ink/10 bg-white p-6">
                  <p className="eyebrow text-buoy">License details</p>
                  <dl className="mt-5 space-y-4">
                    {facts.map(({ icon: Icon, label, value }) => (
                      <div key={label} className="flex gap-3">
                        <Icon size={18} strokeWidth={1.7} className="mt-0.5 shrink-0 text-buoy" />
                        <div className="min-w-0">
                          <dt className="font-mono text-[0.65rem] uppercase tracking-widest text-ink-muted">{label}</dt>
                          <dd className="mt-0.5 break-words text-sm text-ink">{value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                  {license.description && (
                    <p className="mt-6 border-t border-ink/10 pt-5 text-sm leading-relaxed text-ink-muted">{license.description}</p>
                  )}
                </div>
                <div className="mt-5 rounded-sm bg-ink p-6 text-white">
                  <p className="font-display text-lg font-extrabold uppercase tracking-tight">Need a copy?</p>
                  <p className="mt-2 text-sm text-white/65">We can share a copy of this licence on request, for example for a tender submission.</p>
                  <Link
                    href="/contact"
                    className="btn-amber mt-4 inline-flex items-center gap-2 rounded-sm px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest transition-colors"
                  >
                    Contact us <ArrowUpRight size={14} />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {others.length > 0 && (
          <section className="border-t border-ink/10 bg-fog py-14 md:py-16">
            <div className="container-x">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink md:text-3xl">Other licenses</h2>
              <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {others.map((l) => (
                  <li key={l.title}>
                    <Link href={`/licenses/${licenseSlug(l.title)}`} className="group block">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-ink/10 bg-white">
                        {l.images[0] && (
                          <Image
                            src={l.images[0]}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </div>
                      <p className="mt-2 text-sm font-semibold leading-snug text-ink group-hover:text-buoy">{l.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
