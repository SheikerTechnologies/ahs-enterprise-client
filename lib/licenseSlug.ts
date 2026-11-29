/**
 * URL part of a licence's detail page (/licenses/<slug>), made from its title.
 * Titles are unique, so slugs are too. Renaming a licence changes its link.
 */
export function licenseSlug(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "license";
}
