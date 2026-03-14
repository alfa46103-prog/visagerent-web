// API для привязки сотрудников к точкам в контексте организации.

import { apiRequest } from "@/lib/api/client";
import type { PointWorker, CreatePointWorkerPayload } from "@/types/point-worker";

export async function getPointWorkers(
  token: string,
  organizationId: number,
  pointId: number
): Promise<PointWorker[]> {
  return apiRequest<PointWorker[]>(
    `/organizations/${organizationId}/points/${pointId}/workers`,
    {
      method: "GET",
      token,
    }
  );
}

export async function assignWorkerToPoint(
  token: string,
  organizationId: number,
  pointId: number,
  data: CreatePointWorkerPayload
): Promise<PointWorker> {
  return apiRequest<PointWorker>(
    `/organizations/${organizationId}/points/${pointId}/workers`,
    {
      method: "POST",
      token,
      body: data,
    }
  );
}

export async function updatePointWorker(
  token: string,
  organizationId: number,
  pointId: number,
  pointWorkerId: number,
  isPrimary: boolean
): Promise<PointWorker> {
  return apiRequest<PointWorker>(
    `/organizations/${organizationId}/points/${pointId}/workers/${pointWorkerId}?is_primary=${String(
      isPrimary
    )}`,
    {
      method: "PATCH",
      token,
    }
  );
}

export async function removePointWorker(
  token: string,
  organizationId: number,
  pointId: number,
  pointWorkerId: number
): Promise<void> {
  await apiRequest<void>(
    `/organizations/${organizationId}/points/${pointId}/workers/${pointWorkerId}`,
    {
      method: "DELETE",
      token,
    }
  );
}