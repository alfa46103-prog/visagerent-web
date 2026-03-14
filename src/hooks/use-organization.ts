"use client";

// Hook для загрузки одной организации по ID
// и для её обновления.

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getOrganizationById,
  updateOrganization,
} from "@/lib/api/organizations";
import { useAuth } from "@/hooks/use-auth";
import type { UpdateOrganizationPayload } from "@/types/organization";

export function useOrganization(organizationId: number) {
  const { accessToken, userType } = useAuth();

  return useQuery({
    queryKey: ["organization", organizationId],
    enabled:
      !!accessToken &&
      userType === "super_admin" &&
      Number.isFinite(organizationId),

    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getOrganizationById(accessToken, organizationId);
    },
  });
}

export function useUpdateSingleOrganization(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (data: UpdateOrganizationPayload) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return updateOrganization(accessToken, organizationId, data);
    },

    onSuccess: async () => {
      // Обновляем и конкретную организацию, и список организаций.
      await queryClient.invalidateQueries({
        queryKey: ["organization", organizationId],
      });

      await queryClient.invalidateQueries({
        queryKey: ["organizations"],
      });
    },
  });
}