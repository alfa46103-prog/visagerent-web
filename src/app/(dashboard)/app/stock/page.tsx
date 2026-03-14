import { Topbar } from "@/components/layout/topbar";

export default function StockPage() {
  return (
    <>
      <Topbar title="Stock" subtitle="Склад и остатки" />
      <main className="p-6 md:p-8">
        <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6 text-zinc-300">
          Страница склада
        </div>
      </main>
    </>
  );
}