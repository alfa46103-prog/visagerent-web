"use client";

// Модалка для создания/редактирования точки магазина.
// Важно:
// в backend поле work_hours остаётся JSON,
// но в интерфейсе мы редактируем его как удобные поля по дням недели.

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Point } from "@/types/point";

type PointFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  initialData?: Point | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    description?: string | null;
    address?: string | null;
    latitude?: number | null;
    longitude?: number | null;
    phone?: string | null;
    work_hours: Record<string, string>;
    is_active: boolean;
  }) => void;
};

// Описание дней недели.
// key — это ключ, который пойдёт в backend JSON.
// label — это подпись в интерфейсе.
const WEEK_DAYS = [
  { key: "mon", label: "Понедельник" },
  { key: "tue", label: "Вторник" },
  { key: "wed", label: "Среда" },
  { key: "thu", label: "Четверг" },
  { key: "fri", label: "Пятница" },
  { key: "sat", label: "Суббота" },
  { key: "sun", label: "Воскресенье" },
] as const;

type WorkHoursFormState = Record<string, string>;

export function PointFormDialog({
  open,
  mode,
  initialData,
  isSubmitting = false,
  onClose,
  onSubmit,
}: PointFormDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [phone, setPhone] = useState("");
  const [isActive, setIsActive] = useState(true);

  // Здесь храним рабочие часы по дням.
  // Значение — обычная строка вида "09:00-21:00".
  const [workHours, setWorkHours] = useState<WorkHoursFormState>({
    mon: "",
    tue: "",
    wed: "",
    thu: "",
    fri: "",
    sat: "",
    sun: "",
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === "edit" && initialData) {
      setName(initialData.name ?? "");
      setDescription(initialData.description ?? "");
      setAddress(initialData.address ?? "");
      setLatitude(
        initialData.latitude !== null && initialData.latitude !== undefined
          ? String(initialData.latitude)
          : ""
      );
      setLongitude(
        initialData.longitude !== null && initialData.longitude !== undefined
          ? String(initialData.longitude)
          : ""
      );
      setPhone(initialData.phone ?? "");
      setIsActive(initialData.is_active ?? true);

      // Подставляем рабочие часы из backend JSON в форму.
      setWorkHours({
        mon: initialData.work_hours?.mon ?? "",
        tue: initialData.work_hours?.tue ?? "",
        wed: initialData.work_hours?.wed ?? "",
        thu: initialData.work_hours?.thu ?? "",
        fri: initialData.work_hours?.fri ?? "",
        sat: initialData.work_hours?.sat ?? "",
        sun: initialData.work_hours?.sun ?? "",
      });
    } else {
      // Сброс формы для создания новой точки.
      setName("");
      setDescription("");
      setAddress("");
      setLatitude("");
      setLongitude("");
      setPhone("");
      setIsActive(true);
      setWorkHours({
        mon: "",
        tue: "",
        wed: "",
        thu: "",
        fri: "",
        sat: "",
        sun: "",
      });
    }
  }, [open, mode, initialData]);

  if (!open) {
    return null;
  }

  const handleWorkHoursChange = (dayKey: string, value: string) => {
    setWorkHours((prev) => ({
      ...prev,
      [dayKey]: value,
    }));
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      return;
    }

    // Собираем итоговый JSON для backend.
    // Пустые строки не отправляем, чтобы не захламлять JSON.
    const normalizedWorkHours: Record<string, string> = {};

    for (const day of WEEK_DAYS) {
      const value = workHours[day.key]?.trim();

      if (value) {
        normalizedWorkHours[day.key] = value;
      }
    }

    onSubmit({
      name: name.trim(),
      description: description.trim() || null,
      address: address.trim() || null,
      latitude: latitude.trim() ? Number(latitude) : null,
      longitude: longitude.trim() ? Number(longitude) : null,
      phone: phone.trim() || null,
      work_hours: normalizedWorkHours,
      is_active: isActive,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-zinc-800 bg-[#111317] p-6 shadow-2xl">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-zinc-100">
            {mode === "create" ? "Создать точку" : "Редактировать точку"}
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            {mode === "create"
              ? "Заполни данные новой точки магазина."
              : "Измени данные существующей точки."}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-zinc-300">Название</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, Центральный магазин"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-zinc-300">Описание</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Краткое описание точки"
              rows={3}
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-zinc-300">Адрес</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Например, ул. Ленина, 15"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">Широта</label>
            <input
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              placeholder="55.751244"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">Долгота</label>
            <input
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              placeholder="37.618423"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm text-zinc-300">Телефон</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 999 123-45-67"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          {/* Блок рабочих часов */}
          <div className="md:col-span-2 rounded-2xl border border-zinc-800 bg-[#0d0f12] p-4">
            <div className="mb-4">
              <div className="text-sm font-medium text-zinc-200">
                Часы работы
              </div>
              <div className="mt-1 text-xs text-zinc-500">
                Заполняй в формате, например: 09:00-21:00
              </div>
            </div>

            <div className="grid gap-3">
              {WEEK_DAYS.map((day) => (
                <div
                  key={day.key}
                  className="grid items-center gap-2 md:grid-cols-[180px_1fr]"
                >
                  <label className="text-sm text-zinc-300">{day.label}</label>

                  <input
                    value={workHours[day.key] ?? ""}
                    onChange={(e) =>
                      handleWorkHoursChange(day.key, e.target.value)
                    }
                    placeholder="Например, 09:00-21:00"
                    className="w-full rounded-xl border border-zinc-800 bg-[#111317] px-4 py-2.5 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2 flex items-center gap-3 rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3">
            <input
              id="point-is-active"
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="point-is-active" className="text-sm text-zinc-300">
              Точка активна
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