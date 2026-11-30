import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomeContent } from "@/components/HomeContent";
import {
  getProjects,
  getServices,
  getClients,
  getSettings,
  getSupplyCategories,
  getLicenses,
} from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { jsonLd } from "@/lib/jsonLd";
import { DEFAULT_OG_IMAGE, HOME_TITLE, META_DESCRIPTION, OG_LOCALE, SITE_NAME } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // Next.js replaces (does not merge) the layout's openGraph, so the full object is repeated
  // here to add the home page's own og:url.
  openGraph: {
    type: "website",
    locale: OG_LOCALE,
    siteName: SITE_NAME,
    url: "/",
    title: HOME_TITLE,
    description: META_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AHS Enterprise",
  alternateName: ["M/S A H S Enterprise", "AHS Enterprise Bangladesh"],
  url: `${SITE_URL}/`,
};

export default async function Home() {
  const [projects, services, clients, settings, supplyCategories, licenses] = await Promise.all([
    getProjects(),
    getServices(),
    getClients(),
    getSettings(),
    getSupplyCategories(),
    getLicenses(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(websiteJsonLd) }}
      />
      <Navbar />
      <HomeContent
        projects={projects}
        services={services}
        clients={clients}
        supplyCategories={supplyCategories}
        licenses={licenses}
        settings={settings}
      />
      <Footer />
    </>
  );
}
