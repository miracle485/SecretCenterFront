import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { createSecret, getSecretMetadata, listSecrets } from "../../api/secrets";
import type { CreateSecretRequest } from "../../api/contracts";

export interface SecretListQueryState {
  page: number;
  size: number;
}

export function useSecretListQuery(filters: SecretListQueryState) {
  return useQuery({
    queryKey: ["secret-list", filters],
    queryFn: () => listSecrets(filters),
    placeholderData: keepPreviousData,
  });
}

export function useCreateSecretMutation() {
  return useMutation({
    mutationFn: (payload: CreateSecretRequest) => createSecret(payload),
  });
}

export function useSecretMetadataQuery(name: string) {
  return useQuery({
    queryKey: ["secret-detail", name],
    queryFn: () => getSecretMetadata(name),
    enabled: Boolean(name),
  });
}
