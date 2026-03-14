"use client";

// Секция привязок сотрудников к точкам.
// Для каждой точки можно:
// - посмотреть сотрудников
// - привязать сотрудника
// - снять сотрудника
// - отметить основного

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { PointWorkerFormDialog } from "@/components/organizations/point-worker-form-dialog";
import { useOrganizationPoints } from "@/hooks/use-organization-points";
import {
  useAssignWorkerToPoint,
  usePointWorkers,
  useRemovePointWorker,
  useUpdatePointWorkerPrimary,
} from "@/hooks/use-point-workers";
import { useOrganizationWorkers } from "@/hooks/use-organization-workers";
import type { Point } from "@/types/point";

type Props = {
  organizationId: number;
};

function PointWorkersCard({
  organizationId,
  point,
}: {
  organizationId: number;
  point: Point;
}) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const workersQuery = useOrganizationWorkers(organizationId);
  const pointWorkersQuery = usePointWorkers(organizationId, point.id);

  const assignMutation = useAssignWorkerToPoint(organizationId, point.id);
  const updatePrimaryMutation = useUpdatePointWorkerPrimary(organizationId, point.id);
  const removeMutation = useRemovePointWorker(organizationId, point.id);

  const availableWorkers = useMemo(
    () => workersQuery.data?.filter((worker) => worker.is_active) ?? [],
    [workersQuery.data]
  );

  const handleAssign = async (data: { worker_id: number; is_primary: boolean }) => {
    try {
      await assignMutation.mutateAsync(data);
      setIsDialogOpen(false);
    } catch {
      // Ошибку покажем ниже
    }
  };

  const combinedError =
    assignMutation.error instanceof Error
      ? assignMutation.error.message
      : updatePrimaryMutation.error instanceof Error
      ? updatePrimaryMutation.error.message
      : removeMutation.error instanceof Error
      ? removeMutation.error.message
      : pointWorkersQuery.error instanceof Error
      ? pointWorkersQuery.error.message
      : null;

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4">
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-base font-medium text-zinc-100">{point.name}</div>
          <div className="mt-1 text-sm text-zinc-500">
            {point.address || "Адрес не указан"}
          </div>
        </div>

        <Button className="rounded-xl" onClick={() => setIsDialogOpen(true)}>
          Привязать сотрудника
        </Button>
      </div>

      {combinedError ? (
        <div className="mb-4 rounded-xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
          {combinedError}
        </div>
      ) : null}

      {pointWorkersQuery.isLoading ? (
        <div className="text-sm text-zinc-400">Загружаем привязки...</div>
      ) : null}

      {!pointWorkersQuery.isLoading &&
      pointWorkersQuery.data &&
      pointWorkersQuery.data.length === 0 ? (
        <div className="text-sm text-zinc-400">
          К этой точке пока не привязаны сотрудники.
        </div>
      ) : null}

      {!pointWorkersQuery.isLoading &&
      pointWorkersQuery.data &&
      pointWorkersQuery.data.length > 0 ? (
        <div className="space-y-3">
          {pointWorkersQuery.data.map((link) => {
            const worker = workersQuery.data?.find((w) => w.id === link.worker_id);

            return (
              <div
                key={link.id}
                className="rounded-xl border border-zinc-800 bg-[#111317] p-4"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="font-medium text-zinc-100">
                      {worker?.full_name || `Worker #${link.worker_id}`}
                    </div>

                    <div className="mt-1 text-sm text-zinc-400">
                      {worker?.role?.name || "Без роли"}
                    </div>

                    {link.is_primary ? (
                      <div className="mt-2 inline-flex rounded-full border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 text-xs text-emerald-300">
                        Основной сотрудник точки
                      </div>
                    ) : null}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="secondary"
                      className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                      onClick={() =>
                        updatePrimaryMutation.mutate({
                          pointWorkerId: link.id,
                          isPrimary: !link.is_primary,
                        })
                      }
                      disabled={updatePrimaryMutation.isPending}
                    >
                      {link.is_primary ? "Снять primary" : "Сделать primary"}
                    </Button>

                    <Button
                      variant="secondary"
                      className="rounded-xl border border-red-900/50 bg-red-950/30 text-red-200 hover:bg-red-950/50"
                      onClick={() => removeMutation.mutate(link.id)}
                      disabled={removeMutation.isPending}
                    >
                      Снять с точки
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      <PointWorkerFormDialog
        open={isDialogOpen}
        workers={availableWorkers}
        isSubmitting={assignMutation.isPending}
        onClose={() => {
          if (!assignMutation.isPending) {
            setIsDialogOpen(false);
          }
        }}
        onSubmit={handleAssign}
      />
    </div>
  );
}

export function OrganizationPointWorkersSection({ organizationId }: Props) {
  const pointsQuery = useOrganizationPoints(organizationId);

  return (
    <section className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-zinc-100">Point Assignments</h3>
        <p className="mt-2 text-sm text-zinc-400">
          Привязка сотрудников к точкам организации
        </p>
      </div>

      {pointsQuery.isLoading ? (
        <div className="text-sm text-zinc-400">Загружаем точки...</div>
      ) : null}

      {pointsQuery.isError ? (
        <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
          {pointsQuery.error instanceof Error
            ? pointsQuery.error.message
            : "Ошибка загрузки точек"}
        </div>
      ) : null}

      {!pointsQuery.isLoading &&
      !pointsQuery.isError &&
      pointsQuery.data &&
      pointsQuery.data.length === 0 ? (
        <div className="text-sm text-zinc-400">
          У организации нет точек. Сначала создай хотя бы одну точку.
        </div>
      ) : null}

      {!pointsQuery.isLoading &&
      !pointsQuery.isError &&
      pointsQuery.data &&
      pointsQuery.data.length > 0 ? (
        <div className="space-y-4">
          {pointsQuery.data.map((point) => (
            <PointWorkersCard
              key={point.id}
              organizationId={organizationId}
              point={point}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}