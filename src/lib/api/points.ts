// API для platform-level работы с точками организации.
// Важно:
// этот frontend ожидает, что backend даст такие endpoints:
//
// GET    /organizations/{org_id}/points
// POST   /organizations/{org_id}/points
// PATCH  /organizations/{org_id}/points/{point_id}

import { apiRequest } from "@/lib/api/client";
import type {
  Point,
  CreatePointPayload,
  UpdatePointPayload,
} from "@/types/point";

export async function getOrganizationPoints(
  token: string,
  organizationId: number
): Promise<Point[]> {
  return apiRequest<Point[]>(`/organizations/${organizationId}/points`, {
    method: "GET",
    token,
  });
}

export async function createOrganizationPoint(
  token: string,
  organizationId: number,
  data: CreatePointPayload
): Promise<Point> {
  return apiRequest<Point[]>(`/organizations/${organizationId}/points`, {
    method: "POST",
    token,
    body: data,
  }) as unknown as Promise<Point>;
}

export async function updateOrganizationPoint(
  token: string,
  organizationId: number,
  pointId: number,
  data: UpdatePointPayload
): Promise<Point> {
  return apiRequest<Point>(
    `/organizations/${organizationId}/points/${pointId}`,
    {
      method: "PATCH",
      token,
      body: data,
    }
  );
}