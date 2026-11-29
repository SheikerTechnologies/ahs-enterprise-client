import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/adminGuard";
import { SupplyCategoryModel } from "@/lib/models/SupplyCategory";
import { SUPPLY_PATHS } from "@/lib/adminHandlers";
import { supplyCategories } from "@/lib/data";

export const dynamic = "force-dynamic";

/**
 * Copies the built-in supply categories (lib/data.ts) into MongoDB so they can be edited.
 * Until this runs, the public page shows the built-in list while the admin list is empty.
 * Existing categories (matched by title) are left untouched.
 */
export async function POST(req: Request) {
  const { error } = await requireAdmin(req, { role: "admin" });
  if (error) return error;

  try {
    await connectDB();
    const last = await SupplyCategoryModel.findOne({}, { order: 1 }).sort({ order: -1 }).lean();
    const start = (last?.order ?? 0) + 1;
    const res = await SupplyCategoryModel.bulkWrite(
      supplyCategories.map((c, i) => ({
        updateOne: {
          filter: { title: c.title },
          update: { $setOnInsert: { ...c, order: start + i, published: true } },
          upsert: true,
        },
      }))
    );
    SUPPLY_PATHS.forEach((p) => revalidatePath(p));
    return NextResponse.json({ ok: true, inserted: res.upsertedCount });
  } catch (err) {
    console.error("[admin supply] import failed:", err);
    return NextResponse.json({ error: "Could not import the categories." }, { status: 500 });
  }
}
