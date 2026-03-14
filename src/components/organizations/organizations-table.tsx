"use client";

// Таблица организаций.
// Теперь название организации кликабельно и ведёт в карточку.

import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { Organization } from "@/types/organization";

type Props = {
  organizations: Organization[];
  onEdit: (organization: Organization) => void;
};

export function OrganizationsTable({ organizations, onEdit }: Props) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-zinc-800 bg-[#111317]">
      <table className="min-w-full">
        <thead className="border-b border-zinc-800 bg-[#0d0f12]">
          <tr>
            <th className="px-6 py-4 text-left text-xs uppercase text-zinc-500">
              ID
            </th>

            <th className="px-6 py-4 text-left text-xs uppercase text-zinc-500">
              Название
            </th>

            <th className="px-6 py-4 text-left text-xs uppercase text-zinc-500">
              Slug
            </th>

            <th className="px-6 py-4 text-left text-xs uppercase text-zinc-500">
              Статус
            </th>

            <th className="px-6 py-4 text-left text-xs uppercase text-zinc-500">
              Действия
            </th>
          </tr>
        </thead>

        <tbody>
          {organizations.map((org) => (
            <tr
              key={org.id}
              className="border-b border-zinc-800 last:border-none hover:bg-white/[0.02]"
            >
              <td className="px-6 py-4 text-sm text-zinc-400">#{org.id}</td>

              <td className="px-6 py-4 text-sm font-medium">
                <Link
                  href={`/super-admin/organizations/${org.id}`}
                  className="text-zinc-100 transition hover:text-white"
                >
                  {org.name}
                </Link>
              </td>

              <td className="px-6 py-4 text-sm text-zinc-400">{org.slug}</td>

              <td className="px-6 py-4">
                <span
                  className={
                    org.is_active
                      ? "inline-flex rounded-full border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 text-xs text-emerald-300"
                      : "inline-flex rounded-full border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-400"
                  }
                >
                  {org.is_active ? "Активна" : "Неактивна"}
                </span>
              </td>

              <td className="px-6 py-4">
                <Button
                  variant="secondary"
                  className="rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-100 hover:bg-zinc-800"
                  onClick={() => onEdit(org)}
                >
                  Изменить
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}