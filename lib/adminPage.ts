import { redirect } from "next/navigation";
import { getCurrentAdmin, hasRole, type AdminRole } from "./auth";

/**
 * Call at the top of EVERY admin page (not only the layout). Layouts don't
 * gate the pages under them: a page segment can render and reach the RSC
 * payload on its own, so each page must check the session before it reads data.
 */
export async function requireAdminPage(role?: AdminRole) {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  if (!hasRole(admin, role)) redirect("/admin");
  return admin;
}
