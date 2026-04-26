import { createContext, useContext } from "react";
import type { CreateSecretResponse } from "../../api/contracts";

export type CreateSecretSuccessState = CreateSecretResponse;

export interface CreateSecretSuccessContextValue {
  data: CreateSecretSuccessState | null;
  setData: (value: CreateSecretSuccessState) => void;
  clearData: () => void;
}

export const CreateSecretSuccessContext =
  createContext<CreateSecretSuccessContextValue | null>(null);

export function useCreateSecretSuccess() {
  const context = useContext(CreateSecretSuccessContext);

  if (!context) {
    throw new Error("useCreateSecretSuccess must be used within CreateSecretSuccessProvider");
  }

  return context;
}
