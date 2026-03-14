"use client";

// Страница организаций платформы.
// Здесь уже есть:
// - список
// - поиск
// - создание
// - редактирование

import { useMemo, useState } from "react";
import { Topbar } from "@/components/layout/topbar";
import { Button } from "@/components/ui/button";
import { OrganizationsTable } from "@/components/organizations/organizations-table";
import { OrganizationFormDialog } from "@/components/organizations/organization-form-dialog";
import {
  useOrganizations,
  useCreateOrganization,
  useUpdateOrganization,
} from "@/hooks/use-organizations";
import type { Organization } from "@/types/organization";

export default function OrganizationsPage() {
  const [search, setSearch] = useState("");

  // Состояние модалки.
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedOrganization, setSelectedOrganization] =
    useState<Organization | null>(null);

  const params = useMemo(
    () => ({
      search: search || undefined,
      skip: 0,
      limit: 50,
    }),
    [search]
  );

  const {
    data: organizations,
    isLoading,
    isError,
    error,
  } = useOrganizations(params);

  const createMutation = useCreateOrganization();
  const updateMutation = useUpdateOrganization();

  // Открыть модалку на создание.
  const handleOpenCreate = () => {
    setDialogMode("create");
    setSelectedOrganization(null);
    setIsDialogOpen(true);
  };

  // Открыть модалку на редактирование.
  const handleOpenEdit = (organization: Organization) => {
    setDialogMode("edit");
    setSelectedOrganization(organization);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    // Пока запрос отправляется, не закрываем форму случайно.
    if (createMutation.isPending || updateMutation.isPending) {
      return;
    }

    setIsDialogOpen(false);
  };

  
  const handleSubmitDialog = async (data: {
    name: string;
    slug: string;
    is_active: boolean;
    settings: Record<string, unknown>;
  }) => {
    try {
      if (dialogMode === "create") {
        await createMutation.mutateAsync({
          name: data.name,
          slug: data.slug,
          is_active: data.is_active,
          settings: data.settings,
        });
      } else if (dialogMode === "edit" && selectedOrganization) {
        await updateMutation.mutateAsync({
          organizationId: selectedOrganization.id,
          data: {
            name: data.name,
            slug: data.slug,
            is_active: data.is_active,
            settings: data.settings,
          },
        });
      }

      setIsDialogOpen(false);
    } catch {
      // Ошибка покажется выше через mutationError
    }
  };

  const mutationError =
    createMutation.error instanceof Error
      ? createMutation.error.message
      : updateMutation.error instanceof Error
      ? updateMutation.error.message
      : null;

  return (
    <>
      <Topbar title="Organizations" subtitle="Магазины на платформе" />

      <main className="p-6 md:p-8">
        {/* Header */}
        <section className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-medium text-zinc-100">
              Все организации
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Управление магазинами платформы
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row">
            {/* Поиск */}
            <div className="flex w-full min-w-[320px] items-center rounded-2xl border border-zinc-800 bg-[#111317] px-4 py-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск магазина..."
                className="w-full bg-transparent text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
              />
            </div>

            {/* Кнопка создания */}
            <Button className="rounded-xl" onClick={handleOpenCreate}>
              Создать организацию
            </Button>
          </div>
        </section>

        {/* Ошибка списка */}
        {isError ? (
          <div className="mb-6 rounded-2xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
            {error instanceof Error ? error.message : "Ошибка загрузки организаций"}
          </div>
        ) : null}

        {/* Ошибка мутации */}
        {mutationError ? (
          <div className="mb-6 rounded-2xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
            {mutationError}
          </div>
        ) : null}

        {/* Loading */}
        {isLoading ? (
          <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6 text-zinc-400">
            Загружаем организации...
          </div>
        ) : null}

        {/* Таблица */}
        {!isLoading && organizations && organizations.length > 0 ? (
          <OrganizationsTable
            organizations={organizations}
            onEdit={handleOpenEdit}
          />
        ) : null}

        {/* Empty state */}
        {!isLoading && organizations && organizations.length === 0 ? (
          <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6 text-zinc-400">
            Организации не найдены
          </div>
        ) : null}

        {/* Модалка формы */}
        <OrganizationFormDialog
          open={isDialogOpen}
          mode={dialogMode}
          initialData={selectedOrganization}
          isSubmitting={createMutation.isPending || updateMutation.isPending}
          onClose={handleCloseDialog}
          onSubmit={handleSubmitDialog}
        />
      </main>
    </>
  );
}