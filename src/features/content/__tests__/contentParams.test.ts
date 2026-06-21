import {
  normalizeContentParams,
  parseContentSearchParams
} from "../contentParams";

describe("content params", () => {
  it("reads supported url params for the content generator", () => {
    const params = parseContentSearchParams(
      new URLSearchParams("industry=women-clothing&channel=rednote&contentType=outfit")
    );

    expect(params).toEqual({
      industryId: "women-clothing",
      channelId: "rednote",
      contentTypeId: "outfit",
      sourceType: "content-generator"
    });
  });

  it("reads today source from url params", () => {
    const params = parseContentSearchParams(
      new URLSearchParams("industry=coffee&channel=moments&contentType=daily-pick&source=today")
    );

    expect(params.sourceType).toBe("today");
  });

  it("reads inspiration-copy source and case id from url params", () => {
    const params = parseContentSearchParams(
      new URLSearchParams(
        "industry=coffee&channel=rednote&contentType=daily-pick&source=inspiration-copy&inspirationCase=case-coffee-daily-1&quickInput=%E5%AD%A6%E4%B8%80%E4%B8%AA%E4%B8%8B%E5%8D%88%E8%8C%B6%E6%8E%A8%E8%8D%90"
      )
    );

    expect(params).toEqual({
      industryId: "coffee",
      channelId: "rednote",
      contentTypeId: "daily-pick",
      sourceType: "inspiration-copy",
      inspirationCaseId: "case-coffee-daily-1",
      quickInput: "学一个下午茶推荐"
    });
  });

  it("falls back to the first available content type when industry and type do not match", () => {
    const normalized = normalizeContentParams({
      industryId: "kids-clothing",
      channelId: "moments",
      contentTypeId: "daily-pick",
      sourceType: "content-generator"
    });

    expect(normalized).toEqual({
      industryId: "kids-clothing",
      channelId: "moments",
      contentTypeId: "new-arrival",
      sourceType: "content-generator"
    });
  });
});
