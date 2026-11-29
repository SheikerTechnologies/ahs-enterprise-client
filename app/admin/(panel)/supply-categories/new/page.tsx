import { EntityForm } from "@/components/admin/EntityForm";
import { supplyCategoryFields } from "@/lib/adminFields";
import { requireAdminPage } from "@/lib/adminPage";

export const dynamic = "force-dynamic";

export default async function NewSupplyCategoryPage() {
  await requireAdminPage();
  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-extrabold uppercase tracking-tight text-ink">New supply category</h1>
      <EntityForm apiBase="/api/admin/supply-categories" listHref="/admin/supply-categories" fields={supplyCategoryFields} />
    </div>
  );
}
