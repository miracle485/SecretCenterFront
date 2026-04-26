import { http, HttpResponse } from "msw";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppRouter } from "../../../app/router";
import { renderWithRouter } from "../../../test/utils/renderApp";
import { server } from "../../../test/server";

describe("CredentialResolvePage", () => {
  it("resolves credentials and reveals values on demand", async () => {
    server.use(
      http.get("/actuator/health", () => HttpResponse.json({ status: "UP" })),
      http.post("/api/v1/credentials/resolve", async () =>
        HttpResponse.json({
          accessKey: "ACCESS_KEY_EXAMPLE",
          secretKey: "SECRET_KEY_EXAMPLE",
        }),
      ),
    );

    renderWithRouter(<AppRouter />, ["/credentials/resolve"]);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("密钥名称"), "demo-app");
    await user.type(screen.getByLabelText("Token"), "sc_test_token");
    await user.click(screen.getByRole("button", { name: "解析真实凭证" }));

    expect(await screen.findByText("凭证解析成功")).toBeInTheDocument();
    expect(screen.getAllByText("••••••••••••••••••••••••••")).toHaveLength(2);

    await user.click(screen.getAllByRole("button", { name: /显示/ })[0]);

    await waitFor(() => {
      expect(screen.getByText("ACCESS_KEY_EXAMPLE")).toBeInTheDocument();
    });
  });
});
