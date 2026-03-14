import { Topbar } from "@/components/layout/topbar";

// Первый экран dashboard магазина.

export default function AppDashboardPage() {
  return (
    <>
      <Topbar
        title="Dashboard"
        subtitle="Ключевые показатели магазина"
      />

      <main className="p-6 md:p-8">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Заказы сегодня</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">128</div>
          </div>

          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Выручка</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">
              48 200 ₽
            </div>
          </div>

          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Низкий остаток</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">14</div>
          </div>

          <div className="rounded-[24px] border border-zinc-800 bg-[#111317] p-6">
            <div className="text-sm text-zinc-400">Сотрудники</div>
            <div className="mt-4 text-3xl font-semibold text-zinc-50">9</div>
          </div>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
            <h2 className="text-lg font-medium text-zinc-100">
              Последние заказы
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Здесь позже будет таблица последних заказов.
            </p>

            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-300">
                Заказ #1042 · Новый · 1 240 ₽
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-300">
                Заказ #1041 · В обработке · 2 990 ₽
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-300">
                Заказ #1040 · Доставляется · 3 410 ₽
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
            <h2 className="text-lg font-medium text-zinc-100">
              Быстрые действия
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Здесь будут быстрые переходы по ключевым разделам.
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-300">
                Перейти к товарам
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-300">
                Проверить склад
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-300">
                Открыть сотрудников
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}