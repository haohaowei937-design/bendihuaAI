import { createMockApi } from "../mockApi";

describe("mock api", () => {
  it("remembers merchant profile industry and store name", async () => {
    const api = createMockApi();

    await api.saveMerchantProfile({
      storeName: "榕城小店",
      industryId: "coffee"
    });

    await expect(api.getMerchantProfile()).resolves.toMatchObject({
      storeName: "榕城小店",
      industryId: "coffee"
    });
  });

  it("stores generated history by text, image, and work categories", async () => {
    const api = createMockApi();

    await api.saveHistoryItem({
      id: "text-1",
      type: "text",
      title: "朋友圈文案",
      createdAt: "2026-06-14T00:00:00.000Z",
      source: "content-generator"
    });

    await expect(api.listHistoryItems("text")).resolves.toHaveLength(1);
    await expect(api.listHistoryItems("image")).resolves.toHaveLength(0);
  });

  it("generates mock text content with structured output", async () => {
    const api = createMockApi();

    await expect(
      api.generateTextContent({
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
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      })
    ).resolves.toMatchObject({
      status: "succeeded",
      output_json: {
        channelId: "rednote",
        content: {
          titles: expect.arrayContaining([expect.any(String)]),
          hashtags: expect.arrayContaining(["本地生活"])
        }
      }
    });
  });

  it("lists enough reusable inspiration cases for coffee and kids clothing demos", async () => {
    const api = createMockApi();
    const cases = await api.listInspirationCases();
    const coffeeCases = cases.filter((item) => item.industryId === "coffee");
    const kidsCases = cases.filter((item) => item.industryId === "kids-clothing");

    expect(coffeeCases).toHaveLength(8);
    expect(kidsCases).toHaveLength(8);
    expect(cases).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "case-coffee-menu-1",
          title: expect.stringContaining("菜单"),
          learningPoint: expect.any(String),
          reusableDirection: expect.any(String),
          recommendedParams: expect.objectContaining({
            channelId: expect.any(String),
            contentTypeId: expect.any(String),
            quickInput: expect.any(String)
          })
        }),
        expect.objectContaining({
          id: "case-kids-school-1",
          title: expect.stringContaining("开学季"),
          industryId: "kids-clothing",
          recommendedParams: expect.objectContaining({
            channelId: "rednote",
            contentTypeId: "occasion"
          })
        })
      ])
    );
  });
});
