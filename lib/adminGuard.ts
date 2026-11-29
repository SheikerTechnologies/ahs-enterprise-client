import { NextResponse } from "next/server";
import { getCurrentAdmin, hasRole, type AdminRole } from "./auth";

/** True when the request comes from another site (extra protection on top of SameSite cookies). */
export function isCrossSite(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host !== host;
  } catch {
    // e.g. "Origin: null" from sandboxed frames or privacy-preserving redirects
    return true;
  }
}

/**
 * For admin API routes: returns the admin, or a ready-made error response.
 * Pass `{ role: "admin" }` for actions editors may not take (backup, settings, deletes).
 */
export async function requireAdmin(req: Request, opts: { role?: AdminRole } = {}) {
  if (isCrossSite(req)) {
    return { admin: null, error: NextResponse.json({ error: "Forbidden." }, { status: 403 }) };
  }
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { admin: null, error: NextResponse.json({ error: "Please sign in again." }, { status: 401 }) };
  }
  if (!hasRole(admin, opts.role)) {
    return { admin: null, error: NextResponse.json({ error: "Only an administrator can do this." }, { status: 403 }) };
  }
  return { admin, error: null };
}
