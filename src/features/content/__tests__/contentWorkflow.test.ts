import {
  buildTextGenerationInputJson,
  buildContentDraft,
  createSupplementDefaults
} from "../contentWorkflow";

describe("content workflow", () => {
  it("builds text-generation drafts without image recognition", () => {
    const draft = buildContentDraft({
      channelId: "moments",
      industryId: "coffee",
      contentTypeId: "daily-pick",
      styleId: "natural",
      quickInput: "今天推拿铁，18元，适合下午茶",
      imageAssetIds: ["img-1", "img-2"],
      supplements: createSupplementDefaults()
    });

    expect(draft.modelInput.imageRecognitionEnabled).toBe(false);
    expect(draft.modelInput.imageAssetIds).toEqual([]);
    expect(draft.attachedImageAssetIds).toEqual(["img-1", "img-2"]);
    expect(draft.promptKey).toBe("coffee.moments.daily-pick");
  });

  it("keeps supplement fields limited to the first-version six fields", () => {
    expect(Object.keys(createSupplementDefaults())).toEqual([
      "productName",
      "price",
      "sellingPoints",
      "campaign",
      "targetCustomer",
      "ownerNote"
    ]);
  });

  it("builds backend input_json with source, six supplement fields, and attached image ids", () => {
    const inputJson = buildTextGenerationInputJson({
      channelId: "moments",
      industryId: "coffee",
      contentTypeId: "daily-pick",
      styleId: "natural",
      quickInput: "今天推冰拿铁",
      imageAssetIds: ["asset-1"],
      supplements: {
        productName: "冰拿铁",
        price: "18元",
        sellingPoints: "清爽、现磨、不甜腻",
        campaign: "第二杯半价",
        targetCustomer: "下午茶、上班族",
        ownerNote: "想突出今天现磨"
      },
      sourceType: "today"
    });

    expect(inputJson).toEqual({
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "daily-pick",
      styleId: "natural",
      quickInput: "今天推冰拿铁",
      supplements: {
        productName: "冰拿铁",
        price: "18元",
        sellingPoints: "清爽、现磨、不甜腻",
        campaign: "第二杯半价",
        targetCustomer: "下午茶、上班族",
        ownerNote: "想突出今天现磨"
      },
      imageAssetIds: ["asset-1"],
      source: {
        type: "today"
      },
      language: "zh-CN",
      outputFormat: "structured_json_v1",
      imageRecognitionEnabled: false
    });
  });

  it("keeps inspiration case id when building backend input_json", () => {
    const inputJson = buildTextGenerationInputJson({
      channelId: "rednote",
      industryId: "kids-clothing",
      contentTypeId: "occasion",
      quickInput: "照着开学季案例写一版",
      imageAssetIds: [],
      supplements: createSupplementDefaults(),
      sourceType: "inspiration-copy",
      inspirationCaseId: "case-kids-school-1"
    });

    expect(inputJson.source).toEqual({
      type: "inspiration-copy",
      inspirationCaseId: "case-kids-school-1"
    });
  });
});
