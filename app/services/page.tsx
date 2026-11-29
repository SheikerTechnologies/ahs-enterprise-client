import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Services } from "@/components/Services";
import { Capability } from "@/components/Capability";
import { getServices, getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Construction, marine engineering, defense supply, dredging, riverbank protection and more — the full range of services offered by AHS Enterprise.",
  path: "/services",
});

export const revalidate = 300;

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="Services"
          path="/services"
          eyebrow="What We Offer"
          title="Services & Capability"
          subtitle="From government tenders and civil works to marine machinery spares — delivered with quality control, cost-efficiency and timely execution."
        />
        <Services services={services} defenseSupplyGroups={settings.defenseSupplyGroups} />
        <Capability
          capability={settings.capability}
          executionStrengths={settings.executionStrengths}
          riskHandling={settings.riskHandling}
        />
      </main>
      <Footer />
    </>
  );
}
