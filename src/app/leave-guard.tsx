import type { PropsWithChildren } from "react";
import { createContext, useContext, useState } from "react";
import { Modal } from "antd";

export interface LeaveGuardState {
  title: string;
  description: string;
}

interface LeaveGuardContextValue {
  guard: LeaveGuardState | null;
  setGuard: (guard: LeaveGuardState | null) => void;
}

const LeaveGuardContext = createContext<LeaveGuardContextValue | null>(null);

export function LeaveGuardProvider({ children }: PropsWithChildren) {
  const [guard, setGuard] = useState<LeaveGuardState | null>(null);

  return (
    <LeaveGuardContext.Provider value={{ guard, setGuard }}>
      {children}
    </LeaveGuardContext.Provider>
  );
}

export function useLeaveGuard() {
  const context = useContext(LeaveGuardContext);

  if (!context) {
    throw new Error("useLeaveGuard must be used within LeaveGuardProvider");
  }

  return context;
}

export function confirmGuardedNavigation(
  guard: LeaveGuardState,
  onConfirm: () => void,
) {
  void Modal.confirm({
    title: guard.title,
    content: guard.description,
    okText: "继续离开",
    cancelText: "继续保留",
    onOk: async () => {
      onConfirm();
    },
  });
}
