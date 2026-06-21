import type {
  MerchantProfile,
  TextGenerationInputJson,
  TextGenerationResult
} from "../../../services/api/types";
import {
  buildImageStudioPosterPath,
  createPosterImageTaskFromTextGeneration,
  createPosterWorkHistoryItem,
  getRecommendedPosterTemplateId,
  POSTER_TEMPLATES,
  parsePosterDraftFromSearchParams,
  parsePosterTaskFromSearchParams
} from "../posterTask";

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

describe("poster task", () => {
  it("builds a minimal poster image task from generated text", () => {
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });

    expect(task).toMatchObject({
      schemaVersion: "poster_image_task.v1",
      source: {
        type: "text-generation",
        generationId: "gen_1",
        textSource: "today"
      },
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
      imageAssetIds: ["uploaded-placeholder"],
      renderMode: "template-preview",
      imageRecognitionEnabled: false,
      imageModel: {
        enabled: false,
        status: "not-connected"
      }
    });
  });

  it("keeps the first version to three boss-friendly poster templates", () => {
    expect(POSTER_TEMPLATES).toEqual([
      expect.objectContaining({
        id: "activity-poster-v1",
        name: "活动海报"
      }),
      expect.objectContaining({
        id: "product-promo-v1",
        name: "产品宣传图"
      }),
      expect.objectContaining({
        id: "menu-package-v1",
        name: "菜单/套餐图"
      })
    ]);
  });

  it("recommends a default poster template from the generated text context", () => {
    const campaignTask = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });
    const productTask = createPosterImageTaskFromTextGeneration({
      inputJson: {
        ...inputJson,
        supplements: {
          ...inputJson.supplements,
          campaign: ""
        }
      },
      result
    });
    const menuTask = createPosterImageTaskFromTextGeneration({
      inputJson: {
        ...inputJson,
        contentTypeId: "clearance",
        supplements: {
          ...inputJson.supplements,
          campaign: ""
        }
      },
      result: {
        ...result,
        output_json: {
          ...result.output_json,
          contentTypeId: "clearance"
        }
      }
    });

    expect(getRecommendedPosterTemplateId(campaignTask)).toBe("activity-poster-v1");
    expect(getRecommendedPosterTemplateId(productTask)).toBe("product-promo-v1");
    expect(getRecommendedPosterTemplateId(menuTask)).toBe("menu-package-v1");
  });

  it("round-trips the poster task through the image studio URL", () => {
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });
    const path = buildImageStudioPosterPath(task);

    expect(path).toMatch(/^\/images\?posterTask=/);

    const parsedTask = parsePosterTaskFromSearchParams(
      new URLSearchParams(path.split("?")[1])
    );

    expect(parsedTask).toMatchObject({
      text: {
        title: "冰拿铁今日上新",
        coverText: "今日上新"
      },
      commerce: {
        productName: "冰拿铁",
        price: "18元"
      }
    });
  });

  it("round-trips a saved poster draft through the image studio URL", () => {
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
    const path = buildImageStudioPosterPath(task, item.poster_draft);

    const parsedDraft = parsePosterDraftFromSearchParams(
      new URLSearchParams(path.split("?")[1])
    );

    expect(parsedDraft).toMatchObject({
      schemaVersion: "poster_draft.v1",
      templateId: "menu-package-v1",
      fieldVisibility: {
        address: true,
        productName: false
      },
      store: {
        storeName: "榕城拿铁",
        address: "榕城区临江路 12 号"
      }
    });
  });

  it("keeps old saved poster drafts reusable after template upgrades", () => {
    const legacyDraft = {
      schemaVersion: "poster_draft.v1",
      templateId: "simple-poster-v1",
      store: {
        storeName: "榕城拿铁"
      },
      fieldVisibility: {
        storeName: true,
        address: false,
        phone: false,
        wechatQr: true,
        productName: true,
        price: true,
        campaign: true
      },
      previewText: {
        headline: "今日推荐",
        subhead: "冰拿铁",
        body: "今天上新冰拿铁"
      }
    };
    const params = new URLSearchParams({
      posterDraft: JSON.stringify(legacyDraft)
    });

    expect(parsePosterDraftFromSearchParams(params)).toMatchObject({
      templateId: "product-promo-v1",
      fieldVisibility: {
        wechatQr: true,
        price: true
      },
      store: {
        storeName: "榕城拿铁"
      }
    });
  });

  it("creates a reusable work history item for saved poster drafts", () => {
    const task = createPosterImageTaskFromTextGeneration({
      inputJson,
      result
    });
    const profile: MerchantProfile = {
      storeName: "榕城拿铁",
      industryId: "coffee",
      address: "榕城区临江路 12 号",
      phone: "0663-1234567",
      wechatId: "latte0663"
    };

    const item = createPosterWorkHistoryItem({
      task,
      profile,
      templateId: "menu-package-v1",
      fieldVisibility: {
        storeName: true,
        address: true,
        phone: false,
        wechatQr: true,
        productName: true,
        price: true,
        campaign: true
      },
      createdAt: "2026-06-16T08:00:00.000Z"
    });

    expect(item).toMatchObject({
      id: "poster_gen_1",
      type: "work",
      title: "宣传图草稿：今日上新",
      source: "image-studio",
      poster_task: task,
      poster_draft: {
        schemaVersion: "poster_draft.v1",
        templateId: "menu-package-v1",
        store: {
          storeName: "榕城拿铁",
          address: "榕城区临江路 12 号",
          phone: "0663-1234567",
          wechatId: "latte0663"
        },
        fieldVisibility: {
          wechatQr: true
        }
      },
      status: "succeeded",
      errorMessage: null
    });
  });
});
