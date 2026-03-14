"use client";

// Форма сотрудника организации.
// Здесь можно создать сотрудника или изменить его.
// Роль выбирается из списка ролей организации.

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Worker, WorkerRole } from "@/types/worker";

type WorkerFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  roles: WorkerRole[];
  initialData?: Worker | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (data: {
    full_name: string;
    telegram_id?: number | null;
    telegram_username?: string | null;
    phone?: string | null;
    email?: string | null;
    role_id?: number | null;
    is_active?: boolean;
  }) => void;
};

export function WorkerFormDialog({
  open,
  mode,
  roles,
  initialData,
  isSubmitting = false,
  onClose,
  onSubmit,
}: WorkerFormDialogProps) {
  const [fullName, setFullName] = useState("");
  const [telegramId, setTelegramId] = useState("");
  const [telegramUsername, setTelegramUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [roleId, setRoleId] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === "edit" && initialData) {
      setFullName(initialData.full_name ?? "");
      setTelegramId(
        initialData.telegram_id !== null && initialData.telegram_id !== undefined
          ? String(initialData.telegram_id)
          : ""
      );
      setTelegramUsername(initialData.telegram_username ?? "");
      setPhone(initialData.phone ?? "");
      setEmail(initialData.email ?? "");
      setRoleId(
        initialData.role_id !== null && initialData.role_id !== undefined
          ? String(initialData.role_id)
          : ""
      );
      setIsActive(initialData.is_active ?? true);
    } else {
      setFullName("");
      setTelegramId("");
      setTelegramUsername("");
      setPhone("");
      setEmail("");
      setRoleId("");
      setIsActive(true);
    }
  }, [open, mode, initialData]);

  if (!open) {
    return null;
  }

  const handleSubmit = () => {
    if (!fullName.trim()) {
      return;
    }

    onSubmit({
      full_name: fullName.trim(),
      telegram_id: telegramId.trim() ? Number(telegramId) : null,
      telegram_username: telegramUsername.trim() || null,
      phone: phone.trim() || null,
      email: email.trim() || null,
      role_id: roleId.trim() ? Number(roleId) : null,
      is_active: isActive,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-zinc-800 bg-[#111317] p-6 shadow-2xl">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-zinc-100">
            {mode === "create" ? "Создать сотрудника" : "Редактировать сотрудника"}
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            Заполни данные сотрудника и назначь ему роль.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-zinc-300">ФИО</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Например, Иван Иванов"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">Telegram ID</label>
            <input
              value={telegramId}
              onChange={(e) => setTelegramId(e.target.value)}
              placeholder="Например, 123456789"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Telegram username
            </label>
            <input
              value={telegramUsername}
              onChange={(e) => setTelegramUsername(e.target.value)}
              placeholder="@username"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">Телефон</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 999 123-45-67"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-zinc-300">Роль</label>
            <select
              value={roleId}
              onChange={(e) => setRoleId(e.target.value)}
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none"
            >
              <option value="">Без роли</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex items-center gap-3 rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3">
            <input
              id="worker-is-active"
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="worker-is-active" className="text-sm text-zinc-300">
              Сотрудник активен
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
            disabled={isSubmitting || !fullName.trim()}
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