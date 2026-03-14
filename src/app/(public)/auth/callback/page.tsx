"use client";

// Страница callback после magic-link.
// Делаем максимально надёжную логику:
// 1. Берём token из query string
// 2. Проверяем его на backend
// 3. Сохраняем сессию
// 4. Делаем редирект через window.location.replace()
//    Это надёжнее для текущей dev-среды, чем router.replace().

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { verifyMagicLinkToken } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/auth-store";
import type { UserType } from "@/types/auth";

export default function AuthCallbackPage() {
  const searchParams = useSearchParams();

  const token = useMemo(() => searchParams.get("token"), [searchParams]);

  const setSession = useAuthStore((state) => state.setSession);

  const [statusText, setStatusText] = useState("Проверяем magic-ссылку...");
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    async function runAuthFlow() {
      if (!token) {
        setErrorText("В ссылке отсутствует token.");
        return;
      }

      try {
        setStatusText("Подтверждаем вход...");

        const result = await verifyMagicLinkToken(token);

        if (isCancelled) {
          return;
        }

        const resolvedUserType: UserType =
          result.user_type ??
          (result.redirect_to?.startsWith("/super-admin")
            ? "super_admin"
            : "worker");

        const displayName = result.user?.full_name ?? "Пользователь";
        const storeName = result.org?.name ?? null;

        setSession({
          accessToken: result.access_token,
          userType: resolvedUserType,
          displayName,
          storeName,
          permissions: result.permissions ?? {},
        });

        setStatusText("Вход выполнен. Перенаправляем...");

        // Определяем конечный путь.
        const target =
          result.redirect_to ||
          (resolvedUserType === "super_admin"
            ? "/super-admin/dashboard"
            : "/app/dashboard");

        // Даём zustand/localStorage один тик на сохранение.
        setTimeout(() => {
          if (!isCancelled) {
            window.location.replace(target);
          }
        }, 150);
      } catch (error) {
        if (isCancelled) {
          return;
        }

        const message =
          error instanceof Error ? error.message : "Не удалось выполнить вход.";

        setErrorText(message);
      }
    }

    runAuthFlow();

    return () => {
      isCancelled = true;
    };
  }, [setSession, token]);

  return (
    <main className="admin-shell flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-xl rounded-[28px] border border-zinc-800 bg-[#111317]/90 p-8 shadow-2xl">
        <div className="mb-4 inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
          VisageRENT Auth
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">
          Авторизация
        </h1>

        {!errorText ? (
          <p className="mt-4 text-sm leading-7 text-zinc-400">{statusText}</p>
        ) : null}

        {errorText ? (
          <div className="mt-6 rounded-2xl border border-red-900/50 bg-red-950/20 p-4">
            <div className="text-sm font-medium text-red-300">Ошибка входа</div>
            <div className="mt-2 text-sm text-red-200/90">{errorText}</div>
          </div>
        ) : null}
      </div>
    </main>
  );
}