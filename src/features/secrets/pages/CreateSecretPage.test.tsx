import { http, HttpResponse } from "msw";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppRouter } from "../../../app/router";
import { renderWithRouter } from "../../../test/utils/renderApp";
import { server } from "../../../test/server";

describe("CreateSecretPage", () => {
  it("submits the form and shows the one-time token screen", async () => {
    server.use(
      http.get("/actuator/health", () => HttpResponse.json({ status: "UP" })),
      http.post("/api/v1/secrets", async () =>
        HttpResponse.json(
          {
            name: "billing.prod",
            token: "sc_once_only_token",
            enabled: true,
            createdAt: "2026-04-04T06:15:30Z",
          },
          { status: 201 },
        ),
      ),
    );

    renderWithRouter(<AppRouter />, ["/secrets/new"]);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("密钥名称"), "billing.prod");
    await user.type(screen.getByPlaceholderText("描述该密钥的用途和归属"), "支付生产环境");
    await user.type(screen.getByLabelText("Access Key"), "ak-live");
    await user.type(screen.getByLabelText("Secret Key"), "sk-live");
    await user.click(screen.getByRole("button", { name: "创建并签发 token" }));

    await waitFor(() => {
      expect(screen.getByText("创建成功")).toBeInTheDocument();
      expect(screen.getByText("sc_once_only_token")).toBeInTheDocument();
    });
  });

  it("does not render sensitive request values from backend error messages", async () => {
    server.use(
      http.get("/actuator/health", () => HttpResponse.json({ status: "UP" })),
      http.post("/api/v1/secrets", async () =>
        HttpResponse.json(
          {
            code: "VALIDATION_ERROR",
            message: "invalid accessKey ak-live and secretKey sk-live",
            timestamp: "2026-04-04T06:15:30Z",
            traceId: "trace-id",
          },
          { status: 400 },
        ),
      ),
    );

    renderWithRouter(<AppRouter />, ["/secrets/new"]);
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("密钥名称"), "billing.prod");
    await user.type(screen.getByLabelText("Access Key"), "ak-live");
    await user.type(screen.getByLabelText("Secret Key"), "sk-live");
    await user.click(screen.getByRole("button", { name: "创建并签发 token" }));

    expect(await screen.findByText("创建密钥失败")).toBeInTheDocument();
    expect(screen.getByText("Request failed with status 400")).toBeInTheDocument();
    expect(screen.queryByText(/ak-live|sk-live/)).not.toBeInTheDocument();
  });
});
