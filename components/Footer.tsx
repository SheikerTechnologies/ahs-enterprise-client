import Image from "next/image";
import { getSettings } from "@/lib/content";
import { ArrowUpRight } from "lucide-react";
import { LOGO_HEIGHT, LOGO_SRC, LOGO_WIDTH } from "@/lib/brand";
import { ScrollLink } from "./ScrollLink";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/supply-categories", label: "Supply" },
  { href: "/licenses", label: "Licenses" },
  { href: "/projects", label: "Projects" },
  { href: "/clients", label: "Clients" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const group = [
  { name: "AHS Enterprise", href: "/", desc: "Contracting, marine supply & indenting", current: true },
  { name: "AHS Properties & Development Ltd.", href: "https://ahspdl.com", desc: "Real estate development" },
  { name: "Sun Solaris Limited", href: "https://sunsolaris.ltd", desc: "Renewable solar energy" },
];

export async function Footer() {
  const { company: companyInfo, offices } = await getSettings();
  const officeList = offices?.length
    ? offices
    : [{ label: "Head Office", address: companyInfo.address }];
  return (
    <footer className="relative border-t-[3px] border-buoy bg-ink pt-16 pb-8">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <ScrollLink
              href="/"
              aria-label="AHS Enterprise — home"
              className="inline-flex items-center gap-3"
            >
              <span className="inline-flex rounded-sm bg-white p-4">
                <Image
                  src={LOGO_SRC}
                  alt="AHS Enterprise"
                  width={LOGO_WIDTH}
                  height={LOGO_HEIGHT}
                  sizes="64px"
                  className="h-9 w-auto object-contain"
                />
              </span>
              <span className="font-display text-lg font-extrabold uppercase tracking-wide text-white">
                AHS <span className="text-amber">Enterprise</span>
              </span>
            </ScrollLink>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {companyInfo.designation}. Building Bangladesh&apos;s
              infrastructure since 2021 — one project plate at a time.
            </p>
          </div>

          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-widest text-white/55">
              Navigate
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {links.map((l) => (
                <ScrollLink
                  key={l.href}
                  href={l.href}
                  className="text-sm text-white/65 transition-colors hover:text-amber"
                >
                  {l.label}
                </ScrollLink>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-widest text-white/55">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-sm text-white/65">
              <p>{companyInfo.phones.join(" · ")}</p>
              <p>{companyInfo.email}</p>
              {officeList.map((office, i) => (
                <p key={`${i}-${office.label}`}>
                  <span className="block font-mono text-[0.6rem] uppercase tracking-widest text-white/55">
                    {office.label}
                  </span>
                  {office.address}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-10">
          <p className="font-mono text-[0.68rem] uppercase tracking-widest text-white/55">
            AHS Group
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {group.map((g) =>
              g.current ? (
                <div
                  key={g.name}
                  className="rounded-sm border border-amber/30 bg-amber/5 px-4 py-3"
                >
                  <p className="font-display text-sm font-bold uppercase tracking-wide text-amber">
                    {g.name}
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">{g.desc} — you are here</p>
                </div>
              ) : (
                <a
                  key={g.name}
                  href={g.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-sm border border-white/10 px-4 py-3 transition-colors hover:border-amber/40"
                >
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-wide text-white transition-colors group-hover:text-amber">
                      {g.name}
                    </p>
                    <p className="mt-0.5 text-xs text-white/60">{g.desc}</p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-white/40 transition-colors group-hover:text-amber"
                  />
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.68rem] text-white/55">
            © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.68rem] text-white/55">
            Developed by{" "}
            <a
              href="https://www.linkedin.com/in/obaidullah30"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-white/10 px-2 py-1 transition-colors hover:border-amber hover:text-amber"
            >
              Muhammad Obaidullah
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
