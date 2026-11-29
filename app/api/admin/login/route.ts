import { NextResponse } from "next/server";
import { connectDB, isDbConfigured } from "@/lib/mongodb";
import { AdminUserModel } from "@/lib/models/AdminUser";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";
import { isCrossSite } from "@/lib/adminGuard";
import { clientIp, isLimited, overLimit, recordHit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

const WINDOW = 15 * 60 * 1000;
const MAX_PER_IP = 20; // all attempts from one IP / 15 min
const MAX_FAILS_PER_EMAIL = 8; // failed attempts on one account / 15 min, from any IP

// Real bcrypt hash used to keep timing similar when the email doesn't exist
let dummyHash: Promise<string> | null = null;
const getDummyHash = () => (dummyHash ??= hashPassword("not-a-real-password"));

const tooMany = () =>
  NextResponse.json({ error: "Too many attempts. Try again in a few minutes." }, { status: 429 });

export async function POST(req: Request) {
  if (isCrossSite(req)) return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  if (!isDbConfigured() || !process.env.AUTH_SECRET) {
    return NextResponse.json({ error: "Admin login is not configured on this server." }, { status: 503 });
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 200);
  const password = String(body.password ?? "");
  if (!email || !password || password.length > 200) {
    return NextResponse.json({ error: "Enter your email and password." }, { status: 400 });
  }

  try {
    const emailKey = `login-email:${email}`;
    if (await overLimit(`login-ip:${clientIp(req)}`, MAX_PER_IP, WINDOW)) return tooMany();
    if (await isLimited(emailKey, MAX_FAILS_PER_EMAIL, WINDOW)) return tooMany();

    await connectDB();
    const user = await AdminUserModel.findOne({ email }).select("+passwordHash");
    const ok = await verifyPassword(password, user?.passwordHash ?? (await getDummyHash()));
    if (!user || !user.active || !ok) {
      await recordHit(emailKey, WINDOW);
      return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const token = await createSessionToken({
      uid: String(user._id),
      name: user.name,
      role: user.role ?? "editor",
      tv: user.tokenVersion ?? 0,
    });
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });
    return res;
  } catch (err) {
    console.error("[admin login] failed:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
