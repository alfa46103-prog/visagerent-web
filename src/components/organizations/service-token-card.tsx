"use client";

// Карточка генерации service-token для Telegram-бота.
// Позволяет:
// - сгенерировать токен
// - показать токен на экране
// - скопировать токен

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useGenerateOrganizationServiceToken } from "@/hooks/use-organization-service-token";

type ServiceTokenCardProps = {
  organizationId: number;
};

export function ServiceTokenCard({
  organizationId,
}: ServiceTokenCardProps) {
  const [copied, setCopied] = useState(false);

  const mutation = useGenerateOrganizationServiceToken(organizationId);

  const handleGenerate = async () => {
    setCopied(false);

    try {
      await mutation.mutateAsync();
    } catch {
      // Ошибку покажем ниже в UI.
    }
  };

  const handleCopy = async () => {
    const token = mutation.data?.service_token;

    if (!token) {
      return;
    }

    try {
      await navigator.clipboard.writeText(token);
      setCopied(true);

      // Через короткое время убираем сообщение "скопировано".
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
      <h3 className="text-lg font-medium text-zinc-100">
        Telegram Bot Service Token
      </h3>

      <p className="mt-2 text-sm text-zinc-400">
        Этот токен нужен Telegram-боту магазина для безопасной работы с backend.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          className="rounded-xl"
          onClick={handleGenerate}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? "Генерируем..." : "Сгенерировать token"}
        </Button>

        {mutation.data?.service_token ? (
          <Button
            variant="secondary"
            className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
            onClick={handleCopy}
          >
            {copied ? "Скопировано" : "Копировать"}
          </Button>
        ) : null}
      </div>

      {mutation.error instanceof Error ? (
        <div className="mt-4 rounded-2xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
          {mutation.error.message}
        </div>
      ) : null}

      {mutation.data?.service_token ? (
        <div className="mt-6">
          <div className="mb-2 text-xs uppercase tracking-wide text-zinc-500">
            Service token
          </div>

          <pre className="overflow-x-auto rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-xs leading-6 text-zinc-300">
{mutation.data.service_token}
          </pre>

          <div className="mt-3 text-xs text-zinc-500">
            Срок действия: {mutation.data.expires_in}
          </div>
        </div>
      ) : null}
    </div>
  );
}