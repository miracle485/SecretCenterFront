import type { components, operations } from "./generated";

export type ErrorResponse = components["schemas"]["ErrorResponse"];
export type HealthResponse = components["schemas"]["HealthResponse"];
export type CreateSecretRequest = components["schemas"]["CreateSecretRequest"];
export type CreateSecretResponse = components["schemas"]["CreateSecretResponse"];
export type SecretListItemResponse = components["schemas"]["SecretListItemResponse"];
export type SecretListPageResponse = components["schemas"]["SecretListPageResponse"];
export type SecretMetadataResponse = components["schemas"]["SecretMetadataResponse"];
export type ResolveCredentialRequest = components["schemas"]["ResolveCredentialRequest"];
export type ResolveCredentialResponse = components["schemas"]["ResolveCredentialResponse"];

export type ListSecretsQuery =
  NonNullable<operations["listSecrets"]["parameters"]["query"]>;

export interface SecretListItem {
  name: string;
  createdAt: string;
}

export interface SecretListResponse {
  items: SecretListItem[];
  page: number;
  size: number;
  total: number;
  totalPages: number;
}
