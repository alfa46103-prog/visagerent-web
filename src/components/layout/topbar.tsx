"use client";

// Верхняя панель страницы.
// Теперь вместо статичного блока пользователя
// используем отдельный UserMenu.

import { UserMenu } from "@/components/layout/user-menu";

type TopbarProps = {
  title: string;
  subtitle?: string;
};

export function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-zinc-800 px-6 md:px-8">
      <div className="min-w-0">
        <h1 className="truncate text-2xl font-semibold tracking-tight text-zinc-50">
          {title}
        </h1>

        {subtitle ? (
          <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
        ) : null}
      </div>

      <UserMenu />
    </header>
  );
}