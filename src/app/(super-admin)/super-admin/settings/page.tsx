import { Topbar } from "@/components/layout/topbar";

// Страница настроек платформы.
// Пока это базовая заглушка, позже подключим реальные настройки.

export default function SuperAdminSettingsPage() {
  return (
    <>
      <Topbar title="Platform Settings" subtitle="Настройки платформы" />

      <main className="p-6 md:p-8">
        <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6 text-zinc-300">
          Страница настроек платформы
        </div>
      </main>
    </>
  );
}