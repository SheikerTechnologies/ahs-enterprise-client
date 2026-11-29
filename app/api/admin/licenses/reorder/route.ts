import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import { requireAdmin } from "@/lib/adminGuard";
import { LicenseModel } from "@/lib/models/License";
import { LICENSE_PATHS } from "@/lib/adminHandlers";

export const dynamic = "force-dynamic";

/** Body: { ids: string[] } — the full list in its new order. */
export async function POST(req: Request) {
  const { error } = await requireAdmin(req);
  if (error) return error;
  const body = (await req.json().catch(() => null)) as { ids?: unknown } | null;
  const ids = Array.isArray(body?.ids) ? body.ids.map(String) : null;
  if (!ids?.length || ids.length > 500 || !ids.every((id) => mongoose.isValidObjectId(id)) || new Set(ids).size !== ids.length) {
    return NextResponse.json({ error: "Invalid order." }, { status: 400 });
  }

  try {
    await connectDB();
    await LicenseModel.bulkWrite(
      ids.map((id, i) => ({ updateOne: { filter: { _id: id }, update: { $set: { order: i + 1 } } } }))
    );
    LICENSE_PATHS.forEach((p) => revalidatePath(p));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[admin licenses] reorder failed:", err);
    return NextResponse.json({ error: "Could not save the order." }, { status: 500 });
  }
}
