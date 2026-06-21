import type { ChannelId, IndustryId } from "../../domain/productScope";

export type MerchantProfile = {
  storeName: string;
  industryId: IndustryId;
  address?: string;
  phone?: string;
  wechatId?: string;
  qrCodeAssetId?: string;
  businessHours?: string;
  landmark?: string;
};

export type HistoryItemType = "image" | "text" | "work";
export type HistorySource =
  | "today"
  | "content-generator"
  | "image-studio"
  | "inspiration-copy";

export type TextGenerationSupplements = {
  productName: string;
  price: string;
  sellingPoints: string;
  campaign: string;
  targetCustomer: string;
  ownerNote: string;
};

export type TextGenerationInputJson = {
  user?: {
    id?: string;
  };
  store?: {
    id?: string;
    storeName?: string;
  };
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  styleId?: string;
  quickInput: string;
  supplements: TextGenerationSupplements;
  imageAssetIds: string[];
  source: {
    type: HistorySource;
    inspirationCaseId?: string;
  };
  inspirationCase?: {
    id: string;
    title?: string;
    city?: string;
  };
  language?: "zh-CN";
  tone?: string;
  outputFormat: "structured_json_v1";
  imageRecognitionEnabled: false;
};

export type MomentsTextGenerationOutputJson = {
  schemaVersion: "text_generation_output.v1";
  channelId: "moments";
  industryId: IndustryId;
  contentTypeId: string;
  content: {
    copy: string;
    openingOptions: string[];
    imageSuggestions: string[];
  };
};

export type SocialTextGenerationOutputJson = {
  schemaVersion: "text_generation_output.v1";
  channelId: "rednote" | "douyin";
  industryId: IndustryId;
  contentTypeId: string;
  content: {
    titles: string[];
    body: string;
    coverTexts: string[];
    hashtags: string[];
    imageSuggestions: string[];
  };
};

export type TextGenerationOutputJson =
  | MomentsTextGenerationOutputJson
  | SocialTextGenerationOutputJson;

export type TextGenerationResult = {
  generationId: string;
  status: "succeeded";
  output_json: TextGenerationOutputJson;
};

export type PosterFieldVisibility = {
  storeName: boolean;
  address: boolean;
  phone: boolean;
  wechatQr: boolean;
  productName: boolean;
  price: boolean;
  campaign: boolean;
};

export type PosterTemplateId =
  | "activity-poster-v1"
  | "product-promo-v1"
  | "menu-package-v1";

export type PosterBackgroundId =
  | "warm-shop-v1"
  | "fresh-product-v1"
  | "kids-play-v1"
  | "night-sale-v1";

export type PosterImageTask = {
  schemaVersion: "poster_image_task.v1";
  source: {
    type: "text-generation";
    generationId: string;
    textSource: HistorySource;
    historyItemId?: string;
  };
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  text: {
    title: string;
    body: string;
    coverText: string;
  };
  commerce: {
    productName: string;
    price: string;
    campaign: string;
    sellingPoints: string;
    targetCustomer: string;
  };
  imageAssetIds: string[];
  renderMode: "template-preview";
  imageRecognitionEnabled: false;
  imageModel: {
    enabled: false;
    status: "not-connected";
    reservedEndpoint: "/api/generations/images";
  };
  createdAt: string;
};

export type PosterDraft = {
  schemaVersion: "poster_draft.v1";
  templateId: PosterTemplateId;
  backgroundId?: PosterBackgroundId;
  store: {
    storeName: string;
    address?: string;
    phone?: string;
    wechatId?: string;
    qrCodeAssetId?: string;
  };
  fieldVisibility: PosterFieldVisibility;
  previewText: {
    headline: string;
    subhead: string;
    body: string;
  };
  commerceText?: {
    productName: string;
    price: string;
    campaign: string;
  };
};

export type HistoryItem = {
  id: string;
  type: HistoryItemType;
  title: string;
  createdAt: string;
  source: HistorySource;
  generationId?: string;
  industryId?: IndustryId;
  channelId?: ChannelId;
  contentTypeId?: string;
  input_json?: TextGenerationInputJson;
  output_json?: TextGenerationOutputJson;
  poster_task?: PosterImageTask;
  poster_draft?: PosterDraft;
  status?: "pending" | "succeeded" | "failed";
  errorMessage?: string | null;
};

export type PosterWorkHistoryItem = HistoryItem & {
  type: "work";
  source: "image-studio";
  poster_task: PosterImageTask;
  poster_draft: PosterDraft;
  status: "succeeded";
  errorMessage: null;
};

export type InspirationCase = {
  id: string;
  title: string;
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
  city: string;
  sourceStyle: string;
  sourceType: "official" | "merchant-submission";
  status: "published" | "pending-review";
  learningPoint: string;
  reusableDirection: string;
  recommendedParams: {
    channelId: ChannelId;
    contentTypeId: string;
    quickInput: string;
  };
  exampleCopy?: string;
  coverText?: string;
  posterSuggestion?: string;
};

export type ApiClient = {
  getMerchantProfile(): Promise<MerchantProfile | null>;
  saveMerchantProfile(profile: MerchantProfile): Promise<MerchantProfile>;
  listHistoryItems(type?: HistoryItemType): Promise<HistoryItem[]>;
  saveHistoryItem(item: HistoryItem): Promise<HistoryItem>;
  listInspirationCases(): Promise<InspirationCase[]>;
  generateTextContent(inputJson: TextGenerationInputJson): Promise<TextGenerationResult>;
};
