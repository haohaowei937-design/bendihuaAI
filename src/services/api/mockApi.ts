import type {
  ApiClient,
  HistoryItem,
  HistoryItemType,
  MerchantProfile,
  TextGenerationInputJson,
  TextGenerationOutputJson
} from "./types";
import { DEMO_INSPIRATION_CASES } from "../../domain/inspirationCaseLibrary";

function createMockGenerationOutput(inputJson: TextGenerationInputJson): TextGenerationOutputJson {
  const productName = inputJson.supplements.productName || inputJson.quickInput || "今日推荐";
  if (inputJson.channelId === "moments") {
    return {
      schemaVersion: "text_generation_output.v1",
      channelId: "moments",
      industryId: inputJson.industryId,
      contentTypeId: inputJson.contentTypeId,
      content: {
        copy: `${productName}，今天路过可以来试试。`,
        openingOptions: [
          `今天推荐一下${productName}`,
          "给今天一点小小的仪式感",
          "路过附近的话，可以进来坐坐"
        ],
        imageSuggestions: ["首图用产品近景，第二张放店内环境或细节图。"]
      }
    };
  }

  return {
    schemaVersion: "text_generation_output.v1",
    channelId: inputJson.channelId,
    industryId: inputJson.industryId,
    contentTypeId: inputJson.contentTypeId,
    content: {
      titles: [
        `${productName}，今天可以这样发`,
        `附近小店的${productName}推荐`,
        "收藏这一条，到店不纠结"
      ],
      body: `今天想认真推荐一下${productName}。\n\n如果你刚好在附近，可以把这一条先收藏起来，到店直接照着选。`,
      coverTexts: ["今日推荐", "到店直接选", "附近小店分享"],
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
      imageSuggestions: ["首图放最清楚的产品图，后面补充细节和店内环境。"]
    }
  };
}

export function createMockApi(): ApiClient {
  let profile: MerchantProfile | null = {
    storeName: "未命名小店",
    industryId: "coffee"
  };
  const historyItems: HistoryItem[] = [];
  const inspirationCases = [...DEMO_INSPIRATION_CASES];

  return {
    async getMerchantProfile() {
      return profile;
    },
    async saveMerchantProfile(nextProfile) {
      profile = nextProfile;
      return nextProfile;
    },
    async listHistoryItems(type?: HistoryItemType) {
      if (!type) {
        return [...historyItems];
      }
      return historyItems.filter((item) => item.type === type);
    },
    async saveHistoryItem(item) {
      historyItems.unshift(item);
      return item;
    },
    async listInspirationCases() {
      return inspirationCases;
    },
    async generateTextContent(inputJson) {
      return {
        generationId: `mock_gen_${Date.now()}`,
        status: "succeeded",
        output_json: createMockGenerationOutput(inputJson)
      };
    }
  };
}

export const mockApi = createMockApi();
