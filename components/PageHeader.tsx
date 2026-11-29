import { Fragment } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";
import { jsonLd } from "@/lib/jsonLd";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumb,
  path,
  parents = [],
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  crumb: string;
  /** Path of this page, e.g. "/about" — used for BreadcrumbList JSON-LD. */
  path: string;
  /** Levels between Home and this page, e.g. [{ name: "Licenses", path: "/licenses" }]. */
  parents?: Crumb[];
}) {
  const crumbsLd = breadcrumbJsonLd([{ name: "Home", path: "/" }, ...parents, { name: crumb, path }]);

  return (
    <section className="roof-bottom relative overflow-hidden bg-ink pt-28 pb-20 text-white md:pt-36 md:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(crumbsLd) }}
      />
      <div className="absolute inset-0 blueprint-grid" />
      <div className="container-x relative">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-white/60"
        >
          <Link href="/" className="hover:text-amber transition-colors">
            Home
          </Link>
          {parents.map((p) => (
            <Fragment key={p.path}>
              <ChevronRight size={12} />
              <Link href={p.path} className="hover:text-amber transition-colors">
                {p.name}
              </Link>
            </Fragment>
          ))}
          <ChevronRight size={12} />
          <span className="text-white/70">{crumb}</span>
        </nav>

        <p className="eyebrow mt-8 flex items-center gap-3 text-amber">
          <span className="h-px w-8 bg-amber" />
          {eyebrow}
        </p>
        <h1 className="font-display mt-5 max-w-3xl text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-white/60 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
