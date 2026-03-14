// Базовый HTTP-клиент для общения с backend.
// Здесь собираем URL backend и делаем универсальный helper для fetch.

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  token?: string | null;
  body?: unknown;
};

// Базовый URL backend.
// Сейчас можно задать через .env.local:
// NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
//
// Если переменная не задана, используем локальный fallback.
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", token, body } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  // Пробуем аккуратно вытащить JSON даже при ошибке,
  // чтобы показать понятный detail от backend.
  let payload: unknown = null;

  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const detail =
      typeof payload === "object" &&
      payload !== null &&
      "detail" in payload &&
      typeof (payload as { detail?: unknown }).detail === "string"
        ? (payload as { detail: string }).detail
        : `Request failed with status ${response.status}`;

    throw new Error(detail);
  }

  return payload as T;
}