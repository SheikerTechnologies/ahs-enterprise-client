import { EntityForm } from "@/components/admin/EntityForm";
import { licenseFields } from "@/lib/adminFields";
import { requireAdminPage } from "@/lib/adminPage";

export const dynamic = "force-dynamic";

export default async function NewLicensePage() {
  await requireAdminPage();
  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-extrabold uppercase tracking-tight text-ink">New license</h1>
      <EntityForm apiBase="/api/admin/licenses" listHref="/admin/licenses" fields={licenseFields} />
    </div>
  );
}
