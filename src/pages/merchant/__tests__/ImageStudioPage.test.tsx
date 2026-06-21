import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import {
  createPosterImageTaskFromTextGeneration,
  buildImageStudioPosterPath,
  createPosterWorkHistoryItem
} from "../../../features/poster/posterTask";
import { apiClient } from "../../../services/api";
import type { TextGenerationInputJson, TextGenerationResult } from "../../../services/api/types";
import { ImageStudioPage } from "../ImageStudioPage";

vi.mock("../../../services/api", () => ({
  apiClient: {
    getMerchantProfile: vi.fn(),
    saveHistoryItem: vi.fn()
  }
}));

const getMerchantProfileMock = vi.mocked(apiClient.getMerchantProfile);
const saveHistoryItemMock = vi.mocked(apiClient.saveHistoryItem);

const inputJson: TextGenerationInputJson = {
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
};

const result: TextGenerationResult = {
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
};

function renderImageStudio(path = "/images") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ImageStudioPage />
    </MemoryRouter>
  );
}

describe("ImageStudioPage", () => {
  beforeEach(() => {
    getMerchantProfileMock.mockReset();
    saveHistoryItemMock.mockReset();
  });

  it("previews a poster draft from generated text and saves it as reusable work", async () => {
    const user = userEvent.setup();
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城拿铁",
      industryId: "coffee",
      address: "榕城区临江路 12 号",
      phone: "0663-1234567",
      wechatId: "latte0663"
    });
    saveHistoryItemMock.mockImplementation(async (item) => item);
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });

    renderImageStudio(buildImageStudioPosterPath(task));

    expect(await screen.findByText("宣传图草稿")).toBeInTheDocument();
    expect(screen.getByText("今日上新")).toBeInTheDocument();
    expect(screen.getByText("冰拿铁今日上新")).toBeInTheDocument();
    expect(screen.getAllByText("今天上新冰拿铁，清爽、现磨、不甜腻。").length).toBeGreaterThan(0);
    expect(screen.getAllByText("冰拿铁").length).toBeGreaterThan(0);
    expect(screen.getAllByText("18元").length).toBeGreaterThan(0);
    expect(screen.getByText("选择模板")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /活动海报/ })).toBeChecked();
    expect(screen.getByRole("radio", { name: /产品宣传图/ })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /菜单\/套餐图/ })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /暖色门店背景/ })).toBeChecked();
    expect(screen.getByRole("radio", { name: /童装活力背景/ })).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: /菜单\/套餐图/ }));
    await user.click(screen.getByRole("radio", { name: /童装活力背景/ }));
    await user.click(screen.getByLabelText("微信/二维码占位"));
    await user.click(screen.getByRole("button", { name: "保存草稿到素材库" }));

    expect(saveHistoryItemMock).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "poster_gen_1",
        type: "work",
        title: "宣传图草稿：今日上新",
        source: "image-studio",
        poster_task: expect.objectContaining({
          schemaVersion: "poster_image_task.v1",
          imageRecognitionEnabled: false,
          imageModel: expect.objectContaining({
            enabled: false
          })
        }),
        poster_draft: expect.objectContaining({
          templateId: "menu-package-v1",
          backgroundId: "kids-play-v1",
          fieldVisibility: expect.objectContaining({
            storeName: true,
            productName: true,
            price: true,
            campaign: true,
            wechatQr: true
          }),
          store: expect.objectContaining({
            storeName: "榕城拿铁",
            address: "榕城区临江路 12 号"
          })
        }),
        status: "succeeded",
        errorMessage: null
      })
    );
    expect(await screen.findByText("已保存到素材库，之后可以回来继续复用。")).toBeInTheDocument();
  });

  it("lets owners edit poster text and keeps edited price and campaign after saving", async () => {
    const user = userEvent.setup();
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城拿铁",
      industryId: "coffee"
    });
    saveHistoryItemMock.mockImplementation(async (item) => item);
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });

    renderImageStudio(buildImageStudioPosterPath(task));

    await screen.findByText("今日上新");
    await user.dblClick(screen.getByText("今日上新"));
    expect(screen.getByLabelText("海报标题")).toHaveFocus();

    await user.clear(screen.getByLabelText("海报标题"));
    await user.type(screen.getByLabelText("海报标题"), "今晚第二杯半价");
    await user.clear(screen.getByLabelText("图上价格"));
    await user.type(screen.getByLabelText("图上价格"), "16元起");
    await user.clear(screen.getByLabelText("图上活动信息"));
    await user.type(screen.getByLabelText("图上活动信息"), "今晚 8 点前到店可用");

    expect(screen.getByText("今晚第二杯半价")).toBeInTheDocument();
    expect(screen.getByText("16元起")).toBeInTheDocument();
    expect(screen.getByText("今晚 8 点前到店可用")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "保存草稿到素材库" }));

    expect(saveHistoryItemMock).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "宣传图草稿：今晚第二杯半价",
        poster_task: expect.objectContaining({
          text: expect.objectContaining({
            coverText: "今晚第二杯半价"
          }),
          commerce: expect.objectContaining({
            price: "16元起",
            campaign: "今晚 8 点前到店可用"
          })
        }),
        poster_draft: expect.objectContaining({
          previewText: expect.objectContaining({
            headline: "今晚第二杯半价"
          }),
          commerceText: expect.objectContaining({
            price: "16元起",
            campaign: "今晚 8 点前到店可用"
          })
        })
      })
    );
  });

  it("restores saved poster draft template and field choices for continued editing", async () => {
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城拿铁",
      industryId: "coffee",
      address: "榕城区临江路 12 号",
      phone: "0663-1234567"
    });
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });
    const item = createPosterWorkHistoryItem({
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
        productName: false,
        price: true,
        campaign: true
      }
    });

    renderImageStudio(buildImageStudioPosterPath(task, item.poster_draft));

    expect(await screen.findByRole("radio", { name: /菜单\/套餐图/ })).toBeChecked();
    expect(screen.getByLabelText("地址")).toBeChecked();
    expect(screen.getByLabelText("产品名")).not.toBeChecked();
    expect(screen.getByText("模板：菜单/套餐图")).toBeInTheDocument();
  });

  it("restores edited poster price and campaign from a saved draft", async () => {
    getMerchantProfileMock.mockResolvedValueOnce({
      storeName: "榕城拿铁",
      industryId: "coffee"
    });
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });
    const item = createPosterWorkHistoryItem({
      task,
      profile: {
        storeName: "榕城拿铁",
        industryId: "coffee"
      },
      fieldVisibility: {
        storeName: true,
        address: false,
        phone: false,
        wechatQr: false,
        productName: true,
        price: true,
        campaign: true
      },
      editableText: {
        headline: "今晚第二杯半价",
        subhead: "冰拿铁今日上新",
        body: "今天上新冰拿铁，清爽、现磨、不甜腻。"
      },
      editableCommerce: {
        productName: "冰拿铁",
        price: "16元起",
        campaign: "今晚 8 点前到店可用"
      }
    });

    renderImageStudio(buildImageStudioPosterPath(item.poster_task, item.poster_draft));

    expect(await screen.findByDisplayValue("16元起")).toBeInTheDocument();
    expect(screen.getByDisplayValue("今晚 8 点前到店可用")).toBeInTheDocument();
    expect(screen.getByText("今晚第二杯半价")).toBeInTheDocument();
  });
});
