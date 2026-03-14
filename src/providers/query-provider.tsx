"use client";

// Провайдер для TanStack Query.
// Нужен, чтобы удобно работать с API, кэшировать запросы
// и потом легко обновлять данные после мутаций.

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Создаём QueryClient один раз на всё приложение.
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Данные считаются "свежими" 30 секунд.
            staleTime: 30_000,
            // Не перезапрашиваем всё при каждом фокусе окна.
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}