"use client";

// Форма привязки сотрудника к точке.
// Выбираем сотрудника из списка сотрудников организации.

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Worker } from "@/types/worker";

type PointWorkerFormDialogProps = {
  open: boolean;
  workers: Worker[];
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (data: {
    worker_id: number;
    is_primary: boolean;
  }) => void;
};

export function PointWorkerFormDialog({
  open,
  workers,
  isSubmitting = false,
  onClose,
  onSubmit,
}: PointWorkerFormDialogProps) {
  const [workerId, setWorkerId] = useState("");
  const [isPrimary, setIsPrimary] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    setWorkerId("");
    setIsPrimary(false);
  }, [open]);

  if (!open) {
    return null;
  }

  const handleSubmit = () => {
    if (!workerId.trim()) {
      return;
    }

    onSubmit({
      worker_id: Number(workerId),
      is_primary: isPrimary,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6">
      <div className="w-full max-w-lg rounded-[28px] border border-zinc-800 bg-[#111317] p-6 shadow-2xl">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-zinc-100">
            Привязать сотрудника к точке
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Выбери сотрудника организации и при необходимости отметь его как
            основного.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-zinc-300">Сотрудник</label>
            <select
              value={workerId}
              onChange={(e) => setWorkerId(e.target.value)}
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none"
            >
              <option value="">Выбери сотрудника</option>
              {workers.map((worker) => (
                <option key={worker.id} value={worker.id}>
                  {worker.full_name}
                  {worker.role?.name ? ` — ${worker.role.name}` : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3">
            <input
              id="point-worker-primary"
              type="checkbox"
              checked={isPrimary}
              onChange={(e) => setIsPrimary(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="point-worker-primary" className="text-sm text-zinc-300">
              Сделать основным сотрудником точки
            </label>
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
            disabled={isSubmitting || !workerId}
          >
            {isSubmitting ? "Сохраняем..." : "Привязать"}
          </Button>
        </div>
      </div>
    </div>
  );
}