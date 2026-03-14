"use client";

// Query-hook для загрузки товаров.
// Оборачиваем вызов API в TanStack Query,
// чтобы получить loading/error/caching из коробки.

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api/products";
import { useAuth } from "@/hooks/use-auth";
import type { ProductListParams } from "@/types/product";

export function useProducts(params: ProductListParams = {}) {
  const { accessToken, isAuthenticated, userType } = useAuth();

  return useQuery({
    // Query key включает фильтры.
    // Это важно, чтобы кэш учитывал search/limit и т.д.
    queryKey: ["products", params],

    // Загружаем товары только если есть токен
    // и пользователь — сотрудник магазина.
    enabled: !!accessToken && isAuthenticated && userType === "worker",

    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getProducts(accessToken, params);
    },
  });
}