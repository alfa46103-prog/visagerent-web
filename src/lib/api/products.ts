// API-функции для работы с товарами.
// Пока делаем только получение списка товаров.

import { apiRequest } from "@/lib/api/client";
import type { Product, ProductListParams } from "@/types/product";

function buildProductsQuery(params: ProductListParams = {}) {
  const searchParams = new URLSearchParams();

  // Добавляем параметры только если они реально переданы.
  if (typeof params.category_id === "number") {
    searchParams.set("category_id", String(params.category_id));
  }

  if (typeof params.is_active === "boolean") {
    searchParams.set("is_active", String(params.is_active));
  }

  if (params.search) {
    searchParams.set("search", params.search);
  }

  searchParams.set("skip", String(params.skip ?? 0));
  searchParams.set("limit", String(params.limit ?? 20));

  return searchParams.toString();
}

export async function getProducts(
  token: string,
  params: ProductListParams = {}
): Promise<Product[]> {
  const query = buildProductsQuery(params);

  return apiRequest<Product[]>(`/products/?${query}`, {
    method: "GET",
    token,
  });
}