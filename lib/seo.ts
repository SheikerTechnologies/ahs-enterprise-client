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

/** Title of the home page (other pages use the "%s | AHS Enterprise" template). */
export const HOME_TITLE = "AHS Enterprise | We Build Tomorrow";
/** Site-wide meta description, kept under ~160 characters so Google shows it whole. */
export const META_DESCRIPTION =
  "M/S A H S Enterprise — 1st Class Contractor & supplier in Bangladesh since 2021: civil works, dredging, riverbank protection, marine spares & electrical works.";

/** Open Graph locale for the whole site (English, Bangladesh). */
export const OG_LOCALE = "en_BD";

/**
 * Google cuts search snippets at roughly 155–160 characters, so meta descriptions are
 * trimmed at a word boundary. The full text still appears on the page itself.
 */
export function metaDescription(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  const atWord = (space > 0 ? cut.slice(0, space) : cut).replace(/[\s,;:—–-]+$/, "");
  return `${atWord || cut}…`;
}

/**
 * Metadata for a public page. Next.js replaces (does not merge) a parent's `openGraph`,
 * so every page sets the full object with its own url and title.
 * `title` is the page name only; the root layout's template adds " | AHS Enterprise".
 */
export function pageMetadata({ title, description: text, path }: { title: string; description: string; path: string }) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const description = metaDescription(text);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website" as const,
      locale: OG_LOCALE,
      siteName: SITE_NAME,
      url: path,
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image" as const, title: fullTitle, description, images: [DEFAULT_OG_IMAGE.url] },
  };
}
