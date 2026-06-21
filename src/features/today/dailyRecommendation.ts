import type { ChannelId, IndustryId } from "../../domain/productScope";

export type DailyRecommendationInput = {
  industryId: IndustryId;
  date: Date;
};

export type DailyRecommendation = {
  id: string;
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  title: string;
  reason: string;
  quickInput: string;
};

const RECOMMENDATION_RULES: Record<IndustryId, DailyRecommendation[]> = {
  coffee: [
    {
      id: "coffee-daily-pick",
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "daily-pick",
      title: "今日推荐：用一款主推咖啡打开下午茶",
      reason: "咖啡店老板先发朋友圈更稳，适合用一杯主推产品提醒熟客到店。",
      quickInput: "今天主推一款适合下午茶的咖啡，想让老客看到后顺手来一杯"
    },
    {
      id: "coffee-store-daily",
      industryId: "coffee",
      channelId: "moments",
      contentTypeId: "store-daily",
      title: "店内日常：发一条不硬广的开店状态",
      reason: "店内日常能降低广告感，适合维持朋友圈存在感。",
      quickInput: "今天店里状态不错，想发一条自然一点的日常朋友圈"
    }
  ],
  "women-clothing": [
    {
      id: "women-new-arrival",
      industryId: "women-clothing",
      channelId: "moments",
      contentTypeId: "new-arrival",
      title: "今日上新：先发朋友圈让熟客看到新款",
      reason: "女装店上新需要先让老客知道，朋友圈比直接做复杂种草更快。",
      quickInput: "今天女装店有新款到店，想发一条自然但有购买欲的朋友圈"
    },
    {
      id: "women-outfit",
      industryId: "women-clothing",
      channelId: "rednote",
      contentTypeId: "outfit",
      title: "穿搭推荐：把一套衣服讲清楚适合什么场景",
      reason: "女装内容适合从通勤、约会、日常三个场景切入。",
      quickInput: "今天想推荐一套适合日常和通勤的女装搭配"
    }
  ],
  "kids-clothing": [
    {
      id: "kids-new-arrival",
      industryId: "kids-clothing",
      channelId: "moments",
      contentTypeId: "new-arrival",
      title: "今日上新：用妈妈视角讲一款童装",
      reason: "童装内容先讲舒服、耐洗、好搭配，妈妈更容易接受。",
      quickInput: "今天童装店有新款到店，想突出舒服耐洗和孩子穿着好看"
    },
    {
      id: "kids-occasion",
      industryId: "kids-clothing",
      channelId: "rednote",
      contentTypeId: "occasion",
      title: "场景推荐：把童装放进上学/出游场景",
      reason: "童装不只讲款式，讲孩子什么时候穿更容易让家长下决定。",
      quickInput: "今天想推荐一套适合孩子出游或上学穿的童装"
    }
  ]
};

export function getDailyRecommendations(input: DailyRecommendationInput): DailyRecommendation[] {
  void input.date;
  return RECOMMENDATION_RULES[input.industryId];
}

export function buildContentLink(recommendation: DailyRecommendation): string {
  const params = new URLSearchParams({
    industry: recommendation.industryId,
    channel: recommendation.channelId,
    contentType: recommendation.contentTypeId,
    source: "today"
  });

  return `/content?${params.toString()}`;
}
