import type { ResolveCredentialRequest, ResolveCredentialResponse } from "./contracts";
import { apiRequest } from "./client";

export function resolveCredentials(payload: ResolveCredentialRequest) {
  return apiRequest<ResolveCredentialResponse>("/api/v1/credentials/resolve", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
