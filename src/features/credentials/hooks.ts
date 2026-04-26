import { useMutation } from "@tanstack/react-query";
import { resolveCredentials } from "../../api/credentials";
import type { ResolveCredentialRequest } from "../../api/contracts";

export function useResolveCredentialsMutation() {
  return useMutation({
    mutationFn: (payload: ResolveCredentialRequest) => resolveCredentials(payload),
  });
}
