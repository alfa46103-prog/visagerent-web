"use client";

// Layout супер-админки.
// Оборачиваем всё в ProtectedRoute,
// чтобы сюда попадал только super_admin.

import { AppSidebar } from "@/components/layout/app-sidebar";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowed="super_admin">
      <div className="admin-shell flex min-h-screen">
        <AppSidebar mode="super-admin" title="VisageRENT" />
        <div className="flex min-h-screen flex-1 flex-col">{children}</div>
      </div>
    </ProtectedRoute>
  );
}