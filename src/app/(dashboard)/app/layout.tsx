"use client";

// Layout зоны магазина.
// Оборачиваем всё в ProtectedRoute,
// чтобы сюда попадали только worker-пользователи.

import { AppSidebar } from "@/components/layout/app-sidebar";
import { ProtectedRoute } from "@/components/auth/protected-route";
import { useAuthStore } from "@/stores/auth-store";

export default function AppDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const storeName = useAuthStore((state) => state.storeName);

  return (
    <ProtectedRoute allowed="worker">
      <div className="admin-shell flex min-h-screen">
        <AppSidebar mode="app" title={storeName ?? "My Store"} />
        <div className="flex min-h-screen flex-1 flex-col">{children}</div>
      </div>
    </ProtectedRoute>
  );
}