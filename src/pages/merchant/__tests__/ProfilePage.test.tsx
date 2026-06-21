import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { apiClient } from "../../../services/api";
import { ProfilePage } from "../ProfilePage";

vi.mock("../../../services/api", () => ({
  apiClient: {
    getMerchantProfile: vi.fn(),
    saveMerchantProfile: vi.fn()
  }
}));

const getMerchantProfileMock = vi.mocked(apiClient.getMerchantProfile);
const saveMerchantProfileMock = vi.mocked(apiClient.saveMerchantProfile);

describe("ProfilePage", () => {
  beforeEach(() => {
    getMerchantProfileMock.mockReset();
    saveMerchantProfileMock.mockReset();
  });

  it("loads and saves the remembered store name and industry", async () => {
    const user = userEvent.setup();
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城拿铁",
      industryId: "coffee"
    });
    saveMerchantProfileMock.mockImplementation(async (profile) => profile);

    render(<ProfilePage />);

    expect(await screen.findByDisplayValue("榕城拿铁")).toBeInTheDocument();

    await user.clear(screen.getByLabelText("店名"));
    await user.type(screen.getByLabelText("店名"), "榕城女装");
    await user.selectOptions(screen.getByLabelText("行业"), "women-clothing");
    await user.click(screen.getByRole("button", { name: "保存店铺资料" }));

    expect(saveMerchantProfileMock).toHaveBeenCalledWith({
      storeName: "榕城女装",
      industryId: "women-clothing"
    });
    expect(await screen.findByText("已保存，后面会按这个行业推荐内容。")).toBeInTheDocument();
  });
});
