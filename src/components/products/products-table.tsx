"use client";

// Таблица товаров.
// Пока делаем аккуратный, чистый список.
// Позже сюда добавим:
// - пагинацию
// - действия
// - редактирование
// - переход в карточку товара

import type { Product } from "@/types/product";

type ProductsTableProps = {
  products: Product[];
};

export function ProductsTable({ products }: ProductsTableProps) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-zinc-800 bg-[#111317]">
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="border-b border-zinc-800 bg-[#0d0f12]">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                ID
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                Название
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                Описание
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wide text-zinc-500">
                Статус
              </th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="border-b border-zinc-800 last:border-b-0 hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4 text-sm text-zinc-300">
                  #{product.id}
                </td>

                <td className="px-6 py-4">
                  <div className="font-medium text-zinc-100">
                    {product.name}
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-zinc-400">
                  {product.description?.trim()
                    ? product.description
                    : "—"}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={
                      product.is_active === false
                        ? "inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-400"
                        : "inline-flex rounded-full border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 text-xs text-emerald-300"
                    }
                  >
                    {product.is_active === false ? "Неактивен" : "Активен"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}