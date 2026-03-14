"use client";

// Защита маршрутов.
// Важно: ждём hydration zustand,
// иначе после reload будет ложный logout.

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

type AllowedUserType = "worker" | "super_admin";

type ProtectedRouteProps = {
  allowed: AllowedUserType;
  children: React.ReactNode;
};

export function ProtectedRoute({
  allowed,
  children,
}: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, userType } = useAuth();

  // состояние гидрации zustand
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }

    if (userType !== allowed) {
      router.replace("/login");
    }
  }, [allowed, isAuthenticated, userType, router, isHydrated]);

  if (!isHydrated) {
    return (
      <div className="admin-shell flex min-h-screen items-center justify-center">
        <div className="rounded-2xl border border-zinc-800 bg-[#111317] px-5 py-4 text-sm text-zinc-400">
          Инициализация сессии...
        </div>
      </div>
    );
  }

  if (!isAuthenticated || userType !== allowed) {
    return null;
  }

  return <>{children}</>;
}