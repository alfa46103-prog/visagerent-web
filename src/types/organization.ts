// Типы для организаций.
// Подгоняем их под реальную backend-схему.

export type Organization = {
  id: number;
  name: string;
  slug: string;
  is_active: boolean;
  settings: Record<string, unknown>;
  created_at?: string;
  updated_at?: string;
};

export type OrganizationListParams = {
  search?: string;
  skip?: number;
  limit?: number;
};

export type CreateOrganizationPayload = {
  name: string;
  slug: string;
  is_active: boolean;
  settings: Record<string, unknown>;
};

export type UpdateOrganizationPayload = {
  name?: string;
  slug?: string;
  is_active?: boolean;
  settings?: Record<string, unknown>;
};