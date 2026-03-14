"use client";

// Секция точек магазина внутри карточки организации.
// Подгоняем под реальную схему Point.

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PointFormDialog } from "@/components/organizations/point-form-dialog";
import {
  useCreateOrganizationPoint,
  useOrganizationPoints,
  useUpdateOrganizationPoint,
} from "@/hooks/use-organization-points";
import type { Point } from "@/types/point";

type OrganizationPointsSectionProps = {
  organizationId: number;
};

export function OrganizationPointsSection({
  organizationId,
}: OrganizationPointsSectionProps) {
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPoint, setSelectedPoint] = useState<Point | null>(null);

  const {
    data: points,
    isLoading,
    isError,
    error,
  } = useOrganizationPoints(organizationId);

  const createMutation = useCreateOrganizationPoint(organizationId);
  const updateMutation = useUpdateOrganizationPoint(organizationId);

  const handleOpenCreate = () => {
    setDialogMode("create");
    setSelectedPoint(null);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (point: Point) => {
    setDialogMode("edit");
    setSelectedPoint(point);
    setIsDialogOpen(true);
  };

  const handleSubmit = async (data: {
    name: string;
    description?: string | null;
    address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    work_hours: Record<string, string>;
    is_active: boolean;
  }) => {
    try {
      if (dialogMode === "create") {
        await createMutation.mutateAsync({
          name: data.name,
          description: data.description,
          address: data.address,
          latitude: data.latitude,
          longitude: data.longitude,
          phone: data.phone,
          work_hours: data.work_hours,
          is_active: data.is_active,
        });
      } else if (dialogMode === "edit" && selectedPoint) {
        await updateMutation.mutateAsync({
          pointId: selectedPoint.id,
          data: {
            name: data.name,
            description: data.description,
            address: data.address,
            latitude: data.latitude,
            longitude: data.longitude,
            phone: data.phone,
            work_hours: data.work_hours,
            is_active: data.is_active,
          },
        });
      }

      setIsDialogOpen(false);
    } catch {
      // Ошибку покажем ниже.
    }
  };

  const mutationError =
    createMutation.error instanceof Error
      ? createMutation.error.message
      : updateMutation.error instanceof Error
      ? updateMutation.error.message
      : null;

  return (
    <section className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="text-lg font-medium text-zinc-100">Points</h3>
          <p className="mt-2 text-sm text-zinc-400">
            Точки магазина и их базовые данные
          </p>
        </div>

        <Button className="rounded-xl" onClick={handleOpenCreate}>
          Создать точку
        </Button>
      </div>

      {mutationError ? (
        <div className="mt-4 rounded-2xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
          {mutationError}
        </div>
      ) : null}

      {isLoading ? (
        <div className="mt-6 text-sm text-zinc-400">Загружаем точки...</div>
      ) : null}

      {isError ? (
        <div className="mt-6 rounded-2xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
          {error instanceof Error ? error.message : "Ошибка загрузки точек"}
        </div>
      ) : null}

      {!isLoading && !isError && points && points.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4 text-sm text-zinc-400">
          У этой организации пока нет точек.
        </div>
      ) : null}

      {!isLoading && !isError && points && points.length > 0 ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800">
          <table className="min-w-full">
            <thead className="border-b border-zinc-800 bg-[#0d0f12]">
              <tr>
                <th className="px-4 py-3 text-left text-xs uppercase text-zinc-500">
                  ID
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase text-zinc-500">
                  Название
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase text-zinc-500">
                  Адрес
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase text-zinc-500">
                  Телефон
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase text-zinc-500">
                  Статус
                </th>
                <th className="px-4 py-3 text-left text-xs uppercase text-zinc-500">
                  Действия
                </th>
              </tr>
            </thead>

            <tbody>
              {points.map((point) => (
                <tr
                  key={point.id}
                  className="border-b border-zinc-800 last:border-none hover:bg-white/[0.02]"
                >
                  <td className="px-4 py-4 text-sm text-zinc-400">
                    #{point.id}
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-zinc-100">
                    {point.name}
                  </td>

                  <td className="px-4 py-4 text-sm text-zinc-400">
                    {point.address || "—"}
                  </td>

                  <td className="px-4 py-4 text-sm text-zinc-400">
                    {point.phone || "—"}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={
                        point.is_active
                          ? "inline-flex rounded-full border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 text-xs text-emerald-300"
                          : "inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-400"
                      }
                    >
                      {point.is_active ? "Активна" : "Неактивна"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <Button
                      variant="secondary"
                      className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                      onClick={() => handleOpenEdit(point)}
                    >
                      Изменить
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <PointFormDialog
        open={isDialogOpen}
        mode={dialogMode}
        initialData={selectedPoint}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        onClose={() => {
          if (!createMutation.isPending && !updateMutation.isPending) {
            setIsDialogOpen(false);
          }
        }}
        onSubmit={handleSubmit}
      />
    </section>
  );
}