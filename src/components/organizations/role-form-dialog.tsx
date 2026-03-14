"use client";

// Форма роли сотрудника.
// Permissions редактируем через чекбоксы,
// а не как сырой JSON.

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { WORKER_PERMISSION_OPTIONS } from "@/constants/worker-permissions";
import type { WorkerRole } from "@/types/worker";
type WorkerPermissionOption = (typeof WORKER_PERMISSION_OPTIONS)[number];

type RoleFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  initialData?: WorkerRole | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    description?: string | null;
    permissions: Record<string, boolean>;
  }) => void;
};

export function RoleFormDialog({
  open,
  mode,
  initialData,
  isSubmitting = false,
  onClose,
  onSubmit,
}: RoleFormDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === "edit" && initialData) {
      setName(initialData.name ?? "");
      setDescription(initialData.description ?? "");
      setPermissions(initialData.permissions ?? {});
    } else {
      setName("");
      setDescription("");
      setPermissions({});
    }
  }, [open, mode, initialData]);

  if (!open) {
    return null;
  }

  const handleTogglePermission = (permissionKey: string) => {
    setPermissions((prev) => ({
      ...prev,
      [permissionKey]: !prev[permissionKey],
    }));
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      return;
    }

    onSubmit({
      name: name.trim(),
      description: description.trim() || null,
      permissions,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-zinc-800 bg-[#111317] p-6 shadow-2xl">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-zinc-100">
            {mode === "create" ? "Создать роль" : "Редактировать роль"}
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Настрой права сотрудника через галочки.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-zinc-300">Название роли</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Менеджер"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">Описание</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Краткое описание роли"
              rows={3}
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4">
            <div className="mb-4 text-sm font-medium text-zinc-200">
              Права роли
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {WORKER_PERMISSION_OPTIONS.map((option: (typeof WORKER_PERMISSION_OPTIONS)[number]) => (
                <label
                  key={option.key}
                  className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-[#111317] px-4 py-3"
                >
                  <input
                    type="checkbox"
                    checked={!!permissions[option.key]}
                    onChange={() => handleTogglePermission(option.key)}
                    className="h-4 w-4"
                  />

                  <span className="text-sm text-zinc-300">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button
            variant="secondary"
            className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Отмена
          </Button>

          <Button
            className="rounded-xl"
            onClick={handleSubmit}
            disabled={isSubmitting || !name.trim()}
          >
            {isSubmitting
              ? "Сохраняем..."
              : mode === "create"
              ? "Создать"
              : "Сохранить"}
          </Button>
        </div>
      </div>
    </div>
  );
}