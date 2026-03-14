"use client";

// React Query hooks для организаций.
// Здесь есть:
// - загрузка списка
// - создание организации
// - обновление организации

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getOrganizations,
  createOrganization,
  updateOrganization,
} from "@/lib/api/organizations";
import { useAuth } from "@/hooks/use-auth";
import type {
  OrganizationListParams,
  CreateOrganizationPayload,
  UpdateOrganizationPayload,
} from "@/types/organization";

export function useOrganizations(params: OrganizationListParams = {}) {
  const { accessToken, userType } = useAuth();

  return useQuery({
    queryKey: ["organizations", params],
    enabled: !!accessToken && userType === "super_admin",
    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getOrganizations(accessToken, params);
    },
  });
}

export function useCreateOrganization() {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: CreateOrganizationPayload) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return createOrganization(accessToken, payload);
    },

    // После создания обновляем список организаций.
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organizations"],
      });
    },
  });
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: {
      organizationId: number;
      data: UpdateOrganizationPayload;
    }) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return updateOrganization(
        accessToken,
        payload.organizationId,
        payload.data
      );
    },

    // После изменения тоже обновляем список.
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organizations"],
      });
    },
  });
}