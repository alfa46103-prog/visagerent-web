"use client";

// Первая живая страница товаров.
// Здесь уже подключаем backend, поиск и states.

import { useMemo, useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { ProductListState } from "@/components/products/product-list-state";
import { ProductsTable } from "@/components/products/products-table";
import { useProducts } from "@/hooks/use-products";

export default function ProductsPage() {
  // Локальное состояние строки поиска.
  // Пока без debounce — сначала запускаем базовую версию.
  const [search, setSearch] = useState("");

  // Подготовим параметры запроса.
  const queryParams = useMemo(
    () => ({
      search: search.trim() || undefined,
      skip: 0,
      limit: 50,
    }),
    [search]
  );

  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useProducts(queryParams);

  return (
    <>
      <Topbar title="Products" subtitle="Каталог товаров" />

      <main className="p-6 md:p-8">
        {/* Верхняя панель страницы */}
        <section className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-medium text-zinc-100">
              Все товары
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Просмотр каталога товаров магазина
            </p>
          </div>

          <div className="flex w-full max-w-md items-center rounded-2xl border border-zinc-800 bg-[#111317] px-4 py-3">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Поиск по названию..."
              className="w-full bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>
        </section>

        {/* Состояние загрузки */}
        {isLoading ? (
          <ProductListState
            title="Загружаем товары..."
            description="Подключаемся к backend и получаем список товаров."
          />
        ) : null}

        {/* Состояние ошибки */}
        {isError ? (
          <ProductListState
            title="Не удалось загрузить товары"
            description={
              error instanceof Error
                ? error.message
                : "Произошла ошибка при загрузке списка товаров."
            }
          />
        ) : null}

        {/* Пустой список */}
        {!isLoading && !isError && (!products || products.length === 0) ? (
          <ProductListState
            title="Товары пока не найдены"
            description="Добавь товары в backend или измени параметры поиска."
          />
        ) : null}

        {/* Таблица товаров */}
        {!isLoading && !isError && products && products.length > 0 ? (
          <ProductsTable products={products} />
        ) : null}
      </main>
    </>
  );
}