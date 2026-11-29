import { ProjectForm } from "@/components/admin/ProjectForm";
import { requireAdminPage } from "@/lib/adminPage";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  await requireAdminPage();
  return (
    <div>
      <h1 className="font-display mb-8 text-3xl font-extrabold uppercase tracking-tight text-ink">New project</h1>
      <ProjectForm />
    </div>
  );
}
