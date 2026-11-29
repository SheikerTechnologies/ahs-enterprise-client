"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderKanban, Wrench, Building2, Mail, Settings, Package, FileBadge, type LucideIcon } from "lucide-react";

// Icons are looked up here, in the client component: a Server Component (the admin layout)
// can only pass plain data such as strings to a Client Component, not icon components.
const ICONS = {
  dashboard: LayoutDashboard,
  projects: FolderKanban,
  services: Wrench,
  clients: Building2,
  supply: Package,
  licenses: FileBadge,
  messages: Mail,
  settings: Settings,
} satisfies Record<string, LucideIcon>;

export type AdminNavIcon = keyof typeof ICONS;

export type AdminNavItem = {
  href: string;
  label: string;
  icon: AdminNavIcon;
};

export function AdminNav({ items }: { items: AdminNavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  return (
    <nav className="mt-8 space-y-1" aria-label="Admin">
      {items.map(({ href, label, icon }) => {
        const active = isActive(href);
        const Icon = ICONS[icon];
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-sm border-l-2 px-3 py-2.5 text-sm transition-colors ${
              active
                ? "border-amber bg-white/5 text-amber"
                : "border-transparent text-white/85 hover:bg-white/10 hover:text-amber"
            }`}
          >
            <Icon size={16} className={active ? "text-amber" : "text-amber/70"} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
