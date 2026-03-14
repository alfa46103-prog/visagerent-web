"use client";

// Hook для генерации service-token организации.
// Используется супер-админом в карточке магазина.

import { useMutation } from "@tanstack/react-query";
import { generateOrganizationServiceToken } from "@/lib/api/organizations";
import { useAuth } from "@/hooks/use-auth";

export function useGenerateOrganizationServiceToken(organizationId: number) {
  const { accessToken, userType } = useAuth();

  return useMutation({
    mutationFn: async () => {
      if (!accessToken || userType !== "super_admin") {
        throw new Error("Unauthorized");
      }

      return generateOrganizationServiceToken(accessToken, organizationId);
    },
  });
}