import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { apiClient } from "../../../services/api";
import { TodayPage } from "../TodayPage";

vi.mock("../../../services/api", () => ({
  apiClient: {
    getMerchantProfile: vi.fn()
  }
}));

const getMerchantProfileMock = vi.mocked(apiClient.getMerchantProfile);

describe("TodayPage", () => {
  beforeEach(() => {
    getMerchantProfileMock.mockReset();
  });

  it("uses the remembered industry for today's recommendation", async () => {
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城女装",
      industryId: "women-clothing"
    });

    render(
      <MemoryRouter>
        <TodayPage />
      </MemoryRouter>
    );

    expect(await screen.findByText("今日上新：先发朋友圈让熟客看到新款")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /一键生成/ })).toHaveAttribute(
      "href",
      "/content?industry=women-clothing&channel=moments&contentType=new-arrival&source=today"
    );
  });
});
