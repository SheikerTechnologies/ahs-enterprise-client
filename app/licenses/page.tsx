import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { LicenseGallery } from "@/components/LicenseGallery";
import { getLicenses } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const PATH = "/licenses";

export const metadata: Metadata = pageMetadata({
  title: "Licenses & Enlistments",
  description:
    "Trade licence, MES, DGDP, Naval Stores Depot, BIWTA, Mongla Port, PWD, DPHE and HED enlistments and licences held by M/S A H S Enterprise.",
  path: PATH,
});

export const revalidate = 300;

export default async function LicensesPage() {
  const licenses = await getLicenses();
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="Licenses"
          path={PATH}
          eyebrow="Licenses & Enlistments"
          title="Our Licenses"
          subtitle="The licences and enlistments that let M/S A H S Enterprise bid, supply and build for defence, government and private clients."
        />

        <section className="py-16 md:py-20">
          <div className="container-x">
            <LicenseGallery licenses={licenses} />
          </div>
        </section>

        <section className="border-t border-ink/10 bg-fog py-14">
          <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="font-display text-2xl font-extrabold uppercase tracking-tight text-ink">Need a certified copy?</p>
              <p className="mt-2 text-sm text-ink-muted">Copies of any licence can be shared on request, for example for a tender submission.</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-buoy px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-ink"
            >
              Contact us
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
