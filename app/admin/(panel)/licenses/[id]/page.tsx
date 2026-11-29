import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { LicenseModel } from "@/lib/models/License";
import { EntityForm } from "@/components/admin/EntityForm";
import { licenseFields } from "@/lib/adminFields";
import { requireAdminPage } from "@/lib/adminPage";

export const dynamic = "force-dynamic";

export default async function EditLicensePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();
  await connectDB();
  const doc = await LicenseModel.findById(id).lean();
  if (!doc) notFound();

  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-extrabold uppercase tracking-tight text-ink">Edit license</h1>
      <EntityForm
        id={id}
        apiBase="/api/admin/licenses"
        listHref="/admin/licenses"
        fields={licenseFields}
        published={doc.published !== false}
        initial={{
          title: doc.title,
          issuer: doc.issuer,
          category: doc.category ?? "",
          reference: doc.reference ?? "",
          validity: doc.validity ?? "",
          description: doc.description ?? "",
          images: (doc.images ?? []).join("\n"),
          order: String(doc.order ?? ""),
        }}
      />
    </div>
  );
}
