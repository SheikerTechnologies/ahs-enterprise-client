import { SITE_URL } from "./site";

export type Crumb = { name: string; path: string };

/** BreadcrumbList JSON-LD for the public pages. */
export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export const SITE_NAME = "AHS Enterprise";
/** JSON-LD @id of the company entity defined in the root layout. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
/** 1200×630 share image (public/images/og-default.jpg), used when a page has no photo of its own. */
export const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "AHS Enterprise — 1st Class Contractor, Bangladesh",
};

/**
 * Metadata for a public page. Next.js replaces (does not merge) a parent's `openGraph`,
 * so every page sets the full object with its own url and title.
 * `title` is the page name only; the root layout's template adds " | AHS Enterprise".
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image" as const, title: fullTitle, description, images: [DEFAULT_OG_IMAGE.url] },
  };
}
