import {
  CHANNELS,
  CONTENT_TYPES,
  SUPPORT_INDUSTRIES,
  listContentTypesForIndustry,
  type ChannelId,
  type IndustryId
} from "../../domain/productScope";
import type {
  HistoryItem,
  HistorySource,
  TextGenerationInputJson,
  TextGenerationOutputJson,
  TextGenerationResult
} from "../../services/api/types";

export type GeneratedTextHistoryItem = HistoryItem & {
  type: "text";
  generationId: string;
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  input_json: TextGenerationInputJson;
  output_json: TextGenerationOutputJson;
  status: "succeeded";
  errorMessage: null;
};

const SOURCE_LABELS: Record<HistorySource, string> = {
  today: "今日推荐",
  "content-generator": "手动生成",
  "image-studio": "图片入口",
  "inspiration-copy": "同行灵感"
};

export function getChannelName(channelId: ChannelId) {
  return CHANNELS.find((channel) => channel.id === channelId)?.name ?? channelId;
}

export function getIndustryName(industryId: IndustryId) {
  return SUPPORT_INDUSTRIES.find((industry) => industry.id === industryId)?.name ?? industryId;
}

export function getContentTypeName(contentTypeId: string) {
  return CONTENT_TYPES.find((contentType) => contentType.id === contentTypeId)?.name ?? contentTypeId;
}

export function getSourceLabel(source: HistorySource) {
  return SOURCE_LABELS[source] ?? source;
}

export function getGeneratedCopy(outputJson: TextGenerationOutputJson) {
  if (outputJson.channelId === "moments") {
    return outputJson.content.copy;
  }

  return `${outputJson.content.titles[0]}\n\n${outputJson.content.body}\n\n${outputJson.content.hashtags
    .map((tag) => `#${tag.replace(/^#/, "")}`)
    .join(" ")}`;
}

export function getGeneratedPreview(outputJson: TextGenerationOutputJson) {
  if (outputJson.channelId === "moments") {
    return outputJson.content.copy;
  }

  return outputJson.content.body;
}

export function buildPosterFields(outputJson: TextGenerationOutputJson): string[] {
  if (outputJson.channelId === "moments") {
    return [
      `主文案：${outputJson.content.openingOptions[0]}`,
      `说明文字：${truncateText(outputJson.content.copy, 36)}`
    ];
  }

  return [
    `主标题：${outputJson.content.coverTexts[0]}`,
    `副标题：${outputJson.content.titles[0]}`,
    `说明文字：${truncateText(outputJson.content.body, 36)}`
  ];
}

export function createGeneratedTextHistoryItem({
  inputJson,
  result,
  createdAt = new Date().toISOString()
}: {
  inputJson: TextGenerationInputJson;
  result: TextGenerationResult;
  createdAt?: string;
}): GeneratedTextHistoryItem {
  return {
    id: `text_${result.generationId}`,
    type: "text",
    title: buildGeneratedTextTitle(result.output_json),
    createdAt,
    source: inputJson.source.type,
    generationId: result.generationId,
    industryId: inputJson.industryId,
    channelId: inputJson.channelId,
    contentTypeId: inputJson.contentTypeId,
    input_json: inputJson,
    output_json: result.output_json,
    status: result.status,
    errorMessage: null
  };
}

export function isGeneratedTextHistoryItem(item: HistoryItem): item is GeneratedTextHistoryItem {
  return (
    item.type === "text" &&
    typeof item.generationId === "string" &&
    typeof item.industryId === "string" &&
    typeof item.channelId === "string" &&
    typeof item.contentTypeId === "string" &&
    item.input_json !== undefined &&
    item.output_json !== undefined &&
    item.status === "succeeded"
  );
}

export function buildContentGeneratorPath({
  industryId,
  channelId,
  contentTypeId,
  source = "content-generator",
  inspirationCaseId,
  quickInput
}: {
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  source?: Extract<HistorySource, "today" | "content-generator" | "inspiration-copy">;
  inspirationCaseId?: string;
  quickInput?: string;
}) {
  const params = new URLSearchParams({
    industry: industryId,
    channel: channelId,
    contentType: contentTypeId,
    source
  });
  if (inspirationCaseId) {
    params.set("inspirationCase", inspirationCaseId);
  }
  if (quickInput) {
    params.set("quickInput", quickInput);
  }

  return `/content?${params.toString()}`;
}

export function getNextChannelId(channelId: ChannelId): ChannelId {
  if (channelId === "moments") return "rednote";
  return "moments";
}

export function getReusableContentTypeId(industryId: IndustryId, contentTypeId: string) {
  const contentTypes = listContentTypesForIndustry(industryId);
  if (contentTypes.some((contentType) => contentType.id === contentTypeId)) {
    return contentTypeId;
  }
  return contentTypes[0]?.id ?? contentTypeId;
}

function buildGeneratedTextTitle(outputJson: TextGenerationOutputJson) {
  const channelName = getChannelName(outputJson.channelId);
  const primaryText =
    outputJson.channelId === "moments"
      ? outputJson.content.copy
      : outputJson.content.titles[0];

  return `${channelName}：${truncateText(primaryText, 28)}`;
}

function truncateText(text: string, maxLength: number) {
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}
