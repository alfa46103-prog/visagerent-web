// API-функции, связанные с авторизацией.

import { apiRequest } from "@/lib/api/client";
import type { VerifyAuthResponse } from "@/types/auth";

export async function verifyMagicLinkToken(
  token: string
): Promise<VerifyAuthResponse> {
  // Сейчас твой backend использует GET /auth/verify?token=...
  // Поэтому frontend повторяет этот контракт.
  return apiRequest<VerifyAuthResponse>(
    `/auth/verify?token=${encodeURIComponent(token)}`,
    {
      method: "GET",
    }
  );
}