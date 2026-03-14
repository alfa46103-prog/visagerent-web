"use client";

// Карточка конкретной организации.
// Теперь страница строится как "центр управления магазином":
// - overview
// - points
// - service token
// - позже добавим workers / orders / finance / bot

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { OrganizationFormDialog } from "@/components/organizations/organization-form-dialog";
import { ServiceTokenCard } from "@/components/organizations/service-token-card";
import { OrganizationPointsSection } from "@/components/organizations/organization-points-section";
import { OrganizationWorkersSection } from "@/components/organizations/organization-workers-section";
import { OrganizationPointWorkersSection } from "@/components/organizations/organization-point-workers-section";
import {
  useOrganization,
  useUpdateSingleOrganization,
} from "@/hooks/use-organization";

export default function OrganizationDetailsPage() {
  const params = useParams();

  // Достаём id организации из URL.
  const organizationId = useMemo(() => {
    const raw = params?.id;
    const value = Array.isArray(raw) ? raw[0] : raw;
    return Number(value);
  }, [params]);

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const {
    data: organization,
    isLoading,
    isError,
    error,
  } = useOrganization(organizationId);

  const updateMutation = useUpdateSingleOrganization(organizationId);

  const handleSubmitEdit = async (data: {
    name: string;
    slug: string;
    is_active: boolean;
    settings: Record<string, unknown>;
  }) => {
    try {
      await updateMutation.mutateAsync({
        name: data.name,
        slug: data.slug,
        is_active: data.is_active,
        settings: data.settings,
      });

      setIsEditDialogOpen(false);
    } catch {
      // Ошибку покажем в интерфейсе ниже.
    }
  };

  const mutationError =
    updateMutation.error instanceof Error
      ? updateMutation.error.message
      : null;

  return (
    <>
      <Topbar
        title="Organization Details"
        subtitle="Подробная информация о магазине"
      />

      <main className="p-6 md:p-8">
        {/* Loading */}
        {isLoading ? (
          <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6 text-zinc-400">
            Загружаем организацию...
          </div>
        ) : null}

        {/* Ошибка загрузки */}
        {isError ? (
          <div className="rounded-[28px] border border-red-900/50 bg-red-950/20 p-6 text-red-300">
            {error instanceof Error
              ? error.message
              : "Ошибка загрузки организации"}
          </div>
        ) : null}

        {/* Ошибка обновления */}
        {mutationError ? (
          <div className="mb-6 rounded-[28px] border border-red-900/50 bg-red-950/20 p-6 text-red-300">
            {mutationError}
          </div>
        ) : null}

        {/* Основной контент */}
        {!isLoading && !isError && organization ? (
          <div className="space-y-6">
            {/* Hero / header */}
            <section className="flex flex-col gap-4 rounded-[28px] border border-zinc-800 bg-[#111317] p-6 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="text-sm text-zinc-500">
                  Организация #{organization.id}
                </div>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-50">
                  {organization.name}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
                    slug: {organization.slug}
                  </span>

                  <span
                    className={
                      organization.is_active
                        ? "rounded-full border border-emerald-900/50 bg-emerald-950/30 px-3 py-1 text-xs text-emerald-300"
                        : "rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs text-zinc-400"
                    }
                  >
                    {organization.is_active ? "Активна" : "Неактивна"}
                  </span>
                </div>
              </div>

              <Button
                className="rounded-xl"
                onClick={() => setIsEditDialogOpen(true)}
              >
                Изменить организацию
              </Button>
            </section>

            {/* Overview */}
            <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
              <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
                <h3 className="text-lg font-medium text-zinc-100">Overview</h3>

                <div className="mt-6 space-y-4">
                  <div>
                    <div className="text-xs uppercase tracking-wide text-zinc-500">
                      Название
                    </div>
                    <div className="mt-1 text-sm text-zinc-100">
                      {organization.name}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-wide text-zinc-500">
                      Slug
                    </div>
                    <div className="mt-1 text-sm text-zinc-100">
                      {organization.slug}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-wide text-zinc-500">
                      Статус
                    </div>
                    <div className="mt-1 text-sm text-zinc-100">
                      {organization.is_active ? "Активна" : "Неактивна"}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-wide text-zinc-500">
                      Создана
                    </div>
                    <div className="mt-1 text-sm text-zinc-100">
                      {organization.created_at ?? "—"}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-wide text-zinc-500">
                      Обновлена
                    </div>
                    <div className="mt-1 text-sm text-zinc-100">
                      {organization.updated_at ?? "—"}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
                <h3 className="text-lg font-medium text-zinc-100">Settings</h3>

                <p className="mt-2 text-sm text-zinc-400">
                  Системные настройки организации в JSON-формате
                </p>

                <pre className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-xs leading-6 text-zinc-300">
{JSON.stringify(organization.settings ?? {}, null, 2)}
                </pre>
              </div>
            </section>

            {/* Points */}
            <OrganizationPointsSection organizationId={organization.id} />

            {/* Bot token */}
            <ServiceTokenCard organizationId={organization.id} />

            <OrganizationWorkersSection organizationId={organization.id} />

            <OrganizationPointWorkersSection organizationId={organization.id} />
            {/* Заглушки следующих секций */}
            

            <section className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
                <h3 className="text-lg font-medium text-zinc-100">Orders</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Здесь позже будет обзор заказов организации.
                </p>
              </div>

              <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
                <h3 className="text-lg font-medium text-zinc-100">Finance</h3>
                <p className="mt-2 text-sm text-zinc-400">
                  Read-only блок для просмотра финансов организации.
                </p>
              </div>
            </section>

            <section className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
              <h3 className="text-lg font-medium text-zinc-100">Bot</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Здесь позже добавим статус Telegram-бота и диагностику.
              </p>
            </section>
          </div>
        ) : null}

        {/* Модалка редактирования */}
        <OrganizationFormDialog
          open={isEditDialogOpen}
          mode="edit"
          initialData={organization ?? null}
          isSubmitting={updateMutation.isPending}
          onClose={() => {
            if (!updateMutation.isPending) {
              setIsEditDialogOpen(false);
            }
          }}
          onSubmit={handleSubmitEdit}
        />
      </main>
    </>
  );
}