"use client";

// Боковое меню админки.
// Пока делаем два режима:
// 1. app — кабинет магазина / сотрудников
// 2. super-admin — платформа

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Settings,
  Building2,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SidebarMode = "app" | "super-admin";

type AppSidebarProps = {
  mode: SidebarMode;
  title: string;
};

const appItems = [
  { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { label: "Orders", href: "/app/orders", icon: ShoppingCart },
  { label: "Products", href: "/app/products", icon: Package },
  { label: "Stock", href: "/app/stock", icon: Boxes },
  { label: "Workers", href: "/app/workers", icon: Users },
  { label: "Settings", href: "/app/settings", icon: Settings },
];

const superAdminItems = [
  {
    label: "Dashboard",
    href: "/super-admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Organizations",
    href: "/super-admin/organizations",
    icon: Building2,
  },
  {
    label: "Platform Settings",
    href: "/super-admin/settings",
    icon: Shield,
  },
];

export function AppSidebar({ mode, title }: AppSidebarProps) {
  const pathname = usePathname();
  const items = mode === "app" ? appItems : superAdminItems;

  return (
    <aside className="hidden w-72 border-r border-zinc-800 bg-[#0d0e11]/95 md:flex md:flex-col">
      {/* Верхняя часть sidebar */}
      <div className="flex h-20 items-center border-b border-zinc-800 px-6">
        <div className="min-w-0">
          {/* Название магазина или платформы */}
          <div className="truncate text-lg font-semibold tracking-tight text-zinc-100">
            {title}
          </div>
          <div className="mt-1 text-sm text-zinc-400">
            {mode === "app" ? "Управление магазином" : "Управление платформой"}
          </div>
        </div>
      </div>

      {/* Пункты меню */}
      <nav className="flex-1 p-4">
        <div className="space-y-1.5">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-all",
                  isActive
                    ? "bg-zinc-800 text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Нижняя часть sidebar */}
      <div className="border-t border-zinc-800 p-4">
        <div className="rounded-2xl border border-zinc-800 bg-[#111317] p-4">
          <div className="text-sm font-medium text-zinc-100">VisageRENT</div>
          <div className="mt-1 text-xs leading-5 text-zinc-400">
            SaaS-платформа управления Telegram-магазинами
          </div>
        </div>
      </div>
    </aside>
  );
}