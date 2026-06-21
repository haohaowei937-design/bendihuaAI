import {
  CHANNELS,
  SUPPORT_INDUSTRIES,
  listContentTypesForIndustry,
  type ChannelId,
  type IndustryId
} from "../../domain/productScope";
import type { HistorySource } from "../../services/api/types";

export type ContentGenerationSourceType = Extract<
  HistorySource,
  "today" | "content-generator" | "inspiration-copy"
>;

export type ContentParams = {
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  sourceType: ContentGenerationSourceType;
  inspirationCaseId?: string;
  quickInput?: string;
};

const DEFAULT_PARAMS: ContentParams = {
  industryId: "coffee",
  channelId: "moments",
  contentTypeId: "daily-pick",
  sourceType: "content-generator"
};

export function parseContentSearchParams(searchParams: URLSearchParams): ContentParams {
  return normalizeContentParams({
    industryId: parseIndustry(searchParams.get("industry")),
    channelId: parseChannel(searchParams.get("channel")),
    contentTypeId: searchParams.get("contentType") ?? DEFAULT_PARAMS.contentTypeId,
    sourceType: parseSourceType(searchParams.get("source")),
    inspirationCaseId: parseOptionalParam(searchParams.get("inspirationCase")),
    quickInput: parseOptionalParam(searchParams.get("quickInput"))
  });
}

export function normalizeContentParams(params: ContentParams): ContentParams {
  const availableTypes = listContentTypesForIndustry(params.industryId);
  const hasMatchingType = availableTypes.some((type) => type.id === params.contentTypeId);

  return {
    ...params,
    contentTypeId: hasMatchingType
      ? params.contentTypeId
      : availableTypes[0]?.id ?? DEFAULT_PARAMS.contentTypeId
  };
}

function parseIndustry(value: string | null): IndustryId {
  if (SUPPORT_INDUSTRIES.some((industry) => industry.id === value)) {
    return value as IndustryId;
  }

  return DEFAULT_PARAMS.industryId;
}

function parseChannel(value: string | null): ChannelId {
  if (CHANNELS.some((channel) => channel.id === value)) {
    return value as ChannelId;
  }

  return DEFAULT_PARAMS.channelId;
}

function parseSourceType(value: string | null): ContentGenerationSourceType {
  if (value === "today" || value === "inspiration-copy") {
    return value;
  }

  return DEFAULT_PARAMS.sourceType;
}

function parseOptionalParam(value: string | null) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}
