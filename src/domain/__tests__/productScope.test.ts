import {
  CHANNELS,
  HOME_ENTRY_POINTS,
  IMAGE_TOOL_GROUPS,
  SUPPORT_INDUSTRIES,
  getPromptKey
} from "../productScope";

describe("product scope", () => {
  it("keeps the first version focused on three home entry points", () => {
    expect(HOME_ENTRY_POINTS.map((entry) => entry.id)).toEqual([
      "today",
      "content",
      "images"
    ]);
  });

  it("only exposes first-version graphic content channels", () => {
    expect(CHANNELS.map((channel) => channel.id)).toEqual([
      "moments",
      "rednote",
      "douyin"
    ]);
    expect(CHANNELS.some((channel) => channel.id.includes("video"))).toBe(false);
  });

  it("supports coffee and clothing prompt industries first", () => {
    expect(SUPPORT_INDUSTRIES.map((industry) => industry.id)).toEqual([
      "coffee",
      "women-clothing",
      "kids-clothing"
    ]);
  });

  it("separates fast layout tools from AI image tools under one image entry", () => {
    expect(IMAGE_TOOL_GROUPS.map((group) => group.id)).toEqual([
      "quick-layout",
      "ai-enhance"
    ]);
    expect(IMAGE_TOOL_GROUPS[0].tools.map((tool) => tool.id)).toEqual([
      "campaign-poster",
      "product-promo",
      "menu-board",
      "daily-pick"
    ]);
  });

  it("builds prompt keys by industry, channel, and content type", () => {
    expect(getPromptKey({
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "new-arrival"
    })).toBe("coffee.moments.new-arrival");
  });
});
