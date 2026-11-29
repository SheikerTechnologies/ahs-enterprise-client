import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Capability } from "@/components/Capability";
import { Faq } from "@/components/Faq";
import { ProcessSteps } from "@/components/ProcessSteps";
import { TrustedBy } from "@/components/home/TrustedBy";
import { ContactCta } from "@/components/home/ContactCta";
import { ServiceShowcase } from "@/components/services/ServiceShowcase";
import { SupplyShowcase } from "@/components/services/SupplyShowcase";
import {
  getClients,
  getProjects,
  getServices,
  getSettings,
  getSupplyCategories,
} from "@/lib/content";
import { ORGANIZATION_ID, pageMetadata } from "@/lib/seo";
import { jsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Construction, marine engineering, defense supply, dredging, riverbank protection and more — the full range of services offered by AHS Enterprise.",
  path: "/services",
});

export const revalidate = 300;

/** FAQs that are about the work itself (tenders, emergencies, coverage), shown first. */
const SERVICE_FAQ = /tender|quote|emergency|short-notice|parts of Bangladesh|supply directly/i;

export default async function ServicesPage() {
  const [services, settings, projects, supplyCategories, clients] = await Promise.all([
    getServices(),
    getSettings(),
    getProjects(),
    getSupplyCategories(),
    getClients(),
  ]);
  const serviceFaqs = [
    ...settings.faqs.filter((f) => SERVICE_FAQ.test(f.q)),
    ...settings.faqs.filter((f) => !SERVICE_FAQ.test(f.q)),
  ].slice(0, 5);

  const servicesLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services of AHS Enterprise",
    url: `${SITE_URL}/services`,
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.description || s.short,
        serviceType: s.title,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Bangladesh" },
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(servicesLd) }} />
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="Services"
          path="/services"
          eyebrow="What We Offer"
          title="Services & Capability"
          subtitle="From government tenders and civil works to marine machinery spares — delivered with quality control, cost-efficiency and timely execution."
        />
        <TrustedBy clients={clients} />
        <ServiceShowcase services={services} projects={projects} />
        <SupplyShowcase categories={supplyCategories} />
        <Capability
          capability={settings.capability}
          executionStrengths={settings.executionStrengths}
          riskHandling={settings.riskHandling}
        />
        <ProcessSteps steps={settings.howWeWork} />
        <Faq faqs={serviceFaqs} phones={settings.company.phones} />
        <ContactCta company={settings.company} />
      </main>
      <Footer />
    </>
  );
}
