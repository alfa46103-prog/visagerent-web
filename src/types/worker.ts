// Типы сотрудников и ролей.
// Подгоняем под реальные backend-схемы.

export type WorkerRole = {
  id: number;
  org_id: number;
  name: string;
  description?: string | null;
  permissions: Record<string, boolean>;
  created_at?: string;
  updated_at?: string;
};

export type Worker = {
  id: number;
  org_id: number;
  full_name: string;
  telegram_id?: number | null;
  telegram_username?: string | null;
  phone?: string | null;
  email?: string | null;
  role_id?: number | null;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  role?: WorkerRole | null;
};

export type CreateWorkerRolePayload = {
  name: string;
  description?: string | null;
  permissions: Record<string, boolean>;
};

export type UpdateWorkerRolePayload = {
  name?: string;
  description?: string | null;
  permissions?: Record<string, boolean>;
};

export type CreateWorkerPayload = {
  full_name: string;
  telegram_id?: number | null;
  telegram_username?: string | null;
  phone?: string | null;
  email?: string | null;
  role_id?: number | null;
};

export type UpdateWorkerPayload = {
  full_name?: string;
  telegram_id?: number | null;
  telegram_username?: string | null;
  phone?: string | null;
  email?: string | null;
  role_id?: number | null;
  is_active?: boolean;
};