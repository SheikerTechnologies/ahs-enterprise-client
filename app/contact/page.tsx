import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Contact } from "@/components/Contact";
import { getSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with AHS Enterprise for tenders, supply enquiries or project partnerships.",
  path: "/contact",
});

export const revalidate = 300;

export default async function ContactPage() {
  const { company, offices } = await getSettings();
  return (
    <>
      <Navbar />
      <main id="main" className="bg-paper">
        <PageHeader
          crumb="Contact"
          path="/contact"
          eyebrow="Reach Us"
          title="Talk to Our Team"
          subtitle="For tenders, supply enquiries, or project partnerships — reach us directly, or send a message below."
        />
        <Contact company={company} offices={offices} />
      </main>
      <Footer />
    </>
  );
}
