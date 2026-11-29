import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { connectDB, isDbConfigured } from "./mongodb";
import { AdminUserModel } from "./models/AdminUser";

export const SESSION_COOKIE = "ahs_admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export type AdminRole = "admin" | "editor";

/** `tv` = the user's tokenVersion when the token was issued (see AdminUser). */
type SessionPayload = { uid: string; name: string; role: string; tv: number };
export type AdminSession = SessionPayload;

export type CurrentAdmin = { id: string; name: string; email: string; role: AdminRole };

function secretKey() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET must be set (at least 32 characters)");
  return new TextEncoder().encode(s);
}

export async function createSessionToken(payload: SessionPayload) {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE}s`)
    .sign(secretKey());
}

export async function getSession(): Promise<AdminSession | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    return {
      uid: String(payload.uid),
      name: String(payload.name),
      role: String(payload.role),
      tv: Number(payload.tv ?? 0),
    };
  } catch {
    return null;
  }
}

/**
 * Session + a live database check, so deactivating a user, resetting their
 * password or signing out (all bump tokenVersion) takes effect immediately.
 */
export async function getCurrentAdmin(): Promise<CurrentAdmin | null> {
  const session = await getSession();
  if (!session || !isDbConfigured()) return null;
  try {
    await connectDB();
    const user = await AdminUserModel.findById(session.uid).lean();
    if (!user || !user.active) return null;
    if ((user.tokenVersion ?? 0) !== session.tv) return null;
    return { id: String(user._id), name: user.name, email: user.email, role: (user.role ?? "editor") as AdminRole };
  } catch {
    return null;
  }
}

export const hasRole = (admin: CurrentAdmin, role?: AdminRole) => !role || role === "editor" || admin.role === "admin";
