"use client";

// Хук для удобной работы с авторизацией.
// Здесь собираем всё, что часто нужно в UI:
// - токен
// - тип пользователя
// - имя
// - permissions
// - проверки ролей
// - logout

import { useMemo } from "react";
import { useAuthStore } from "@/stores/auth-store";

export function useAuth() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const userType = useAuthStore((state) => state.userType);
  const displayName = useAuthStore((state) => state.displayName);
  const storeName = useAuthStore((state) => state.storeName);
  const permissions = useAuthStore((state) => state.permissions);
  const clearSession = useAuthStore((state) => state.clearSession);

  // Пользователь считается авторизованным,
  // если у него есть access token.
  const isAuthenticated = !!accessToken;

  // Проверки типа пользователя.
  const isWorker = userType === "worker";
  const isSuperAdmin = userType === "super_admin";

  // Проверка конкретного permission.
  const hasPermission = (permission: string) => {
    return !!permissions?.[permission];
  };

  // Удобный logout.
  const logout = () => {
    clearSession();
  };

  return useMemo(
    () => ({
      accessToken,
      userType,
      displayName,
      storeName,
      permissions,
      isAuthenticated,
      isWorker,
      isSuperAdmin,
      hasPermission,
      logout,
    }),
    [
      accessToken,
      userType,
      displayName,
      storeName,
      permissions,
      isAuthenticated,
      isWorker,
      isSuperAdmin,
    ]
  );
}