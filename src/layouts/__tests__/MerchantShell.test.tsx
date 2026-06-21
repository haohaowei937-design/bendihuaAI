import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { apiClient } from "../../services/api";
import { MerchantShell } from "../MerchantShell";
import { ProfilePage } from "../../pages/merchant/ProfilePage";

vi.mock("../../services/api", () => ({
  apiClient: {
    getMerchantProfile: vi.fn(),
    saveMerchantProfile: vi.fn()
  }
}));

const getMerchantProfileMock = vi.mocked(apiClient.getMerchantProfile);
const saveMerchantProfileMock = vi.mocked(apiClient.saveMerchantProfile);

function renderMerchantShell(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route element={<MerchantShell />}>
          <Route index element={<div>首页内容</div>} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe("MerchantShell", () => {
  beforeEach(() => {
    getMerchantProfileMock.mockReset();
    saveMerchantProfileMock.mockReset();
  });

  it("shows the remembered store in the top bar", async () => {
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城童装",
      industryId: "kids-clothing"
    });

    renderMerchantShell();

    expect(await screen.findByText("童装店 · 榕城童装")).toBeInTheDocument();
  });

  it("refreshes the top bar after saving profile changes", async () => {
    const user = userEvent.setup();
    getMerchantProfileMock.mockResolvedValue({
      storeName: "榕城拿铁",
      industryId: "coffee"
    });
    saveMerchantProfileMock.mockImplementation(async (profile) => profile);

    renderMerchantShell("/profile");

    await user.clear(await screen.findByLabelText("店名"));
    await user.type(screen.getByLabelText("店名"), "榕城童装");
    await user.selectOptions(screen.getByLabelText("行业"), "kids-clothing");
    await user.click(screen.getByRole("button", { name: "保存店铺资料" }));

    expect(await screen.findByText("童装店 · 榕城童装")).toBeInTheDocument();
  });

  it("opens store actions from the current store button", async () => {
    const user = userEvent.setup();
    getMerchantProfileMock.mockResolvedValue({
      storeName: "榕城拿铁",
      industryId: "coffee"
    });

    renderMerchantShell();

    await user.click(await screen.findByRole("button", { name: /咖啡店 · 榕城拿铁/ }));

    expect(screen.getByRole("menuitem", { name: "设置" })).toHaveAttribute("href", "/profile");
    expect(screen.getByRole("menuitem", { name: "切换店铺" })).toHaveAttribute("href", "/profile");
  });
});
