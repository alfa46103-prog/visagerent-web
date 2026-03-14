// API функции для работы с организациями.
// Здесь:
// - получение списка
// - получение одной организации
// - создание
// - обновление

import { apiRequest } from "@/lib/api/client";
import type {
  Organization,
  OrganizationListParams,
  CreateOrganizationPayload,
  UpdateOrganizationPayload,
} from "@/types/organization";

function buildQuery(params: OrganizationListParams = {}) {
  const query = new URLSearchParams();

  if (params.search) {
    query.set("search", params.search);
  }

  query.set("skip", String(params.skip ?? 0));
  query.set("limit", String(params.limit ?? 50));

  return query.toString();
}

export async function getOrganizations(
  token: string,
  params: OrganizationListParams = {}
): Promise<Organization[]> {
  const query = buildQuery(params);

  return apiRequest<Organization[]>(`/organizations/?${query}`, {
    method: "GET",
    token,
  });
}

export async function getOrganizationById(
  token: string,
  organizationId: number
): Promise<Organization> {
  // Получение одной организации по ID.
  return apiRequest<Organization>(`/organizations/${organizationId}`, {
    method: "GET",
    token,
  });
}

export async function createOrganization(
  token: string,
  data: CreateOrganizationPayload
): Promise<Organization> {
  return apiRequest<Organization>(`/organizations/`, {
    method: "POST",
    token,
    body: data,
  });
}

export async function updateOrganization(
  token: string,
  organizationId: number,
  data: UpdateOrganizationPayload
): Promise<Organization> {
  return apiRequest<Organization>(`/organizations/${organizationId}`, {
    method: "PATCH",
    token,
    body: data,
  });
}

// Получение service-token для Telegram-бота организации.

export type GenerateServiceTokenResponse = {
  service_token: string;
  org_id: number;
  expires_in: string;
};

export async function generateOrganizationServiceToken(
  token: string,
  organizationId: number
): Promise<GenerateServiceTokenResponse> {
  return apiRequest<GenerateServiceTokenResponse>(
    `/organizations/${organizationId}/service-token`,
    {
      method: "POST",
      token,
    }
  );
}