import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/adminGuard";
import { LicenseModel } from "@/lib/models/License";
import { LICENSE_PATHS } from "@/lib/adminHandlers";
import { licenseDocuments } from "@/lib/data";

export const dynamic = "force-dynamic";

/**
 * Copies the built-in licences (lib/data.ts) into MongoDB so they can be edited.
 * Until this runs, the public page shows the built-in list while the admin list is empty.
 * Existing licences (matched by title) are left untouched.
 */
export async function POST(req: Request) {
  const { error } = await requireAdmin(req, { role: "admin" });
  if (error) return error;

  if (!Array.isArray(licenseDocuments) || !licenseDocuments.length) {
    return NextResponse.json(
      { error: "The built-in licence list is not loaded. Restart the server (stop npm run dev and start it again), then try again." },
      { status: 500 }
    );
  }

  try {
    await connectDB();
    const last = await LicenseModel.findOne({}, { order: 1 }).sort({ order: -1 }).lean();
    const start = (last?.order ?? 0) + 1;
    const res = await LicenseModel.bulkWrite(
      licenseDocuments.map(({ published, ...l }, i) => ({
        updateOne: {
          filter: { title: l.title },
          update: { $setOnInsert: { ...l, order: start + i, published: published !== false } },
          upsert: true,
        },
      }))
    );
    LICENSE_PATHS.forEach((p) => revalidatePath(p));
    return NextResponse.json({ ok: true, inserted: res.upsertedCount });
  } catch (err) {
    console.error("[admin licenses] import failed:", err);
    // Admin-only route: show the reason so it can be fixed without reading server logs.
    const reason = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: `Could not import the licences: ${reason}` }, { status: 500 });
  }
}
