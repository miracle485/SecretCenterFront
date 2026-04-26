import { http, HttpResponse } from "msw";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppRouter } from "../../../app/router";
import { renderWithRouter } from "../../../test/utils/renderApp";
import { server } from "../../../test/server";

describe("SecretListPage", () => {
  it("maps 1-based UI pagination to the real 0-based list API and renders real fields", async () => {
    const requests: string[] = [];

    server.use(
      http.get("/actuator/health", () => HttpResponse.json({ status: "UP" })),
      http.get("/api/v1/secrets", ({ request }) => {
        requests.push(new URL(request.url).search);

        if (requests.length === 1) {
          return HttpResponse.json({
            items: [{ tokenName: "alpha-app", createdAt: "2026-04-04T06:15:30Z" }],
            page: 0,
            size: 10,
            totalElements: 12,
            totalPages: 2,
          });
        }

        return HttpResponse.json({
          items: [{ tokenName: "beta-app", createdAt: "2026-04-04T06:16:00Z" }],
          page: 1,
          size: 10,
          totalElements: 12,
          totalPages: 2,
        });
      }),
    );

    renderWithRouter(<AppRouter />, ["/secrets"]);
    const user = userEvent.setup();

    expect(await screen.findByText("alpha-app")).toBeInTheDocument();
    const totalPagesCard = screen.getByText("总页数").closest(".ant-card");
    expect(totalPagesCard).not.toBeNull();
    expect(within(totalPagesCard!).getByText("2")).toBeInTheDocument();
    expect(requests[0]).toContain("page=0");
    expect(requests[0]).toContain("size=10");
    expect(requests[0]).not.toContain("keyword=");
    expect(requests[0]).not.toContain("enabled=");

    await user.click(screen.getByTitle("2"));

    await waitFor(() => {
      expect(screen.getByText("beta-app")).toBeInTheDocument();
    });

    expect(requests[1]).toContain("page=1");
    expect(requests[1]).toContain("size=10");
  });

  it("shows the empty state when the real list response has no items", async () => {
    server.use(
      http.get("/actuator/health", () => HttpResponse.json({ status: "UP" })),
      http.get("/api/v1/secrets", () =>
        HttpResponse.json({
          items: [],
          page: 0,
          size: 10,
          totalElements: 0,
          totalPages: 0,
        }),
      ),
    );

    renderWithRouter(<AppRouter />, ["/secrets"]);

    expect(await screen.findByText("暂无密钥数据")).toBeInTheDocument();
  });
});
