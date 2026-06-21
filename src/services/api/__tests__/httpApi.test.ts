import { ApiError, createHttpApi } from "../httpApi";
import type { HistoryItem, MerchantProfile, TextGenerationInputJson } from "../types";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json"
    }
  });
}

describe("http api", () => {
  it("calls backend routes for merchant profile, history items, and inspiration cases", async () => {
    const profile: MerchantProfile = {
      storeName: "榕城小店",
      industryId: "coffee"
    };
    const historyItem: HistoryItem = {
      id: "text-1",
      type: "text",
      title: "朋友圈文案",
      createdAt: "2026-06-14T00:00:00.000Z",
      source: "content-generator"
    };
    const generationInput: TextGenerationInputJson = {
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "daily-pick",
      styleId: "natural",
      quickInput: "今天推冰拿铁",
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
    };
    const responses = [
      jsonResponse({ ok: true, data: profile }),
      jsonResponse({ ok: true, data: profile }),
      jsonResponse({ ok: true, data: [historyItem] }),
      jsonResponse({ ok: true, data: historyItem }, 201),
      jsonResponse({
        ok: true,
        data: [
          {
            id: "case-coffee-1",
            title: "广州咖啡店新品图文",
            industryId: "coffee",
            contentTypeId: "new-arrival",
            city: "广州",
            sourceType: "official",
            status: "published"
          }
        ]
      }),
      jsonResponse({
        ok: true,
        data: {
          generationId: "gen_1",
          status: "succeeded",
          output_json: {
            schemaVersion: "text_generation_output.v1",
            channelId: "moments",
            industryId: "coffee",
            contentTypeId: "daily-pick",
            content: {
              copy: "今天这杯冰拿铁适合下午茶。",
              openingOptions: ["今天推荐一下", "下午茶到了", "来杯清爽的"],
              imageSuggestions: ["首图用产品近景。"]
            }
          }
        }
      })
    ];
    const fetchCalls: Array<Parameters<typeof fetch>> = [];
    const fetcher = vi.fn(async (...args: Parameters<typeof fetch>) => {
      fetchCalls.push(args);
      return responses.shift() ?? jsonResponse({ ok: true, data: null });
    });
    const api = createHttpApi({
      baseUrl: "http://127.0.0.1:8787",
      fetcher
    });

    await expect(api.getMerchantProfile()).resolves.toEqual(profile);
    await expect(api.saveMerchantProfile(profile)).resolves.toEqual(profile);
    await expect(api.listHistoryItems("text")).resolves.toEqual([historyItem]);
    await expect(api.saveHistoryItem(historyItem)).resolves.toEqual(historyItem);
    await expect(api.listInspirationCases()).resolves.toHaveLength(1);
    await expect(api.generateTextContent(generationInput)).resolves.toMatchObject({
      generationId: "gen_1",
      status: "succeeded",
      output_json: {
        channelId: "moments"
      }
    });

    expect(fetchCalls.map(([input]) => String(input))).toEqual([
      "http://127.0.0.1:8787/api/merchant-profile",
      "http://127.0.0.1:8787/api/merchant-profile",
      "http://127.0.0.1:8787/api/history-items?type=text",
      "http://127.0.0.1:8787/api/history-items",
      "http://127.0.0.1:8787/api/inspiration-cases",
      "http://127.0.0.1:8787/api/generations/text"
    ]);
    expect(fetchCalls.map(([, init]) => init?.method ?? "GET")).toEqual([
      "GET",
      "PUT",
      "GET",
      "POST",
      "GET",
      "POST"
    ]);
    expect(fetchCalls[1][1]?.body).toBe(JSON.stringify(profile));
    expect(fetchCalls[3][1]?.body).toBe(JSON.stringify(historyItem));
    expect(fetchCalls[5][1]?.body).toBe(JSON.stringify(generationInput));
  });

  it("throws backend error messages with their code", async () => {
    const fetcher = vi.fn(async () =>
      jsonResponse(
        {
          ok: false,
          error: {
            code: "INVALID_MERCHANT_PROFILE",
            message: "店名不能为空。"
          }
        },
        400
      )
    );
    const api = createHttpApi({ baseUrl: "http://127.0.0.1:8787", fetcher });

    await expect(
      api.saveMerchantProfile({
        storeName: "",
        industryId: "coffee"
      })
    ).rejects.toMatchObject({
      name: "ApiError",
      code: "INVALID_MERCHANT_PROFILE",
      message: "店名不能为空。"
    } satisfies Partial<ApiError>);
  });
});
