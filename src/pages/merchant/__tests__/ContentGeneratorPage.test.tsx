import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { parsePosterTaskFromSearchParams } from "../../../features/poster/posterTask";
import { apiClient } from "../../../services/api";
import { ContentGeneratorPage } from "../ContentGeneratorPage";

vi.mock("../../../services/api", () => ({
  apiClient: {
    getMerchantProfile: vi.fn(),
    generateTextContent: vi.fn(),
    saveHistoryItem: vi.fn()
  }
}));

const getMerchantProfileMock = vi.mocked(apiClient.getMerchantProfile);
const generateTextContentMock = vi.mocked(apiClient.generateTextContent);
const saveHistoryItemMock = vi.mocked(apiClient.saveHistoryItem);

function renderContentGenerator(initialEntry = "/content") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <ContentGeneratorPage />
    </MemoryRouter>
  );
}

describe("ContentGeneratorPage", () => {
  beforeEach(() => {
    getMerchantProfileMock.mockReset();
    getMerchantProfileMock.mockResolvedValue(null);
    generateTextContentMock.mockReset();
    saveHistoryItemMock.mockReset();
  });

  it("uses the remembered store industry when opened without content parameters", async () => {
    const user = userEvent.setup();
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城童装",
      industryId: "kids-clothing"
    });
    generateTextContentMock.mockResolvedValueOnce({
      generationId: "gen_kids",
      status: "succeeded",
      output_json: {
        schemaVersion: "text_generation_output.v1",
        channelId: "moments",
        industryId: "kids-clothing",
        contentTypeId: "new-arrival",
        content: {
          copy: "今天童装新款到店，舒服耐洗，孩子穿着也精神。",
          openingOptions: ["今天推荐童装新款", "给孩子选一套舒服的", "新款到店了"],
          imageSuggestions: ["首图用孩子上身效果，第二张放面料细节。"]
        }
      }
    });

    renderContentGenerator("/content");

    expect(await screen.findByLabelText("行业")).toHaveValue("kids-clothing");
    expect(screen.getByLabelText(/一句话描述/)).toHaveValue(
      "今天童装店有新款到店，想突出舒服耐洗和孩子穿着好看"
    );

    await user.click(screen.getByRole("button", { name: "生成图文" }));

    expect(generateTextContentMock).toHaveBeenCalledWith(
      expect.objectContaining({
        industryId: "kids-clothing",
        contentTypeId: "new-arrival",
        quickInput: "今天童装店有新款到店，想突出舒服耐洗和孩子穿着好看"
      })
    );
    expect(await screen.findByText("今天童装新款到店，舒服耐洗，孩子穿着也精神。")).toBeInTheDocument();
  });

  it("submits input_json and renders structured social output", async () => {
    const user = userEvent.setup();
    generateTextContentMock.mockResolvedValueOnce({
      generationId: "gen_1",
      status: "succeeded",
      output_json: {
        schemaVersion: "text_generation_output.v1",
        channelId: "rednote",
        industryId: "coffee",
        contentTypeId: "new-arrival",
        content: {
          titles: ["冰拿铁今日上新", "附近下午茶新选择", "这杯适合今天"],
          body: "今天上新冰拿铁，清爽、现磨、不甜腻。",
          coverTexts: ["今日上新", "18元冰拿铁", "下午茶推荐"],
          hashtags: [
            "本地生活",
            "揭阳咖啡",
            "下午茶",
            "冰拿铁",
            "新品上新",
            "附近小店",
            "咖啡店日常",
            "今日推荐"
          ],
          imageSuggestions: ["首图用产品近景，第二张放店内环境。"]
        }
      }
    });

    renderContentGenerator("/content?industry=coffee&channel=rednote&contentType=new-arrival&source=today");

    await user.click(screen.getByRole("button", { name: "补充更多信息" }));
    await user.clear(screen.getByLabelText(/一句话描述/));
    await user.type(screen.getByLabelText(/一句话描述/), "今天上新冰拿铁");
    await user.type(screen.getByLabelText("产品/服务名称"), "冰拿铁");
    await user.type(screen.getByLabelText("价格"), "18元");
    await user.type(screen.getByLabelText("主要卖点"), "清爽、现磨、不甜腻");
    await user.type(screen.getByLabelText("活动信息"), "第二杯半价");
    await user.type(screen.getByLabelText("适合人群"), "下午茶、上班族");
    await user.type(screen.getByLabelText("老板想强调的话"), "想突出今天现磨");
    await user.click(screen.getByRole("button", { name: "生成图文" }));

    expect(generateTextContentMock).toHaveBeenCalledWith({
      industryId: "coffee",
      channelId: "rednote",
      contentTypeId: "new-arrival",
      quickInput: "今天上新冰拿铁",
      supplements: {
        productName: "冰拿铁",
        price: "18元",
        sellingPoints: "清爽、现磨、不甜腻",
        campaign: "第二杯半价",
        targetCustomer: "下午茶、上班族",
        ownerNote: "想突出今天现磨"
      },
      imageAssetIds: ["uploaded-placeholder"],
      source: {
        type: "today"
      },
      language: "zh-CN",
      outputFormat: "structured_json_v1",
      imageRecognitionEnabled: false
    });
    expect(await screen.findByText("冰拿铁今日上新")).toBeInTheDocument();
    expect(screen.getByText("今天上新冰拿铁，清爽、现磨、不甜腻。")).toBeInTheDocument();
    expect(screen.getByText("#本地生活")).toBeInTheDocument();
    expect(screen.getByText("可做成海报的信息")).toBeInTheDocument();

    const posterHref = screen.getByRole("link", { name: "做成宣传图" }).getAttribute("href");
    expect(posterHref).toMatch(/^\/images\?posterTask=/);
    const posterTask = parsePosterTaskFromSearchParams(
      new URLSearchParams(posterHref?.split("?")[1])
    );
    expect(posterTask).toMatchObject({
      industryId: "coffee",
      channelId: "rednote",
      contentTypeId: "new-arrival",
      text: {
        title: "冰拿铁今日上新",
        body: "今天上新冰拿铁，清爽、现磨、不甜腻。",
        coverText: "今日上新"
      },
      commerce: {
        productName: "冰拿铁",
        price: "18元",
        campaign: "第二杯半价"
      },
      imageRecognitionEnabled: false
    });
  });

  it("saves the generated text result with traceable input and output", async () => {
    const user = userEvent.setup();
    generateTextContentMock.mockResolvedValueOnce({
      generationId: "gen_1",
      status: "succeeded",
      output_json: {
        schemaVersion: "text_generation_output.v1",
        channelId: "moments",
        industryId: "coffee",
        contentTypeId: "daily-pick",
        content: {
          copy: "今天这杯拿铁适合下午茶。",
          openingOptions: ["今天推荐一下", "下午茶到了", "路过可以来一杯"],
          imageSuggestions: ["首图用产品近景。"]
        }
      }
    });
    saveHistoryItemMock.mockImplementation(async (item) => item);

    renderContentGenerator("/content?industry=coffee&channel=moments&contentType=daily-pick&source=today");

    await user.clear(screen.getByLabelText(/一句话描述/));
    await user.type(screen.getByLabelText(/一句话描述/), "今天推拿铁");
    await user.click(screen.getByRole("button", { name: "生成图文" }));
    await screen.findByText("今天这杯拿铁适合下午茶。");

    await user.click(screen.getByRole("button", { name: "保存到素材" }));

    expect(saveHistoryItemMock).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "text_gen_1",
        type: "text",
        title: "朋友圈图文：今天这杯拿铁适合下午茶。",
        source: "today",
        generationId: "gen_1",
        industryId: "coffee",
        channelId: "moments",
        contentTypeId: "daily-pick",
        status: "succeeded",
        errorMessage: null,
        input_json: expect.objectContaining({
          industryId: "coffee",
          channelId: "moments",
          contentTypeId: "daily-pick",
          quickInput: "今天推拿铁",
          source: {
            type: "today"
          }
        }),
        output_json: expect.objectContaining({
          channelId: "moments",
          content: expect.objectContaining({
            copy: "今天这杯拿铁适合下午茶。"
          })
        })
      })
    );
    expect(await screen.findByText("已保存到素材库")).toBeInTheDocument();
  });

  it("shows a retry action when generation fails", async () => {
    const user = userEvent.setup();
    generateTextContentMock
      .mockRejectedValueOnce(new Error("无法连接本地服务，请确认后端已启动。"))
      .mockResolvedValueOnce({
        generationId: "gen_2",
        status: "succeeded",
        output_json: {
          schemaVersion: "text_generation_output.v1",
          channelId: "moments",
          industryId: "coffee",
          contentTypeId: "daily-pick",
          content: {
            copy: "今天这杯拿铁适合下午茶。",
            openingOptions: ["今天推荐一下", "下午茶到了", "路过可以来一杯"],
            imageSuggestions: ["首图用产品近景。"]
          }
        }
      });

    renderContentGenerator();
    await user.click(screen.getByRole("button", { name: "生成图文" }));

    expect(await screen.findByText("无法连接本地服务，请确认后端已启动。")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "重试生成" }));

    expect(generateTextContentMock).toHaveBeenCalledTimes(2);
    expect(await screen.findByText("今天这杯拿铁适合下午茶。")).toBeInTheDocument();
  });
});
