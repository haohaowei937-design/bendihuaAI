import type { ChannelId, IndustryId } from "../../domain/productScope";
import { getPromptKey } from "../../domain/productScope";
import type {
  HistorySource,
  TextGenerationInputJson
} from "../../services/api/types";

export type SupplementFields = {
  productName: string;
  price: string;
  sellingPoints: string;
  campaign: string;
  targetCustomer: string;
  ownerNote: string;
};

export type ContentDraftInput = {
  channelId: ChannelId;
  industryId: IndustryId;
  contentTypeId: string;
  styleId?: string;
  quickInput: string;
  imageAssetIds: string[];
  supplements: SupplementFields;
};

export type TextGenerationInputJsonParams = ContentDraftInput & {
  sourceType: Extract<HistorySource, "today" | "content-generator" | "inspiration-copy">;
  inspirationCaseId?: string;
};

export type ContentDraft = {
  promptKey: string;
  attachedImageAssetIds: string[];
  modelInput: {
    channelId: ChannelId;
    industryId: IndustryId;
    contentTypeId: string;
    styleId?: string;
    quickInput: string;
    supplements: SupplementFields;
    imageRecognitionEnabled: false;
    imageAssetIds: [];
  };
};

export function createSupplementDefaults(): SupplementFields {
  return {
    productName: "",
    price: "",
    sellingPoints: "",
    campaign: "",
    targetCustomer: "",
    ownerNote: ""
  };
}

export function buildContentDraft(input: ContentDraftInput): ContentDraft {
  return {
    promptKey: getPromptKey({
      industryId: input.industryId,
      channelId: input.channelId,
      contentTypeId: input.contentTypeId
    }),
    attachedImageAssetIds: input.imageAssetIds,
    modelInput: {
      channelId: input.channelId,
      industryId: input.industryId,
      contentTypeId: input.contentTypeId,
      styleId: input.styleId,
      quickInput: input.quickInput,
      supplements: input.supplements,
      imageRecognitionEnabled: false,
      imageAssetIds: []
    }
  };
}

export function buildTextGenerationInputJson(
  input: TextGenerationInputJsonParams
): TextGenerationInputJson {
  return {
    industryId: input.industryId,
    channelId: input.channelId,
    contentTypeId: input.contentTypeId,
    ...(input.channelId === "moments" && input.styleId ? { styleId: input.styleId } : {}),
    quickInput: input.quickInput,
    supplements: input.supplements,
    imageAssetIds: input.imageAssetIds,
    source: {
      type: input.sourceType,
      ...(input.inspirationCaseId ? { inspirationCaseId: input.inspirationCaseId } : {})
    },
    language: "zh-CN",
    outputFormat: "structured_json_v1",
    imageRecognitionEnabled: false
  };
}
