import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppProviders } from "../../app/providers";

export function renderWithRouter(ui: ReactElement, initialEntries: string[] = ["/"]) {
  return render(
    <AppProviders>
      <MemoryRouter initialEntries={initialEntries}>{ui}</MemoryRouter>
    </AppProviders>,
  );
}
