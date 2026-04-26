import type { PropsWithChildren } from "react";
import { useState } from "react";
import {
  CreateSecretSuccessContext,
  type CreateSecretSuccessContextValue,
  type CreateSecretSuccessState,
} from "./create-secret-success-store";

export function CreateSecretSuccessProvider({ children }: PropsWithChildren) {
  const [data, setDataState] = useState<CreateSecretSuccessState | null>(null);
  const value: CreateSecretSuccessContextValue = {
    data,
    setData: setDataState,
    clearData: () => setDataState(null),
  };

  return (
    <CreateSecretSuccessContext.Provider value={value}>
      {children}
    </CreateSecretSuccessContext.Provider>
  );
}
