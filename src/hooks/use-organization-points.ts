"use client";

// Hooks для загрузки/создания/редактирования точек организации.

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getOrganizationPoints,
  createOrganizationPoint,
  updateOrganizationPoint,
} from "@/lib/api/points";
import { useAuth } from "@/hooks/use-auth";
import type { CreatePointPayload, UpdatePointPayload } from "@/types/point";

export function useOrganizationPoints(organizationId: number) {
  const { accessToken, userType } = useAuth();

  return useQuery({
    queryKey: ["organization-points", organizationId],
    enabled:
      !!accessToken &&
      userType === "super_admin" &&
      Number.isFinite(organizationId),

    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getOrganizationPoints(accessToken, organizationId);
    },
  });
}

export function useCreateOrganizationPoint(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: CreatePointPayload) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return createOrganizationPoint(accessToken, organizationId, payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-points", organizationId],
      });
    },
  });
}

export function useUpdateOrganizationPoint(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: {
      pointId: number;
      data: UpdatePointPayload;
    }) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return updateOrganizationPoint(
        accessToken,
        organizationId,
        payload.pointId,
        payload.data
      );
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-points", organizationId],
      });
    },
  });
}