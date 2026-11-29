import { notFound } from "next/navigation";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { SupplyCategoryModel } from "@/lib/models/SupplyCategory";
import { EntityForm } from "@/components/admin/EntityForm";
import { supplyCategoryFields } from "@/lib/adminFields";
import { requireAdminPage } from "@/lib/adminPage";

export const dynamic = "force-dynamic";

export default async function EditSupplyCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdminPage();
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) notFound();
  await connectDB();
  const doc = await SupplyCategoryModel.findById(id).lean();
  if (!doc) notFound();

  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-extrabold uppercase tracking-tight text-ink">Edit supply category</h1>
      <EntityForm
        id={id}
        apiBase="/api/admin/supply-categories"
        listHref="/admin/supply-categories"
        fields={supplyCategoryFields}
        published={doc.published !== false}
        initial={{
          title: doc.title,
          group: doc.group == null ? "" : String(doc.group),
          description: doc.description ?? "",
          items: (doc.items ?? []).join("\n"),
          image: doc.image ?? "",
          imageCredit: doc.imageCredit ?? "",
          imageSource: doc.imageSource ?? "",
          order: String(doc.order ?? ""),
        }}
      />
    </div>
  );
}
