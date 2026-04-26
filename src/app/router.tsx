import { Navigate, Route, Routes } from "react-router-dom";
import { ConsoleShell } from "../layout/ConsoleShell";
import { SecretListPage } from "../features/secrets/pages/SecretListPage";
import { CreateSecretPage } from "../features/secrets/pages/CreateSecretPage";
import { CreateSecretSuccessPage } from "../features/secrets/pages/CreateSecretSuccessPage";
import { SecretDetailPage } from "../features/secrets/pages/SecretDetailPage";
import { CredentialResolvePage } from "../features/credentials/pages/CredentialResolvePage";
import { ApiDocsPage } from "../features/docs/pages/ApiDocsPage";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<ConsoleShell />}>
        <Route index element={<Navigate replace to="/secrets" />} />
        <Route path="/secrets" element={<SecretListPage />} />
        <Route path="/secrets/new" element={<CreateSecretPage />} />
        <Route path="/secrets/new/success" element={<CreateSecretSuccessPage />} />
        <Route path="/secrets/:name" element={<SecretDetailPage />} />
        <Route path="/credentials/resolve" element={<CredentialResolvePage />} />
        <Route path="/docs/api" element={<ApiDocsPage />} />
      </Route>
    </Routes>
  );
}
