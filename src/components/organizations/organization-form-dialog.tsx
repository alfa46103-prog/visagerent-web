"use client";

// Форма создания/редактирования организации.
// Теперь соответствует backend-схеме:
// - name
// - slug
// - is_active
// - settings

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Organization } from "@/types/organization";

type OrganizationFormDialogProps = {
  open: boolean;
  mode: "create" | "edit";
  initialData?: Organization | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    slug: string;
    is_active: boolean;
    settings: Record<string, unknown>;
  }) => void;
};

export function OrganizationFormDialog({
  open,
  mode,
  initialData,
  isSubmitting = false,
  onClose,
  onSubmit,
}: OrganizationFormDialogProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [settingsText, setSettingsText] = useState("{}");
  const [jsonError, setJsonError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    if (mode === "edit" && initialData) {
      setName(initialData.name ?? "");
      setSlug(initialData.slug ?? "");
      setIsActive(initialData.is_active ?? true);
      setSettingsText(JSON.stringify(initialData.settings ?? {}, null, 2));
    } else {
      setName("");
      setSlug("");
      setIsActive(true);
      setSettingsText("{}");
    }

    setJsonError(null);
  }, [open, mode, initialData]);

  if (!open) {
    return null;
  }

  const handleSubmit = () => {
    if (!name.trim() || !slug.trim()) {
      return;
    }

    try {
      const parsedSettings = JSON.parse(settingsText);

      setJsonError(null);

      onSubmit({
        name: name.trim(),
        slug: slug.trim(),
        is_active: isActive,
        settings: parsedSettings,
      });
    } catch {
      setJsonError("Поле settings должно содержать валидный JSON.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-2xl rounded-[28px] border border-zinc-800 bg-[#111317] p-6 shadow-2xl">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-zinc-100">
            {mode === "create" ? "Создать организацию" : "Редактировать организацию"}
          </h3>

          <p className="mt-2 text-sm text-zinc-400">
            {mode === "create"
              ? "Заполни данные нового магазина."
              : "Измени данные существующей организации."}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Название
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например, FlowShop"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Slug
            </label>

            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="Например, flowshop"
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3">
            <input
              id="org-is-active"
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="org-is-active" className="text-sm text-zinc-300">
              Организация активна
            </label>
          </div>

          <div>
            <label className="mb-2 block text-sm text-zinc-300">
              Settings (JSON)
            </label>

            <textarea
              value={settingsText}
              onChange={(e) => setSettingsText(e.target.value)}
              rows={8}
              className="w-full rounded-2xl border border-zinc-800 bg-[#0d0f12] px-4 py-3 font-mono text-sm text-zinc-100 outline-none placeholder:text-zinc-500"
            />

            {jsonError ? (
              <div className="mt-2 text-sm text-red-400">{jsonError}</div>
            ) : null}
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
            disabled={isSubmitting || !name.trim() || !slug.trim()}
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