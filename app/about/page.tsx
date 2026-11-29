import type { Metadata } from "next";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/About";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { StatsStrip } from "@/components/StatsStrip";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ContactCta } from "@/components/home/ContactCta";
import { getProjects, getSettings } from "@/lib/content";
import {
  Download,
  FileText,
  Building2,
  Sun,
  HardHat,
  ArrowUpRight,
  Target,
  Telescope,
  Gem,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Message from the proprietor, our mission, vision and the values behind AHS Enterprise.",
  path: "/about",
});

type GroupCompany = {
  name: string;
  role: string;
  desc: string;
  icon: LucideIcon;
  logo?: string;
  current?: boolean;
  href: string;
};

const groupCompanies: GroupCompany[] = [
  {
    name: "AHS Enterprise",
    role: "Contracting, Marine Supply & Indenting",
    desc: "1st Class Contractor, Importer, Exporter, Supplier & Indenting Agent — the group's founding company since 2021.",
    icon: HardHat,
    logo: "/images/logo.png",
    current: true,
    href: "/",
  },
  {
    name: "AHS Properties & Development Ltd.",
    role: "Real Estate Development",
    desc: "RJSC-registered, RAJUK-approved real estate developer building premium residential and commercial spaces across Dhaka.",
    icon: Building2,
    href: "https://ahspdl.com",
  },
  {
    name: "Sun Solaris Limited",
    role: "Renewable Solar Energy",
    desc: "EPC contractor and investor delivering solar power projects — CAPEX & OPEX models for businesses across Bangladesh.",
    icon: Sun,
    href: "https://sunsolaris.ltd",
  },
];

// Draft wording, to be confirmed by the proprietor.
const missionVision = [
  {
    icon: Target,
    label: "Our Mission",
    text: "To deliver civil works, marine engineering and defence supply that our clients can rely on — to specification, within budget and on the date promised, even under emergency conditions.",
  },
  {
    icon: Telescope,
    label: "Our Vision",
    text: "To be Bangladesh's most trusted partner for defence, port and waterway infrastructure — building tomorrow's capability today.",
  },
];

const values = [
  { title: "Integrity", detail: "Transparent pricing, honest timelines, documents in order." },
  { title: "Accountability", detail: "One team owns the job from enquiry to handover." },
  { title: "Speed", detail: "Mobilised in days when a riverbank or structure is failing." },
  { title: "Quality", detail: "Work and supplies checked against the specification." },
];

export const revalidate = 300;

export default async function AboutPage() {
  const [settings, projects] = await Promise.all([getSettings(), getProjects()]);
  const { timeline, whyChooseUs, howWeWork } = settings;
  const projectsByYear = (year: string) =>
    projects.filter((p) => p.year.trim() === year.trim() && p.image).slice(0, 3);
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="About"
          path="/about"
          eyebrow="Who We Are"
          title="About AHS Enterprise"
          subtitle="A first-class contractor, importer, exporter, supplier and indenting agent trusted by Bangladesh's military and civil sectors alike."
        />
        <StatsStrip stats={settings.stats} />
        <About settings={settings} />

        {/* Mission, vision & values */}
        <section className="border-t border-ink/10 bg-fog py-20 md:py-24">
          <div className="container-x">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {missionVision.map((m, i) => {
                const Icon = m.icon;
                return (
                  <Reveal key={m.label} delay={i * 0.08} className="h-full">
                    <div className={`h-full rounded-sm p-8 md:p-10 ${i === 0 ? "bg-ink text-white" : "border border-ink/10 bg-white text-ink"}`}>
                      <Icon className={i === 0 ? "text-amber" : "text-buoy"} size={28} strokeWidth={1.6} aria-hidden />
                      <p className={`eyebrow mt-6 ${i === 0 ? "text-amber" : "text-buoy"}`}>{m.label}</p>
                      <p className={`font-display mt-3 text-2xl font-bold uppercase leading-tight tracking-tight md:text-[1.7rem] ${i === 0 ? "text-white" : "text-ink"}`}>
                        {m.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={0.1} className="mt-5 rounded-sm border border-ink/10 bg-white p-8 md:p-10">
              <p className="eyebrow flex items-center gap-3 text-buoy">
                <Gem size={14} aria-hidden />
                Our Values
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {values.map((v) => (
                  <li key={v.title} className="border-l-2 border-buoy pl-4">
                    <p className="font-display text-lg font-bold uppercase tracking-tight text-ink">{v.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{v.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Company profile */}
        <section className="bg-fog pb-20 md:pb-24">
          <div className="container-x">
            <Reveal className="relative overflow-hidden rounded-sm bg-buoy p-8 text-white md:p-12">
              <div className="absolute inset-0 blueprint-grid opacity-40" aria-hidden />
              <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm bg-ink">
                    <FileText className="text-amber" size={26} aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
                      Download Our Company Profile
                    </p>
                    <p className="mt-2 max-w-xl text-white/80">
                      Services, licences, selected projects and contact details in
                      one PDF — ready to attach to a tender file.
                    </p>
                  </div>
                </div>
                <a
                  href="/downloads/AHS-Enterprise-Company-Profile.pdf"
                  download
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm bg-ink px-6 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-ink md:self-auto"
                >
                  <Download size={16} aria-hidden />
                  Download PDF
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Company timeline */}
        <section className="relative border-t border-ink/10 bg-paper py-20 md:py-28 overflow-hidden">
          <div className="absolute inset-0 blueprint-grid-dark opacity-60" />
          <div className="container-x relative">
            <Reveal className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-buoy">
                <span className="h-px w-8 bg-buoy" />
                Company Timeline
              </p>
              <h2 className="font-display mt-5 text-4xl sm:text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
                Milestones, Year by Year
              </h2>
              <p className="mt-5 text-ink-muted leading-relaxed">
                A working record of what we have delivered, drawn from the
                projects in our portfolio. Tap a photo to open the project.
              </p>
            </Reveal>

            <div className="mt-12 border-l border-ink/15 pl-6 md:pl-10">
              {timeline.map((entry, i) => (
                <Reveal
                  key={`${entry.year}-${i}`}
                  delay={i * 0.05}
                  className="relative pb-10 last:pb-0"
                >
                  <span
                    aria-hidden
                    className="absolute -left-[1.65rem] top-2 h-2.5 w-2.5 rounded-full bg-buoy ring-4 ring-paper md:-left-[2.9rem]"
                  />
                  <p className="font-display text-2xl font-extrabold tracking-tight text-ink">
                    {entry.year}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto] lg:items-start">
                    <ul className="space-y-2">
                      {entry.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-ink-muted"
                        >
                          <span
                            aria-hidden
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-buoy"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {projectsByYear(entry.year).length > 0 && (
                      <ul className="grid grid-cols-3 gap-2 sm:flex sm:gap-3">
                        {projectsByYear(entry.year).map((p) => (
                          <li key={p.slug}>
                            <Link
                              href={`/projects/${p.slug}`}
                              title={p.title}
                              className="group relative block h-20 w-full overflow-hidden rounded-sm border border-ink/10 bg-ink sm:h-24 sm:w-36"
                            >
                              <Image
                                src={p.image}
                                alt={p.title}
                                fill
                                sizes="144px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="border-t border-ink/10 bg-fog py-20 md:py-24">
          <div className="container-x">
            <Reveal className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-buoy">
                <span className="h-px w-8 bg-buoy" />
                Why Choose Us
              </p>
              <h2 className="font-display mt-5 text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
                Built for Difficult Sites and Tight Timelines
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {whyChooseUs.map((point, i) => (
                <div key={point.title} className="card p-6">
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-buoy">
                    0{i + 1}
                  </p>
                  <p className="font-display mt-2 text-lg font-bold uppercase tracking-tight text-ink">
                    {point.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {point.detail}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <ProcessSteps steps={howWeWork} roof={false} />

        {/* Part of AHS Group */}
        <section className="bg-paper py-20 md:py-24">
          <div className="container-x">
            <p className="eyebrow flex items-center gap-3 text-buoy">
              <span className="h-px w-8 bg-buoy" />
              One Group, Three Disciplines
            </p>
            <h2 className="font-display mt-5 text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink">
              Part of the AHS Group
            </h2>
            <p className="mt-4 max-w-xl text-ink-muted leading-relaxed">
              AHS Enterprise sits alongside two sister concerns under the
              same leadership — together covering contracting, real estate
              and renewable energy.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {groupCompanies.map((c) => {
                const Icon = c.icon;
                const content = (
                  <>
                    <div className="flex items-start justify-between">
                      {c.logo ? (
                        <span className="inline-flex rounded-sm border border-ink/10 bg-white p-4">
                          <Image
                            src={c.logo}
                            alt={`${c.name} logo`}
                            width={180}
                            height={52}
                            className="h-8 w-auto object-contain"
                          />
                        </span>
                      ) : (
                        <Icon className="text-buoy" size={26} strokeWidth={1.6} aria-hidden />
                      )}
                      {!c.current && (
                        <ArrowUpRight
                          size={16}
                          className="text-ink/30 group-hover:text-buoy transition-colors"
                        />
                      )}
                    </div>
                    <p className="font-display mt-5 text-lg font-bold uppercase tracking-tight text-ink">
                      {c.name}
                    </p>
                    <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-widest text-buoy">
                      {c.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {c.desc}
                    </p>
                    {c.current && (
                      <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-widest text-buoy/70">
                        You are here
                      </p>
                    )}
                  </>
                );

                return c.current ? (
                  <div
                    key={c.name}
                    className="rounded-sm border border-buoy/30 bg-buoy/5 p-7"
                  >
                    {content}
                  </div>
                ) : (
                  <a
                    key={c.name}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group card p-7 hover:border-buoy/40"
                  >
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <ContactCta company={settings.company} />
      </main>
      <Footer />
    </>
  );
}
