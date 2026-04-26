import type { PropsWithChildren } from "react";
import { App as AntdApp, ConfigProvider } from "antd";
import zhCN from "antd/locale/zh_CN";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./queryClient";
import { appTheme } from "../styles/theme";
import { CreateSecretSuccessProvider } from "../features/secrets/create-secret-success-context";
import { LeaveGuardProvider } from "./leave-guard";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider locale={zhCN} theme={appTheme}>
        <AntdApp>
          <LeaveGuardProvider>
            <CreateSecretSuccessProvider>{children}</CreateSecretSuccessProvider>
          </LeaveGuardProvider>
        </AntdApp>
      </ConfigProvider>
    </QueryClientProvider>
  );
}
