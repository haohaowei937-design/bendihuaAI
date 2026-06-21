import { describe, expect, it, vi } from "vitest";
import { createRealTextModelClient } from "../textModelClient.js";

const validOutput = {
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
};

function createClientWithContent(content) {
  const fetcher = vi.fn(async () => ({
    ok: true,
    json: async () => ({
      choices: [
        {
          message: {
            content
          }
        }
      ]
    })
  }));
  return {
    fetcher,
    client: createRealTextModelClient({
      apiKey: "test-key",
      modelName: "test-model",
      baseUrl: "https://api.openai.com/v1",
      fetcher
    })
  };
}

describe("real text model client", () => {
  it("parses JSON returned inside a markdown code fence", async () => {
    const { client } = createClientWithContent(
      `\`\`\`json\n${JSON.stringify(validOutput)}\n\`\`\``
    );

    await expect(client.generateText({ prompt: "写一条朋友圈文案" })).resolves.toEqual(
      validOutput
    );
  });

  it("parses the JSON object when the model adds surrounding text", async () => {
    const { client } = createClientWithContent(
      `好的，下面是结果：\n${JSON.stringify(validOutput)}\n希望可以直接使用。`
    );

    await expect(client.generateText({ prompt: "写一条朋友圈文案" })).resolves.toEqual(
      validOutput
    );
  });

  it("throws a clear error when the model response contains no JSON object", async () => {
    const { client } = createClientWithContent("我现在不能输出 JSON。");

    await expect(client.generateText({ prompt: "写一条朋友圈文案" })).rejects.toThrow(
      "Text model response is not valid JSON."
    );
  });

  it("sends OpenAI-compatible chat completions request without exposing the API key", async () => {
    const { client, fetcher } = createClientWithContent(JSON.stringify(validOutput));

    await client.generateText({ prompt: "写一条朋友圈文案" });

    expect(fetcher).toHaveBeenCalledWith(
      "https://api.openai.com/v1/chat/completions",
      expect.objectContaining({
        method: "POST",
        headers: {
          authorization: "Bearer test-key",
          "content-type": "application/json"
        }
      })
    );
    const body = JSON.parse(fetcher.mock.calls[0][1].body);
    expect(body).toMatchObject({
      model: "test-model",
      temperature: 0.25,
      response_format: {
        type: "json_object"
      }
    });
    expect(body.messages).toEqual([
      {
        role: "system",
        content: "你是本地小店内容助手，只返回符合要求的 JSON。"
      },
      {
        role: "user",
        content: "写一条朋友圈文案"
      }
    ]);
  });
});
