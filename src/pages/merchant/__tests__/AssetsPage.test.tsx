import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  buildImageStudioPosterPath,
  createPosterImageTaskFromTextGeneration,
  createPosterWorkHistoryItem,
  parsePosterDraftFromSearchParams,
  parsePosterTaskFromSearchParams
} from "../../../features/poster/posterTask";
import { apiClient } from "../../../services/api";
import { AssetsPage } from "../AssetsPage";

vi.mock("../../../services/api", () => ({
  apiClient: {
    listHistoryItems: vi.fn()
  }
}));

const listHistoryItemsMock = vi.mocked(apiClient.listHistoryItems);

function renderAssetsPage() {
  return render(
    <MemoryRouter>
      <AssetsPage />
    </MemoryRouter>
  );
}

describe("AssetsPage", () => {
  beforeEach(() => {
    listHistoryItemsMock.mockReset();
  });

  it("renders saved generated text history with reuse actions", async () => {
    listHistoryItemsMock.mockResolvedValueOnce([
      {
        id: "text_gen_1",
        type: "text",
        title: "小红书图文：冰拿铁今日上新",
        createdAt: "2026-06-16T08:00:00.000Z",
        source: "today",
        generationId: "gen_1",
        industryId: "coffee",
        channelId: "rednote",
        contentTypeId: "new-arrival",
        status: "succeeded",
        errorMessage: null,
        input_json: {
          industryId: "coffee",
          channelId: "rednote",
          contentTypeId: "new-arrival",
          quickInput: "今天上新冰拿铁",
          supplements: {
            productName: "冰拿铁",
            price: "18元",
            sellingPoints: "清爽、现磨、不甜腻",
            campaign: "",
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
        },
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
      }
    ]);

    renderAssetsPage();

    expect(await screen.findByText("小红书图文：冰拿铁今日上新")).toBeInTheDocument();
    expect(screen.getByText("今天上新冰拿铁，清爽、现磨、不甜腻。")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "再次生成" })).toHaveAttribute(
      "href",
      "/content?industry=coffee&channel=rednote&contentType=new-arrival&source=content-generator"
    );
    expect(screen.getByRole("link", { name: "换成朋友圈" })).toHaveAttribute(
      "href",
      "/content?industry=coffee&channel=moments&contentType=new-arrival&source=content-generator"
    );
    const posterHref = screen.getByRole("link", { name: "做成宣传图" }).getAttribute("href");
    expect(posterHref).toMatch(/^\/images\?posterTask=/);
    expect(
      parsePosterTaskFromSearchParams(new URLSearchParams(posterHref?.split("?")[1]))
    ).toMatchObject({
      industryId: "coffee",
      channelId: "rednote",
      contentTypeId: "new-arrival",
      text: {
        title: "冰拿铁今日上新",
        coverText: "今日上新"
      },
      commerce: {
        productName: "冰拿铁",
        price: "18元"
      }
    });
    expect(screen.getByRole("button", { name: "复制文案" })).toBeInTheDocument();
  });

  it("renders saved poster drafts with a reuse action", async () => {
    const task = createPosterImageTaskFromTextGeneration({
      inputJson: {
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
      },
      result: {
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
      }
    });
    const posterItem = createPosterWorkHistoryItem({
      task,
      profile: {
        storeName: "榕城拿铁",
        industryId: "coffee",
        address: "榕城区临江路 12 号"
      },
      templateId: "menu-package-v1",
      fieldVisibility: {
        storeName: true,
        address: true,
        phone: false,
        wechatQr: false,
        productName: true,
        price: true,
        campaign: true
      },
      createdAt: "2026-06-16T08:00:00.000Z"
    });
    listHistoryItemsMock.mockResolvedValueOnce([posterItem]);

    renderAssetsPage();

    expect(await screen.findByText("宣传图草稿：今日上新")).toBeInTheDocument();
    expect(screen.getByText("榕城拿铁 · 冰拿铁 · 18元")).toBeInTheDocument();
    const continueHref = screen.getByRole("link", { name: "继续做图" }).getAttribute("href");
    expect(continueHref).toBe(buildImageStudioPosterPath(task, posterItem.poster_draft));
    expect(
      parsePosterDraftFromSearchParams(new URLSearchParams(continueHref?.split("?")[1]))
    ).toMatchObject({
      templateId: "menu-package-v1",
      fieldVisibility: {
        productName: true,
        price: true
      }
    });
  });
});
