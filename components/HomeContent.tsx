import { Hero } from "./Hero";
import { Services } from "./Services";
import { Capability } from "./Capability";
import { ProjectsGrid } from "./ProjectsGrid";
import { Faq } from "./Faq";
import { TrustedBy } from "./home/TrustedBy";
import { CoverageMap } from "./home/CoverageMap";
import { LicenseHighlights } from "./home/LicenseHighlights";
import { ProprietorTeaser } from "./home/ProprietorTeaser";
import { ContactCta } from "./home/ContactCta";
import type {
  ClientItem,
  LicenseDoc,
  Project,
  Service,
  SiteSettings,
  SupplyCategory,
} from "@/lib/data";

/** One photo card per DGDP group (in the admin's order), up to four. */
function supplyHighlights(categories: SupplyCategory[]): SupplyCategory[] {
  const seen = new Set<string>();
  const picked: SupplyCategory[] = [];
  for (const c of categories) {
    const key = c.group == null ? "other" : String(c.group);
    if (!c.image || seen.has(key)) continue;
    seen.add(key);
    picked.push(c);
    if (picked.length === 4) break;
  }
  return picked;
}

export function HomeContent({
  projects,
  services,
  clients,
  supplyCategories,
  licenses,
  settings,
}: {
  projects: Project[];
  services: Service[];
  clients: ClientItem[];
  supplyCategories: SupplyCategory[];
  licenses: LicenseDoc[];
  settings: SiteSettings;
}) {
  const yearValue = (year: string) => Number.parseInt(year, 10) || 0;
  const featured = [...projects]
    .sort((a, b) =>
      a.status === b.status
        ? yearValue(b.year) - yearValue(a.year)
        : a.status === "ONGOING"
          ? -1
          : 1
    )
    .slice(0, 6);

  return (
    <>
      <Hero stats={settings.stats} />
      <TrustedBy clients={clients} />
      <Services
        services={services}
        defenseSupplyGroups={settings.defenseSupplyGroups}
        supplyHighlights={supplyHighlights(supplyCategories)}
      />
      <Capability
        capability={settings.capability}
        executionStrengths={settings.executionStrengths}
        riskHandling={settings.riskHandling}
      />
      <ProjectsGrid projects={featured} marquee />
      <CoverageMap projects={projects} />
      <LicenseHighlights licenses={licenses} />
      <ProprietorTeaser message={settings.proprietorMessage} company={settings.company} />
      <Faq faqs={settings.faqs} phones={settings.company.phones} />
      <ContactCta company={settings.company} />
    </>
  );
}
