"use client";

// Hooks для ролей и сотрудников организации.

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getOrganizationRoles,
  createOrganizationRole,
  updateOrganizationRole,
  getOrganizationWorkers,
  createOrganizationWorker,
  updateOrganizationWorker,
} from "@/lib/api/workers";
import { useAuth } from "@/hooks/use-auth";
import type {
  CreateWorkerPayload,
  CreateWorkerRolePayload,
  UpdateWorkerPayload,
  UpdateWorkerRolePayload,
} from "@/types/worker";

export function useOrganizationRoles(organizationId: number) {
  const { accessToken, userType } = useAuth();

  return useQuery({
    queryKey: ["organization-roles", organizationId],
    enabled:
      !!accessToken &&
      userType === "super_admin" &&
      Number.isFinite(organizationId),

    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getOrganizationRoles(accessToken, organizationId);
    },
  });
}

export function useCreateOrganizationRole(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: CreateWorkerRolePayload) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return createOrganizationRole(accessToken, organizationId, payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-roles", organizationId],
      });
    },
  });
}

export function useUpdateOrganizationRole(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: {
      roleId: number;
      data: UpdateWorkerRolePayload;
    }) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return updateOrganizationRole(
        accessToken,
        organizationId,
        payload.roleId,
        payload.data
      );
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-roles", organizationId],
      });

      await queryClient.invalidateQueries({
        queryKey: ["organization-workers", organizationId],
      });
    },
  });
}

export function useOrganizationWorkers(organizationId: number) {
  const { accessToken, userType } = useAuth();

  return useQuery({
    queryKey: ["organization-workers", organizationId],
    enabled:
      !!accessToken &&
      userType === "super_admin" &&
      Number.isFinite(organizationId),

    queryFn: async () => {
      if (!accessToken) {
        throw new Error("No access token");
      }

      return getOrganizationWorkers(accessToken, organizationId);
    },
  });
}

export function useCreateOrganizationWorker(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: CreateWorkerPayload) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return createOrganizationWorker(accessToken, organizationId, payload);
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-workers", organizationId],
      });
    },
  });
}

export function useUpdateOrganizationWorker(organizationId: number) {
  const queryClient = useQueryClient();
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async (payload: {
      workerId: number;
      data: UpdateWorkerPayload;
    }) => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return updateOrganizationWorker(
        accessToken,
        organizationId,
        payload.workerId,
        payload.data
      );
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["organization-workers", organizationId],
      });
    },
  });
}