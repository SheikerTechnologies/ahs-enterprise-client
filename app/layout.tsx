import type { Metadata, Viewport } from "next";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { MotionProvider } from "@/components/MotionProvider";
import { getSettings } from "@/lib/content";
import type { CompanyInfo, Office } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import { jsonLd } from "@/lib/jsonLd";
import { DEFAULT_OG_IMAGE, HOME_TITLE, META_DESCRIPTION, OG_LOCALE, ORGANIZATION_ID } from "@/lib/seo";

// Full company description for the JSON-LD entity. Pages use the shorter META_DESCRIPTION.
const DESCRIPTION =
  "M/S A H S Enterprise — 1st Class Contractor, Importer, Exporter, Supplier & Indenting. Civil works, marine & submarine spares, riverbank protection, dredging, electrical installation and renewable power across Bangladesh since 2021.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | AHS Enterprise",
  },
  description: META_DESCRIPTION,
  verification: {
  google: "V7mN0JW5eIobrWrCX8r9GFMIwM-UENQgwY55Y5mw-Yc",
},
  keywords: [
    "AHS Enterprise",
    "BIWTA contractor",
    "Bangladesh Navy supplier",
    "DGDP enlisted supplier",
    "riverbank protection Bangladesh",
    "dredging contractor Bangladesh",
    "1st class contractor Dhaka",
    "marine spares supplier Bangladesh",
  ],
  authors: [{ name: "M/S A H S Enterprise" }],
  openGraph: {
    type: "website",
    locale: OG_LOCALE,
    // no `url` here: it would be inherited by every page that doesn't set its own
    siteName: "AHS Enterprise",
    title: HOME_TITLE,
    description: META_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: META_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#232321",
};

/**
 * "+88 01625-555700" → "+8801625555700" (E.164, the format Google expects).
 * A local number entered without the country code ("01625-555700") gets +88 added.
 */
const toE164 = (phone?: string) => {
  const digits = phone?.replace(/\D/g, "");
  if (!digits) return phone || undefined;
  return `+${digits.startsWith("0") ? `88${digits}` : digits}`;
};

const buildJsonLd = (companyInfo: CompanyInfo, offices: Office[], socialLinks: string[]) => {
  const allOffices = offices?.length
    ? offices
    : [{ label: "Head Office", address: companyInfo.address }];
  const primary = allOffices[0];
  const otherOffices = allOffices.slice(1);
  const postalCode = primary.address.match(/\b(\d{4})\b\.?\s*$/)?.[1];
  return {
    "@context": "https://schema.org",
    // GeneralContractor is a LocalBusiness subtype; the @id lets other pages point to this entity.
    "@type": "GeneralContractor",
    "@id": ORGANIZATION_ID,
    name: "AHS Enterprise",
    legalName: "M/S A H S Enterprise",
    alternateName: ["M/S A H S Enterprise", "AHS Enterprise Bangladesh"],
    url: SITE_URL,
    image: `${SITE_URL}/images/logo.png`,
    logo: `${SITE_URL}/images/logo.png`,
    description: DESCRIPTION,
    telephone: toE164(companyInfo.phones[0]),
    email: companyInfo.email,
    foundingDate: "2021",
    areaServed: { "@type": "Country", name: "Bangladesh" },
    address: {
      "@type": "PostalAddress",
      streetAddress: primary.address,
      addressLocality: "Dhaka",
      // e.g. "…Naya Palton, Dhaka-1000." → "1000"
      ...(postalCode ? { postalCode } : {}),
      addressCountry: "BD",
    },
    // Head office hours, confirmed by the owner (Nov 2026).
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "10:00",
        closes: "18:00",
      },
    ],
    // TODO(owner): add `geo` (latitude/longitude) once the exact office location
    // is confirmed — it must not be invented.
    ...(otherOffices.length
      ? {
          location: otherOffices.map((office) => ({
            "@type": "Place",
            name: office.label,
            address: {
              "@type": "PostalAddress",
              streetAddress: office.address,
              addressCountry: "BD",
            },
          })),
        }
      : {}),
    // Sister concerns of the AHS Group (separate companies, so not `sameAs`).
    subOrganization: [
      { "@type": "Organization", name: "AHS Properties & Development Ltd.", url: "https://ahspdl.com" },
      { "@type": "Organization", name: "Sun Solaris Limited", url: "https://sunsolaris.ltd" },
    ],
    // The company's own social profiles, edited in Admin → Settings.
    ...(socialLinks.length ? { sameAs: socialLinks } : {}),
  };
};

export const revalidate = 300;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { company, offices, socialLinks } = await getSettings();
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(buildJsonLd(company, offices, socialLinks ?? [])) }}
        />
        <MotionProvider>{children}</MotionProvider>
        <WhatsAppButton phone={company.phones[0]} />
      </body>
    </html>
  );
}
