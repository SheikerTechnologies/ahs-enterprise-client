import { NextResponse } from "next/server";
import { SESSION_COOKIE, getCurrentAdmin } from "@/lib/auth";
import { isCrossSite } from "@/lib/adminGuard";
import { connectDB } from "@/lib/mongodb";
import { AdminUserModel } from "@/lib/models/AdminUser";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (isCrossSite(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });

  // Invalidate the token on the server too, so a copied cookie stops working.
  // This signs the user out on every device.
  const admin = await getCurrentAdmin();
  if (admin) {
    try {
      await connectDB();
      await AdminUserModel.updateOne({ _id: admin.id }, { $inc: { tokenVersion: 1 } });
    } catch (err) {
      console.error("[admin logout] could not revoke session:", err);
    }
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
