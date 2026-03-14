"use client";

// Hooks для загрузки и управления привязками сотрудников к точке.

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  assignWorkerToPoint,
  getPointWorkers,
  removePointWorker,
  updatePointWorker,
} from "@/lib/api/point-workers";
import { useAuth } from "@/hooks/use-auth";
import type { CreatePointWorkerPayload } from "@/types/point-worker";

export function usePointWorkers(organizationId: number, pointId: number) {
  const { accessToken, userType } = useAuth();

  return useQuery({
    queryKey: ["point-workers", organizationId, pointId],
    enabled:
      !!accessToken &&
      userType === "super_admin" &&
      Number.isFinite(organizationId) &&
      Number.isFinite(pointId),

    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getPointWorkers(accessToken, organizationId, pointId);
    },
  });
}

export function useAssignWorkerToPoint(organizationId: number, pointId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: CreatePointWorkerPayload) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return assignWorkerToPoint(accessToken, organizationId, pointId, payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["point-workers", organizationId, pointId],
      });
    },
  });
}

export function useUpdatePointWorkerPrimary(
  organizationId: number,
  pointId: number
) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: {
      pointWorkerId: number;
      isPrimary: boolean;
    }) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return updatePointWorker(
        accessToken,
        organizationId,
        pointId,
        payload.pointWorkerId,
        payload.isPrimary
      );
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["point-workers", organizationId, pointId],
      });
    },
  });
}

export function useRemovePointWorker(organizationId: number, pointId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (pointWorkerId: number) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return removePointWorker(accessToken, organizationId, pointId, pointWorkerId);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["point-workers", organizationId, pointId],
      });
    },
  });
}