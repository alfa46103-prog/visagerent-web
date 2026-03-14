"use client";

// Секция ролей и сотрудников внутри карточки организации.
// Здесь супер-админ может:
// - создать / изменить роль
// - создать / изменить сотрудника

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RoleFormDialog } from "@/components/organizations/role-form-dialog";
import { WorkerFormDialog } from "@/components/organizations/worker-form-dialog";
import {
  useCreateOrganizationRole,
  useCreateOrganizationWorker,
  useOrganizationRoles,
  useOrganizationWorkers,
  useUpdateOrganizationRole,
  useUpdateOrganizationWorker,
} from "@/hooks/use-organization-workers";
import type { Worker, WorkerRole } from "@/types/worker";

type Props = {
  organizationId: number;
};

export function OrganizationWorkersSection({ organizationId }: Props) {
  const [roleDialogMode, setRoleDialogMode] = useState<"create" | "edit">("create");
  const [isRoleDialogOpen, setIsRoleDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<WorkerRole | null>(null);

  const [workerDialogMode, setWorkerDialogMode] = useState<"create" | "edit">("create");
  const [isWorkerDialogOpen, setIsWorkerDialogOpen] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);

  const rolesQuery = useOrganizationRoles(organizationId);
  const workersQuery = useOrganizationWorkers(organizationId);

  const createRoleMutation = useCreateOrganizationRole(organizationId);
  const updateRoleMutation = useUpdateOrganizationRole(organizationId);

  const createWorkerMutation = useCreateOrganizationWorker(organizationId);
  const updateWorkerMutation = useUpdateOrganizationWorker(organizationId);

  const handleOpenCreateRole = () => {
    setRoleDialogMode("create");
    setSelectedRole(null);
    setIsRoleDialogOpen(true);
  };

  const handleOpenEditRole = (role: WorkerRole) => {
    setRoleDialogMode("edit");
    setSelectedRole(role);
    setIsRoleDialogOpen(true);
  };

  const handleOpenCreateWorker = () => {
    setWorkerDialogMode("create");
    setSelectedWorker(null);
    setIsWorkerDialogOpen(true);
  };

  const handleOpenEditWorker = (worker: Worker) => {
    setWorkerDialogMode("edit");
    setSelectedWorker(worker);
    setIsWorkerDialogOpen(true);
  };

  const handleSubmitRole = async (data: {
    name: string;
    description?: string | null;
    permissions: Record<string, boolean>;
  }) => {
    try {
      if (roleDialogMode === "create") {
        await createRoleMutation.mutateAsync(data);
      } else if (roleDialogMode === "edit" && selectedRole) {
        await updateRoleMutation.mutateAsync({
          roleId: selectedRole.id,
          data,
        });
      }

      setIsRoleDialogOpen(false);
    } catch {
      // Ошибку покажем ниже.
    }
  };

  const handleSubmitWorker = async (data: {
    full_name: string;
    telegram_id?: number | null;
    telegram_username?: string | null;
    phone?: string | null;
    email?: string | null;
    role_id?: number | null;
    is_active?: boolean;
  }) => {
    try {
      if (workerDialogMode === "create") {
        await createWorkerMutation.mutateAsync({
          full_name: data.full_name,
          telegram_id: data.telegram_id,
          telegram_username: data.telegram_username,
          phone: data.phone,
          email: data.email,
          role_id: data.role_id,
        });
      } else if (workerDialogMode === "edit" && selectedWorker) {
        await updateWorkerMutation.mutateAsync({
          workerId: selectedWorker.id,
          data: {
            full_name: data.full_name,
            telegram_id: data.telegram_id,
            telegram_username: data.telegram_username,
            phone: data.phone,
            email: data.email,
            role_id: data.role_id,
            is_active: data.is_active,
          },
        });
      }

      setIsWorkerDialogOpen(false);
    } catch {
      // Ошибку покажем ниже.
    }
  };

  const mutationError =
    createRoleMutation.error instanceof Error
      ? createRoleMutation.error.message
      : updateRoleMutation.error instanceof Error
      ? updateRoleMutation.error.message
      : createWorkerMutation.error instanceof Error
      ? createWorkerMutation.error.message
      : updateWorkerMutation.error instanceof Error
      ? updateWorkerMutation.error.message
      : null;

  return (
    <section className="rounded-[28px] border border-zinc-800 bg-[#111317] p-6">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-zinc-100">Workers & Roles</h3>
        <p className="mt-2 text-sm text-zinc-400">
          Управление ролями сотрудников и сотрудниками организации
        </p>
      </div>

      {mutationError ? (
        <div className="mb-6 rounded-2xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
          {mutationError}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Роли */}
        <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-base font-medium text-zinc-100">Roles</div>
              <div className="mt-1 text-sm text-zinc-500">
                Наборы прав для сотрудников
              </div>
            </div>

            <Button className="rounded-xl" onClick={handleOpenCreateRole}>
              Создать роль
            </Button>
          </div>

          {rolesQuery.isLoading ? (
            <div className="text-sm text-zinc-400">Загружаем роли...</div>
          ) : null}

          {rolesQuery.isError ? (
            <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
              {rolesQuery.error instanceof Error
                ? rolesQuery.error.message
                : "Ошибка загрузки ролей"}
            </div>
          ) : null}

          {!rolesQuery.isLoading &&
          !rolesQuery.isError &&
          rolesQuery.data &&
          rolesQuery.data.length === 0 ? (
            <div className="text-sm text-zinc-400">Роли пока не созданы.</div>
          ) : null}

          {!rolesQuery.isLoading &&
          !rolesQuery.isError &&
          rolesQuery.data &&
          rolesQuery.data.length > 0 ? (
            <div className="space-y-3">
              {rolesQuery.data.map((role) => (
                <div
                  key={role.id}
                  className="rounded-xl border border-zinc-800 bg-[#111317] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium text-zinc-100">{role.name}</div>
                      <div className="mt-1 text-sm text-zinc-400">
                        {role.description || "Без описания"}
                      </div>
                    </div>

                    <Button
                      variant="secondary"
                      className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                      onClick={() => handleOpenEditRole(role)}
                    >
                      Изменить
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Сотрудники */}
        <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-base font-medium text-zinc-100">Workers</div>
              <div className="mt-1 text-sm text-zinc-500">
                Сотрудники организации
              </div>
            </div>

            <Button className="rounded-xl" onClick={handleOpenCreateWorker}>
              Создать сотрудника
            </Button>
          </div>

          {workersQuery.isLoading ? (
            <div className="text-sm text-zinc-400">Загружаем сотрудников...</div>
          ) : null}

          {workersQuery.isError ? (
            <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-4 text-sm text-red-300">
              {workersQuery.error instanceof Error
                ? workersQuery.error.message
                : "Ошибка загрузки сотрудников"}
            </div>
          ) : null}

          {!workersQuery.isLoading &&
          !workersQuery.isError &&
          workersQuery.data &&
          workersQuery.data.length === 0 ? (
            <div className="text-sm text-zinc-400">
              Сотрудники пока не созданы.
            </div>
          ) : null}

          {!workersQuery.isLoading &&
          !workersQuery.isError &&
          workersQuery.data &&
          workersQuery.data.length > 0 ? (
            <div className="space-y-3">
              {workersQuery.data.map((worker) => (
                <div
                  key={worker.id}
                  className="rounded-xl border border-zinc-800 bg-[#111317] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium text-zinc-100">
                        {worker.full_name}
                      </div>

                      <div className="mt-1 text-sm text-zinc-400">
                        {worker.role?.name || "Без роли"}
                      </div>

                      <div className="mt-2 text-xs text-zinc-500">
                        {worker.telegram_id
                          ? `Telegram ID: ${worker.telegram_id}`
                          : "Telegram ID не указан"}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={
                          worker.is_active
                            ? "inline-flex rounded-full border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 text-xs text-emerald-300"
                            : "inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-400"
                        }
                      >
                        {worker.is_active ? "Активен" : "Неактивен"}
                      </span>

                      <Button
                        variant="secondary"
                        className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                        onClick={() => handleOpenEditWorker(worker)}
                      >
                        Изменить
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <RoleFormDialog
        open={isRoleDialogOpen}
        mode={roleDialogMode}
        initialData={selectedRole}
        isSubmitting={createRoleMutation.isPending || updateRoleMutation.isPending}
        onClose={() => {
          if (!createRoleMutation.isPending && !updateRoleMutation.isPending) {
            setIsRoleDialogOpen(false);
          }
        }}
        onSubmit={handleSubmitRole}
      />

      <WorkerFormDialog
        open={isWorkerDialogOpen}
        mode={workerDialogMode}
        roles={rolesQuery.data ?? []}
        initialData={selectedWorker}
        isSubmitting={createWorkerMutation.isPending || updateWorkerMutation.isPending}
        onClose={() => {
          if (!createWorkerMutation.isPending && !updateWorkerMutation.isPending) {
            setIsWorkerDialogOpen(false);
          }
        }}
        onSubmit={handleSubmitWorker}
      />
    </section>
  );
}