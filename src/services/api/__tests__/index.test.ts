import { selectApiClient } from "../index";
import type { ApiClient } from "../types";

function createClient(label: string): ApiClient {
  return {
    async getMerchantProfile() {
      return {
        storeName: label,
        industryId: "coffee"
      };
    },
    async saveMerchantProfile(profile) {
      return profile;
    },
    async listHistoryItems() {
      return [];
    },
    async saveHistoryItem(item) {
      return item;
    },
    async listInspirationCases() {
      return [];
    },
    async generateTextContent(inputJson) {
      return {
        generationId: `${label}-generation`,
        status: "succeeded",
        output_json: {
          schemaVersion: "text_generation_output.v1",
          channelId: "moments",
          industryId: inputJson.industryId,
          contentTypeId: inputJson.contentTypeId,
          content: {
            copy: "测试文案",
            openingOptions: ["开头1", "开头2", "开头3"],
            imageSuggestions: ["配图建议"]
          }
        }
      };
    }
  };
}

describe("api client selection", () => {
  it("keeps mock as the default client unless http mode is explicitly requested", async () => {
    const mockClient = createClient("mock");
    const httpClient = createClient("http");

    await expect(selectApiClient(undefined, { mockClient, httpClient }).getMerchantProfile()).resolves.toMatchObject({
      storeName: "mock"
    });
    await expect(selectApiClient("mock", { mockClient, httpClient }).getMerchantProfile()).resolves.toMatchObject({
      storeName: "mock"
    });
    await expect(selectApiClient("http", { mockClient, httpClient }).getMerchantProfile()).resolves.toMatchObject({
      storeName: "http"
    });
  });
});
