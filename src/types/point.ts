// Типы для точек магазина.
// Подгоняем под реальную backend-схему PointCreate / PointUpdate / PointRead.

export type Point = {
  id: number;
  org_id: number;
  name: string;
  description?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  phone?: string | null;
  work_hours: Record<string, string>;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
};

export type CreatePointPayload = {
  name: string;
  description?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  phone?: string | null;
  work_hours: Record<string, string>;
  is_active: boolean;
};

export type UpdatePointPayload = {
  name?: string;
  description?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  phone?: string | null;
  work_hours?: Record<string, string> | null;
  is_active?: boolean;
};