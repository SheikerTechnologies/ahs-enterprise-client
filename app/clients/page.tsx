import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Clients } from "@/components/Clients";
import { CertificateWall } from "@/components/CertificateWall";
import { StatsStrip } from "@/components/StatsStrip";
import { ContactCta } from "@/components/home/ContactCta";
import { ClientDirectory } from "@/components/clients/ClientDirectory";
import { BankingTrust } from "@/components/clients/BankingTrust";
import { getClients, getLicenses, getProjects, getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Clients & Partners",
  description:
    "Government bodies, defense sectors, port authorities, banking partners and the licenses that back AHS Enterprise.",
  path: "/clients",
});

export const revalidate = 300;

export default async function ClientsPage() {
  const [clients, settings, projects, licenses] = await Promise.all([
    getClients(),
    getSettings(),
    getProjects(),
    getLicenses(),
  ]);
  const facts = [
    { value: `${clients.length}`, label: "Client authorities" },
    { value: `${projects.length}`, label: "Projects on record" },
    { value: `${licenses.length}`, label: "Licences & enlistments" },
    { value: `${settings.bankingPartners.length}`, label: "Banking partners" },
  ];

  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="Clients"
          path="/clients"
          eyebrow="Trusted By"
          title="Clients & Partners"
          subtitle="A distinguished portfolio of government bodies, defense sectors, engineering authorities and banking partners."
        />
        <StatsStrip stats={facts} />
        <Clients clients={clients} />
        <ClientDirectory clients={clients} projects={projects} />
        <CertificateWall credentials={settings.credentials} />
        <BankingTrust bankingPartners={settings.bankingPartners} bankSolvency={settings.bankSolvency} />
        <ContactCta company={settings.company} />
      </main>
      <Footer />
    </>
  );
}
