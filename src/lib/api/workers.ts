// API-функции для platform-level работы с ролями и сотрудниками
// в контексте конкретной организации.

import { apiRequest } from "@/lib/api/client";
import type {
  Worker,
  WorkerRole,
  CreateWorkerPayload,
  UpdateWorkerPayload,
  CreateWorkerRolePayload,
  UpdateWorkerRolePayload,
} from "@/types/worker";

export async function getOrganizationRoles(
  token: string,
  organizationId: number
): Promise<WorkerRole[]> {
  return apiRequest<WorkerRole[]>(`/organizations/${organizationId}/roles`, {
    method: "GET",
    token,
  });
}

export async function createOrganizationRole(
  token: string,
  organizationId: number,
  data: CreateWorkerRolePayload
): Promise<WorkerRole> {
  return apiRequest<WorkerRole>(`/organizations/${organizationId}/roles`, {
    method: "POST",
    token,
    body: data,
  });
}

export async function updateOrganizationRole(
  token: string,
  organizationId: number,
  roleId: number,
  data: UpdateWorkerRolePayload
): Promise<WorkerRole> {
  return apiRequest<WorkerRole>(
    `/organizations/${organizationId}/roles/${roleId}`,
    {
      method: "PATCH",
      token,
      body: data,
    }
  );
}

export async function getOrganizationWorkers(
  token: string,
  organizationId: number
): Promise<Worker[]> {
  return apiRequest<Worker[]>(`/organizations/${organizationId}/workers`, {
    method: "GET",
    token,
  });
}

export async function createOrganizationWorker(
  token: string,
  organizationId: number,
  data: CreateWorkerPayload
): Promise<Worker> {
  return apiRequest<Worker>(`/organizations/${organizationId}/workers`, {
    method: "POST",
    token,
    body: data,
  });
}

export async function updateOrganizationWorker(
  token: string,
  organizationId: number,
  workerId: number,
  data: UpdateWorkerPayload
): Promise<Worker> {
  return apiRequest<Worker>(
    `/organizations/${organizationId}/workers/${workerId}`,
    {
      method: "PATCH",
      token,
      body: data,
    }
  );
}