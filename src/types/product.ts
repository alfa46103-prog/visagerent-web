// Типы для товаров.
// Здесь описываем минимальный набор полей,
// который нужен для списка товаров в админке.
//
// Если backend вернёт больше полей — не страшно.
// Главное, чтобы нужные нам поля были описаны.

export type Product = {
  id: number;
  name: string;
  description?: string | null;
  is_active?: boolean;
  category_id?: number | null;
  created_at?: string;
  updated_at?: string;
};

export type ProductListParams = {
  category_id?: number;
  is_active?: boolean;
  search?: string;
  skip?: number;
  limit?: number;
};