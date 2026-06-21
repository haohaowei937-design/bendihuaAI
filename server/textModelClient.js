const INVALID_JSON_ERROR_MESSAGE = "Text model response is not valid JSON.";

function extractBalancedJsonObject(text, startIndex) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = startIndex; index < text.length; index += 1) {
    const char = text[index];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === "\"") {
        inString = false;
      }
      continue;
    }

    if (char === "\"") {
      inString = true;
      continue;
    }

    if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        return text.slice(startIndex, index + 1);
      }
    }
  }

  return null;
}

function parseModelJsonContent(content) {
  for (let startIndex = content.indexOf("{"); startIndex !== -1; startIndex = content.indexOf("{", startIndex + 1)) {
    const candidate = extractBalancedJsonObject(content, startIndex);
    if (!candidate) continue;

    try {
      return JSON.parse(candidate);
    } catch {
      // Try the next balanced object if the model added non-JSON braces before the result.
    }
  }

  throw new Error(INVALID_JSON_ERROR_MESSAGE);
}

function createMomentsMockOutput(inputJson) {
  const productName = inputJson.supplements?.productName || inputJson.quickInput || "今天主推";
  const priceText = inputJson.supplements?.price ? `，${inputJson.supplements.price}` : "";
  const sellingPoints = inputJson.supplements?.sellingPoints || "适合今天发一条自然日常";

  return {
    schemaVersion: "text_generation_output.v1",
    channelId: inputJson.channelId,
    industryId: inputJson.industryId,
    contentTypeId: inputJson.contentTypeId,
    content: {
      copy: `${productName}${priceText}。${sellingPoints}，今天路过可以来试试。`,
      openingOptions: [
        `今天想推荐一下${productName}`,
        "给今天一点小小的仪式感",
        "路过附近的话，可以进来坐坐"
      ],
      imageSuggestions: [
        "首图用产品近景，第二张放店内环境或细节图。",
        "如果有价格或活动，可以在图片角落做轻量标记。"
      ]
    }
  };
}

function createSocialNoteMockOutput(inputJson) {
  const productName = inputJson.supplements?.productName || inputJson.quickInput || "今日推荐";
  const targetCustomer = inputJson.supplements?.targetCustomer || "附近想找灵感的顾客";
  const sellingPoints = inputJson.supplements?.sellingPoints || "真实、好理解、适合直接发布";

  return {
    schemaVersion: "text_generation_output.v1",
    channelId: inputJson.channelId,
    industryId: inputJson.industryId,
    contentTypeId: inputJson.contentTypeId,
    content: {
      titles: [
        `${productName}，今天可以这样发`,
        `附近小店的${productName}推荐`,
        `${targetCustomer}可以收藏这一条`
      ],
      body: `今天想认真推荐一下${productName}。\n\n它的重点是：${sellingPoints}。\n\n如果你刚好在附近，想找一个不用纠结的选择，可以把这一条先收藏起来，到店直接照着点。`,
      coverTexts: [
        `今日推荐：${productName}`,
        "到店直接照着选",
        "附近小店真实分享"
      ],
      hashtags: [
        "本地生活",
        "探店",
        "附近小店",
        "今日推荐",
        "小店日常",
        "同城好去处",
        "不踩雷",
        "店主推荐"
      ],
      imageSuggestions: [
        "首图放最清楚的产品或搭配图。",
        "第二张补充细节，第三张放店内环境或价格信息。"
      ]
    }
  };
}

export function createMockTextModelClient() {
  return {
    mode: "mock",
    modelName: "mock-text-generator",
    async generateText({ inputJson }) {
      if (inputJson.channelId === "moments") {
        return createMomentsMockOutput(inputJson);
      }
      return createSocialNoteMockOutput(inputJson);
    }
  };
}

export function createRealTextModelClient(options = {}) {
  const apiKey = options.apiKey ?? process.env.TEXT_MODEL_API_KEY;
  const modelName = options.modelName ?? process.env.TEXT_MODEL_NAME;
  const baseUrl = (options.baseUrl ?? process.env.TEXT_MODEL_BASE_URL ?? "https://api.openai.com/v1")
    .replace(/\/+$/, "");
  const fetcher = options.fetcher ?? fetch;

  if (!apiKey) {
    throw new Error("TEXT_MODEL_API_KEY is required when TEXT_MODEL_MODE=real.");
  }
  if (!modelName) {
    throw new Error("TEXT_MODEL_NAME is required when TEXT_MODEL_MODE=real.");
  }

  return {
    mode: "real",
    modelName,
    async generateText({ prompt }) {
      const response = await fetcher(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          authorization: `Bearer ${apiKey}`,
          "content-type": "application/json"
        },
        body: JSON.stringify({
          model: modelName,
          messages: [
            {
              role: "system",
              content: "你是本地小店内容助手，只返回符合要求的 JSON。"
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.25,
          response_format: {
            type: "json_object"
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Text model request failed with status ${response.status}.`);
      }

      const payload = await response.json();
      const content = payload?.choices?.[0]?.message?.content;
      if (typeof content !== "string" || content.trim() === "") {
        throw new Error("Text model response does not contain message content.");
      }

      return parseModelJsonContent(content);
    }
  };
}

export function createTextModelClient(options = {}) {
  const mode = options.mode ?? process.env.TEXT_MODEL_MODE ?? "mock";
  if (mode === "real") {
    return createRealTextModelClient(options);
  }
  return createMockTextModelClient();
}
