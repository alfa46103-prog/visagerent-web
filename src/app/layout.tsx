// Глобальный layout всего приложения.
// Здесь подключаем глобальные стили и провайдеры.

import "./globals.css";
import type { Metadata } from "next";
import { QueryProvider } from "@/providers/query-provider";

export const metadata: Metadata = {
  title: "VisageRENT",
  description: "Админка магазинов и платформа управления",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}