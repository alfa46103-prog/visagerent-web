"use client";

// Небольшой блок пользователя в правом верхнем углу.
// Пока без dropdown-menu, но уже с logout.

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function UserMenu() {
  const router = useRouter();
  const { displayName, userType, logout } = useAuth();

  // Человекочитаемая роль для UI.
  const roleLabel =
    userType === "super_admin"
      ? "Super Admin"
      : userType === "worker"
      ? "Store Staff"
      : "User";

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <div className="flex items-center gap-3">
      <div className="rounded-2xl border border-zinc-800 bg-[#111317] px-4 py-3">
        <div className="text-right">
          <div className="text-sm font-medium text-zinc-100">
            {displayName ?? "Пользователь"}
          </div>
          <div className="text-xs text-zinc-400">{roleLabel}</div>
        </div>
      </div>

      <Button
        variant="secondary"
        className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
        onClick={handleLogout}
      >
        Выйти
      </Button>
    </div>
  );
}