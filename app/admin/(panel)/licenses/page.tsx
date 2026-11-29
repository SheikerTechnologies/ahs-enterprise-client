import Link from "next/link";
import { Plus } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import { LicenseModel } from "@/lib/models/License";
import { requireAdminPage } from "@/lib/adminPage";
import { LicenseList } from "@/components/admin/LicenseList";
import { ImportLicensesButton } from "@/components/admin/ImportLicensesButton";
import { licenseDocuments } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminLicenses() {
  const admin = await requireAdminPage();
  await connectDB();
  const docs = await LicenseModel.find({}, { title: 1, issuer: 1, category: 1, images: 1, published: 1 })
    .sort({ order: 1 })
    .lean();
  const rows = docs.map((d) => ({
    id: String(d._id),
    title: d.title,
    issuer: d.issuer,
    category: d.category ?? "",
    cover: d.images?.[0] ?? "",
    pages: d.images?.length ?? 0,
    published: d.published !== false,
  }));

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink">Licenses</h1>
          <p className="mt-1 text-sm text-ink-muted">
            {rows.length} items · shown on <Link href="/licenses" className="underline hover:text-buoy" target="_blank">/licenses</Link>
          </p>
        </div>
        <Link href="/admin/licenses/new" className="inline-flex items-center gap-2 rounded-sm bg-buoy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white hover:bg-ink transition-colors">
          <Plus size={14} /> New
        </Link>
      </div>
      {rows.length === 0 &&
        (admin.role === "admin" ? (
          <ImportLicensesButton count={licenseDocuments.length} />
        ) : (
          <p className="mt-8 text-sm text-ink-muted">
            The website is showing the built-in licences. Ask an administrator to import them here.
          </p>
        ))}
      <LicenseList rows={rows} />
    </div>
  );
}
