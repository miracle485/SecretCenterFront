import { http, HttpResponse } from "msw";
import { screen } from "@testing-library/react";
import { AppRouter } from "../../../app/router";
import { renderWithRouter } from "../../../test/utils/renderApp";
import { server } from "../../../test/server";

describe("CreateSecretSuccessPage", () => {
  it("shows expired state when the page is visited without in-memory token state", async () => {
    server.use(http.get("/actuator/health", () => HttpResponse.json({ status: "UP" })));

    renderWithRouter(<AppRouter />, ["/secrets/new/success"]);

    expect(await screen.findByText("Token 已失效且不可恢复")).toBeInTheDocument();
    expect(
      screen.getByText("当前页面没有可读取的一次性 token。请重新创建密钥，并在成功页立即完成安全保存。"),
    ).toBeInTheDocument();
  });
});
