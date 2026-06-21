import {
  buildContentLink,
  getDailyRecommendations
} from "../dailyRecommendation";

describe("daily recommendation", () => {
  it("returns a default recommendation for a coffee shop", () => {
    const [recommendation] = getDailyRecommendations({
      industryId: "coffee",
      date: new Date("2026-06-15T09:00:00+08:00")
    });

    expect(recommendation).toMatchObject({
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "daily-pick"
    });
    expect(recommendation.reason).toContain("咖啡");
  });

  it("builds a content generator link with recommendation parameters", () => {
    const [recommendation] = getDailyRecommendations({
      industryId: "women-clothing",
      date: new Date("2026-06-15T09:00:00+08:00")
    });

    expect(buildContentLink(recommendation)).toBe(
      "/content?industry=women-clothing&channel=moments&contentType=new-arrival&source=today"
    );
  });
});
