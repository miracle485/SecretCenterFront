import type {
  CreateSecretRequest,
  CreateSecretResponse,
  SecretListPageResponse,
  SecretListResponse,
  SecretMetadataResponse,
} from "./contracts";
import { apiRequest } from "./client";

export interface ListSecretsParams {
  page: number;
  size: number;
}

export function listSecrets(params: ListSecretsParams) {
  const search = new URLSearchParams();
  search.set("page", String(params.page - 1));
  search.set("size", String(params.size));

  return apiRequest<SecretListPageResponse>(`/api/v1/secrets?${search.toString()}`).then(
    (response): SecretListResponse => ({
      items: response.items.map((item) => ({
        name: item.tokenName,
        createdAt: item.createdAt,
      })),
      page: response.page + 1,
      size: response.size,
      total: response.totalElements,
      totalPages: response.totalPages,
    }),
  );
}

export function createSecret(payload: CreateSecretRequest) {
  return apiRequest<CreateSecretResponse>("/api/v1/secrets", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getSecretMetadata(name: string) {
  return apiRequest<SecretMetadataResponse>(`/api/v1/secrets/${encodeURIComponent(name)}`);
}
