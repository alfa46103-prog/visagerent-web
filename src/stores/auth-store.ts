"use client";

// Zustand-store для хранения авторизации.
// Пока делаем простую и понятную модель:
// - accessToken
// - тип пользователя
// - имя
// - название магазина
// - permissions
//
// Важно:
// данные дополнительно сохраняем в localStorage,
// чтобы после перезагрузки страницы сессия не исчезала сразу.

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { PermissionMap, UserType } from "@/types/auth";

type AuthStore = {
  accessToken: string | null;
  userType: UserType;
  displayName: string | null;
  storeName: string | null;
  permissions: PermissionMap;

  setSession: (data: {
    accessToken: string;
    userType: UserType;
    displayName?: string | null;
    storeName?: string | null;
    permissions?: PermissionMap;
  }) => void;

  clearSession: () => void;
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: null,
      userType: null,
      displayName: null,
      storeName: null,
      permissions: {},

      setSession: (data) =>
        set({
          accessToken: data.accessToken,
          userType: data.userType,
          displayName: data.displayName ?? null,
          storeName: data.storeName ?? null,
          permissions: data.permissions ?? {},
        }),

      clearSession: () =>
        set({
          accessToken: null,
          userType: null,
          displayName: null,
          storeName: null,
          permissions: {},
        }),
    }),
    {
      name: "visagerent-auth",
      // Используем localStorage только в браузере.
      storage: createJSONStorage(() => localStorage),
    }
  )
);