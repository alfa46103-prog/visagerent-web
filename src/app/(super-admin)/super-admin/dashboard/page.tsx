import { Topbar } from "@/components/layout/topbar";

// Первый экран супер-админки платформы.

export default function SuperAdminDashboardPage() {
  return (
    <>
      <Topbar
        title="Platform Dashboard"
        subtitle="Сводка по всей платформе"
      />

      <main className="p-6 md:p-8">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Организации</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">24</div>
          </div>

          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Активные боты</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">22</div>
          </div>

          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Заказы за сутки</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">1 284</div>
          </div>

          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Ошибки</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">3</div>
          </div>
        </section>
      </main>
    </>
  );
}