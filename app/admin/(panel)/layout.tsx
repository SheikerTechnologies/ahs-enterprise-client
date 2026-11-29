import { requireAdminPage } from "@/lib/adminPage";
import { AdminNav, type AdminNavItem } from "@/components/admin/AdminNav";
import { LogoutButton } from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

// `icon` is a name (plain string), resolved inside the AdminNav client component.
const nav: (AdminNavItem & { adminOnly?: boolean })[] = [
  { href: "/admin", label: "Dashboard", icon: "dashboard" },
  { href: "/admin/projects", label: "Projects", icon: "projects" },
  { href: "/admin/services", label: "Services", icon: "services" },
  { href: "/admin/clients", label: "Clients", icon: "clients" },
  { href: "/admin/supply-categories", label: "Supply Categories", icon: "supply" },
  { href: "/admin/licenses", label: "Licenses", icon: "licenses" },
  { href: "/admin/messages", label: "Messages", icon: "messages" },
  { href: "/admin/settings", label: "Settings", icon: "settings", adminOnly: true },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  // Each page checks the session too (see lib/adminPage.ts); this one is for the sidebar.
  const admin = await requireAdminPage();
  const items = nav.filter((n) => !n.adminOnly || admin.role === "admin").map(({ href, label, icon }) => ({ href, label, icon }));

  return (
    <div className="min-h-screen bg-fog md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-ink px-5 py-6 text-white md:min-h-screen">
        <p className="font-display text-xl font-extrabold uppercase tracking-wide">
          AHS <span className="text-amber">Admin</span>
        </p>
        <AdminNav items={items} />
        <div className="mt-10 border-t border-white/10 pt-5">
          <p className="text-sm text-white/80">{admin.name}</p>
          <p className="mb-4 text-xs text-white/55">{admin.email}</p>
          <LogoutButton />
        </div>
      </aside>
      <main id="main" className="p-6 md:p-10">{children}</main>
    </div>
  );
}
