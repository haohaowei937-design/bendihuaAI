import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createApiServer } from "../app.js";
import { createDataStore } from "../dataStore.js";

let server;
let baseUrl;
let tempDir;
let dataStore;
let textModelClient;

async function apiRequest(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: {
      "content-type": "application/json",
      ...options.headers
    },
    ...options
  });
  return {
    status: response.status,
    body: await response.json()
  };
}

describe("v0.2 backend api", () => {
  beforeEach(async () => {
    tempDir = await mkdtemp(join(tmpdir(), "bendihua-api-"));
    dataStore = createDataStore({
      filePath: join(tempDir, "api-data.json")
    });
    textModelClient = {
      generateText: vi.fn(async () => ({
        schemaVersion: "text_generation_output.v1",
        channelId: "moments",
        industryId: "coffee",
        contentTypeId: "daily-pick",
        content: {
          copy: "今天这杯冰拿铁，适合把下午的节奏放慢一点。",
          openingOptions: [
            "今天想喝点清爽的。",
            "下午茶时间到。",
            "给今天一点咖啡香。"
          ],
          imageSuggestions: ["首图用产品近景，第二张放店内角落。"]
        }
      }))
    };
    server = createApiServer({ dataStore, textModelClient });

    await new Promise((resolve) => {
      server.listen(0, "127.0.0.1", resolve);
    });
    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  afterEach(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
    await rm(tempDir, { force: true, recursive: true });
  });

  it("gets and saves the merchant profile", async () => {
    await expect(apiRequest("/api/merchant-profile")).resolves.toMatchObject({
      status: 200,
      body: {
        ok: true,
        data: {
          storeName: "未命名小店",
          industryId: "coffee"
        }
      }
    });

    const saveResult = await apiRequest("/api/merchant-profile", {
      method: "PUT",
      body: JSON.stringify({
        storeName: "榕城拿铁",
        industryId: "coffee",
        address: "榕城区临江路 12 号",
        phone: "0663-1234567"
      })
    });

    expect(saveResult).toMatchObject({
      status: 200,
      body: {
        ok: true,
        data: {
          storeName: "榕城拿铁",
          industryId: "coffee",
          address: "榕城区临江路 12 号",
          phone: "0663-1234567"
        }
      }
    });

    await expect(apiRequest("/api/merchant-profile")).resolves.toMatchObject({
      status: 200,
      body: {
        ok: true,
        data: {
          storeName: "榕城拿铁",
          industryId: "coffee"
        }
      }
    });
  });

  it("stores history items and filters them by type", async () => {
    const firstItem = {
      id: "text-1",
      type: "text",
      title: "朋友圈文案",
      createdAt: "2026-06-15T08:00:00.000Z",
      source: "content-generator"
    };
    const secondItem = {
      id: "image-1",
      type: "image",
      title: "活动海报",
      createdAt: "2026-06-15T08:05:00.000Z",
      source: "image-studio"
    };

    await apiRequest("/api/history-items", {
      method: "POST",
      body: JSON.stringify(firstItem)
    });
    await apiRequest("/api/history-items", {
      method: "POST",
      body: JSON.stringify(secondItem)
    });

    await expect(apiRequest("/api/history-items")).resolves.toMatchObject({
      status: 200,
      body: {
        ok: true,
        data: [secondItem, firstItem]
      }
    });

    await expect(apiRequest("/api/history-items?type=text")).resolves.toMatchObject({
      status: 200,
      body: {
        ok: true,
        data: [firstItem]
      }
    });
  });

  it("lists published inspiration cases", async () => {
    const result = await apiRequest("/api/inspiration-cases");
    const cases = result.body.data;
    const coffeeCases = cases.filter((item) => item.industryId === "coffee");
    const kidsCases = cases.filter((item) => item.industryId === "kids-clothing");

    expect(result.status).toBe(200);
    expect(result.body.ok).toBe(true);
    expect(coffeeCases).toHaveLength(8);
    expect(kidsCases).toHaveLength(8);
    expect(cases).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "case-coffee-1",
          title: expect.stringContaining("咖啡店"),
          industryId: "coffee",
          channelId: expect.any(String),
          learningPoint: expect.any(String),
          reusableDirection: expect.any(String),
          recommendedParams: expect.objectContaining({
            channelId: expect.any(String),
            contentTypeId: expect.any(String),
            quickInput: expect.any(String)
          }),
          exampleCopy: expect.any(String),
          coverText: expect.any(String),
          posterSuggestion: expect.any(String),
          sourceType: "official",
          status: "published"
        }),
        expect.objectContaining({
          id: "case-kids-school-1",
          title: expect.stringContaining("开学季"),
          industryId: "kids-clothing",
          channelId: "rednote",
          contentTypeId: "occasion",
          sourceStyle: expect.stringContaining("常见玩法"),
          recommendedParams: expect.objectContaining({
            channelId: "rednote",
            contentTypeId: "occasion"
          })
        })
      ])
    );
  });

  it("generates text content and stores the generation record", async () => {
    const inputJson = {
      user: {
        id: "user-temp"
      },
      store: {
        id: "store-temp",
        storeName: "榕城拿铁"
      },
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "daily-pick",
      styleId: "natural",
      quickInput: "今天推冰拿铁，18元，适合下午茶",
      supplements: {
        productName: "冰拿铁",
        price: "18元",
        sellingPoints: "清爽、现磨、不甜腻",
        campaign: "",
        targetCustomer: "下午茶、上班族",
        ownerNote: "想突出今天现磨"
      },
      imageAssetIds: ["img-1"],
      source: {
        type: "today"
      },
      language: "zh-CN",
      tone: "像老板本人发朋友圈",
      outputFormat: "structured_json_v1",
      imageRecognitionEnabled: false
    };

    const result = await apiRequest("/api/generations/text", {
      method: "POST",
      body: JSON.stringify(inputJson)
    });

    expect(result.status).toBe(201);
    expect(result.body).toMatchObject({
      ok: true,
      data: {
        status: "succeeded",
        output_json: {
          schemaVersion: "text_generation_output.v1",
          channelId: "moments",
          industryId: "coffee",
          contentTypeId: "daily-pick",
          content: {
            copy: "今天这杯冰拿铁，适合把下午的节奏放慢一点。"
          }
        }
      }
    });
    expect(result.body.data.generationId).toMatch(/^gen_/);
    expect(textModelClient.generateText).toHaveBeenCalledWith(
      expect.objectContaining({
        inputJson,
        prompt: expect.stringContaining("咖啡店")
      })
    );
    expect(textModelClient.generateText).toHaveBeenCalledWith(
      expect.objectContaining({
        prompt: expect.stringContaining("朋友圈图文")
      })
    );
    expect(textModelClient.generateText).toHaveBeenCalledWith(
      expect.objectContaining({
        prompt: expect.stringContaining("今日推荐")
      })
    );

    await expect(dataStore.listGenerations()).resolves.toMatchObject([
      {
        id: result.body.data.generationId,
        userId: "user-temp",
        storeId: "store-temp",
        storeName: "榕城拿铁",
        channel: "moments",
        industry: "coffee",
        contentType: "daily-pick",
        input_json: inputJson,
        output_json: result.body.data.output_json,
        status: "succeeded",
        errorMessage: null
      }
    ]);
  });

  it("rejects invalid text generation input and stores a failed record", async () => {
    const result = await apiRequest("/api/generations/text", {
      method: "POST",
      body: JSON.stringify({
        industryId: "coffee",
        channelId: "moments",
        contentTypeId: "daily-pick",
        quickInput: "",
        imageRecognitionEnabled: true
      })
    });

    expect(result).toMatchObject({
      status: 400,
      body: {
        ok: false,
        error: {
          code: "INVALID_GENERATION_INPUT",
          message: "文案生成阶段不会识别图片，imageRecognitionEnabled 必须是 false。"
        }
      }
    });
    expect(textModelClient.generateText).not.toHaveBeenCalled();
    await expect(dataStore.listGenerations()).resolves.toMatchObject([
      {
        channel: "moments",
        industry: "coffee",
        contentType: "daily-pick",
        output_json: null,
        status: "failed",
        errorMessage: "文案生成阶段不会识别图片，imageRecognitionEnabled 必须是 false。"
      }
    ]);
  });

  it("rejects invalid model output and stores the model error", async () => {
    textModelClient.generateText.mockResolvedValueOnce({
      schemaVersion: "text_generation_output.v1",
      channelId: "moments",
      industryId: "coffee",
      contentTypeId: "daily-pick",
      content: {
        copy: "缺少备选开头和配图建议"
      }
    });

    const result = await apiRequest("/api/generations/text", {
      method: "POST",
      body: JSON.stringify({
        industryId: "coffee",
        channelId: "moments",
        contentTypeId: "daily-pick",
        quickInput: "今天推拿铁",
        supplements: {},
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      })
    });

    expect(result).toMatchObject({
      status: 502,
      body: {
        ok: false,
        error: {
          code: "INVALID_MODEL_OUTPUT",
          message: "模型返回的朋友圈备选开头必须正好 3 个。"
        }
      }
    });
    await expect(dataStore.listGenerations()).resolves.toMatchObject([
      {
        channel: "moments",
        industry: "coffee",
        contentType: "daily-pick",
        output_json: null,
        status: "failed",
        errorMessage: "模型返回的朋友圈备选开头必须正好 3 个。"
      }
    ]);
  });

  it("stores a clear retry message when the text model returns invalid JSON", async () => {
    textModelClient.generateText.mockRejectedValueOnce(
      new Error("Text model response is not valid JSON.")
    );

    const result = await apiRequest("/api/generations/text", {
      method: "POST",
      body: JSON.stringify({
        industryId: "coffee",
        channelId: "moments",
        contentTypeId: "daily-pick",
        styleId: "natural",
        quickInput: "今天推拿铁",
        supplements: {
          productName: "拿铁",
          price: "18元",
          sellingPoints: "现磨，顺口",
          campaign: "",
          targetCustomer: "附近上班族",
          ownerNote: ""
        },
        imageAssetIds: [],
        source: {
          type: "content-generator"
        },
        outputFormat: "structured_json_v1",
        imageRecognitionEnabled: false
      })
    });

    expect(result).toMatchObject({
      status: 502,
      body: {
        ok: false,
        error: {
          code: "TEXT_MODEL_FAILED",
          message: "文案模型返回格式不稳定，请重试。"
        }
      }
    });
    await expect(dataStore.listGenerations()).resolves.toMatchObject([
      {
        status: "failed",
        errorMessage: "文案模型返回格式不稳定，请重试。"
      }
    ]);
  });
});
