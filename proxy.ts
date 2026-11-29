import { NextResponse, type NextRequest } from "next/server";

// Must match SESSION_COOKIE in lib/auth.ts (not imported: proxy should not pull in server/DB code).
const SESSION_COOKIE = "ahs_admin_session";

/**
 * First, cheap gate for the admin panel: no session cookie → straight to the login page.
 * This only checks that a cookie exists. The real check (signature, user still active,
 * session not revoked) happens in every admin page and API route.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();
  if (req.cookies.get(SESSION_COOKIE)?.value) return NextResponse.next();
  return NextResponse.redirect(new URL("/admin/login", req.url));
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
