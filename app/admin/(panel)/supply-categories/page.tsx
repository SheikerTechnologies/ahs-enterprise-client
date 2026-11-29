import Link from "next/link";
import { Plus } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import { SupplyCategoryModel } from "@/lib/models/SupplyCategory";
import { requireAdminPage } from "@/lib/adminPage";
import { SupplyCategoryList } from "@/components/admin/SupplyCategoryList";
import { ImportSupplyButton } from "@/components/admin/ImportSupplyButton";
import { supplyCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminSupplyCategories() {
  const admin = await requireAdminPage();
  await connectDB();
  const docs = await SupplyCategoryModel.find({}, { group: 1, title: 1, items: 1, published: 1 })
    .sort({ order: 1, group: 1 })
    .lean();
  const rows = docs.map((d) => ({
    id: String(d._id),
    group: d.group ?? null,
    title: d.title,
    items: d.items?.length ?? 0,
    published: d.published !== false,
  }));

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-ink">Supply categories</h1>
          <p className="mt-1 text-sm text-ink-muted">
            {rows.length} items · shown on <Link href="/supply-categories" className="underline hover:text-buoy" target="_blank">/supply-categories</Link>
          </p>
        </div>
        <Link href="/admin/supply-categories/new" className="inline-flex items-center gap-2 rounded-sm bg-buoy px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-white hover:bg-ink transition-colors">
          <Plus size={14} /> New
        </Link>
      </div>
      {rows.length === 0 &&
        (admin.role === "admin" ? (
          <ImportSupplyButton count={supplyCategories.length} />
        ) : (
          <p className="mt-8 text-sm text-ink-muted">
            The website is showing the built-in categories. Ask an administrator to import them here.
          </p>
        ))}
      <SupplyCategoryList rows={rows} />
    </div>
  );
}
