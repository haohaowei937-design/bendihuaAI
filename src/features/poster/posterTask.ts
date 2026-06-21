import type {
  HistoryItem,
  MerchantProfile,
  PosterBackgroundId,
  PosterDraft,
  PosterFieldVisibility,
  PosterImageTask,
  PosterTemplateId,
  PosterWorkHistoryItem,
  TextGenerationInputJson,
  TextGenerationOutputJson,
  TextGenerationResult
} from "../../services/api/types";

const POSTER_TASK_PARAM = "posterTask";
const POSTER_DRAFT_PARAM = "posterDraft";
const LEGACY_POSTER_TEMPLATE_ID_MAP: Record<string, PosterTemplateId> = {
  "simple-poster-v1": "product-promo-v1"
};

export type PosterTemplateOption = {
  id: PosterTemplateId;
  name: string;
  description: string;
};

export type PosterBackgroundOption = {
  id: PosterBackgroundId;
  name: string;
  description: string;
};

export const POSTER_TEMPLATES: PosterTemplateOption[] = [
  {
    id: "activity-poster-v1",
    name: "活动海报",
    description: "适合第二杯半价、满减、限时优惠。"
  },
  {
    id: "product-promo-v1",
    name: "产品宣传图",
    description: "适合新品上新、单品推荐、穿搭展示。"
  },
  {
    id: "menu-package-v1",
    name: "菜单/套餐图",
    description: "适合套餐、清仓特价、价格一眼看清。"
  }
];

export const POSTER_BACKGROUNDS: PosterBackgroundOption[] = [
  {
    id: "warm-shop-v1",
    name: "暖色门店背景",
    description: "适合咖啡、甜品、熟客朋友圈。"
  },
  {
    id: "fresh-product-v1",
    name: "清爽产品背景",
    description: "适合新品上新和单品推荐。"
  },
  {
    id: "kids-play-v1",
    name: "童装活力背景",
    description: "适合童装、换季、出游场景。"
  },
  {
    id: "night-sale-v1",
    name: "醒目活动背景",
    description: "适合限时优惠和清仓活动。"
  }
];

const MENU_LIKE_CONTENT_TYPES = new Set(["clearance", "daily-pick"]);

export type CreatePosterImageTaskParams = {
  inputJson: TextGenerationInputJson;
  result: TextGenerationResult;
  historyItemId?: string;
  createdAt?: string;
};

export type CreatePosterWorkHistoryItemParams = {
  task: PosterImageTask;
  profile: MerchantProfile | null;
  templateId?: PosterTemplateId;
  backgroundId?: PosterBackgroundId;
  fieldVisibility: PosterFieldVisibility;
  editableText?: PosterDraft["previewText"];
  editableCommerce?: PosterDraft["commerceText"];
  createdAt?: string;
};

export function createPosterImageTaskFromTextGeneration({
  inputJson,
  result,
  historyItemId,
  createdAt = new Date().toISOString()
}: CreatePosterImageTaskParams): PosterImageTask {
  const text = getPosterText(result.output_json);

  return {
    schemaVersion: "poster_image_task.v1",
    source: {
      type: "text-generation",
      generationId: result.generationId,
      textSource: inputJson.source.type,
      ...(historyItemId ? { historyItemId } : {})
    },
    industryId: inputJson.industryId,
    channelId: inputJson.channelId,
    contentTypeId: inputJson.contentTypeId,
    text,
    commerce: {
      productName: inputJson.supplements.productName || inputJson.quickInput,
      price: inputJson.supplements.price,
      campaign: inputJson.supplements.campaign,
      sellingPoints: inputJson.supplements.sellingPoints,
      targetCustomer: inputJson.supplements.targetCustomer
    },
    imageAssetIds: inputJson.imageAssetIds,
    renderMode: "template-preview",
    imageRecognitionEnabled: false,
    imageModel: {
      enabled: false,
      status: "not-connected",
      reservedEndpoint: "/api/generations/images"
    },
    createdAt
  };
}

export function buildImageStudioPosterPath(task: PosterImageTask, draft?: PosterDraft) {
  const params = new URLSearchParams({
    [POSTER_TASK_PARAM]: JSON.stringify(task)
  });
  if (draft) {
    params.set(POSTER_DRAFT_PARAM, JSON.stringify(draft));
  }
  return `/images?${params.toString()}`;
}

export function parsePosterTaskFromSearchParams(searchParams: URLSearchParams) {
  const rawTask = searchParams.get(POSTER_TASK_PARAM);
  if (!rawTask) return null;

  try {
    const parsedTask: unknown = JSON.parse(rawTask);
    return isPosterImageTask(parsedTask) ? parsedTask : null;
  } catch {
    return null;
  }
}

export function parsePosterDraftFromSearchParams(searchParams: URLSearchParams) {
  const rawDraft = searchParams.get(POSTER_DRAFT_PARAM);
  if (!rawDraft) return null;

  try {
    const parsedDraft: unknown = JSON.parse(rawDraft);
    return normalizePosterDraft(parsedDraft);
  } catch {
    return null;
  }
}

export function getDefaultPosterFieldVisibility(task: PosterImageTask): PosterFieldVisibility {
  return {
    storeName: true,
    address: false,
    phone: false,
    wechatQr: false,
    productName: Boolean(task.commerce.productName),
    price: Boolean(task.commerce.price),
    campaign: Boolean(task.commerce.campaign)
  };
}

export function getRecommendedPosterTemplateId(task: PosterImageTask): PosterTemplateId {
  if (task.commerce.campaign.trim()) {
    return "activity-poster-v1";
  }

  const menuLikeText = `${task.commerce.productName} ${task.text.title} ${task.text.body}`;
  if (MENU_LIKE_CONTENT_TYPES.has(task.contentTypeId) || /套餐|清仓|特价/.test(menuLikeText)) {
    return "menu-package-v1";
  }

  return "product-promo-v1";
}

export function getPosterTemplateById(templateId: PosterTemplateId) {
  return POSTER_TEMPLATES.find((template) => template.id === templateId) ?? POSTER_TEMPLATES[1];
}

export function createPosterWorkHistoryItem({
  task,
  profile,
  templateId = getRecommendedPosterTemplateId(task),
  backgroundId = "warm-shop-v1",
  fieldVisibility,
  editableText = {
    headline: task.text.coverText,
    subhead: task.text.title,
    body: task.text.body
  },
  editableCommerce = {
    productName: task.commerce.productName,
    price: task.commerce.price,
    campaign: task.commerce.campaign
  },
  createdAt = new Date().toISOString()
}: CreatePosterWorkHistoryItemParams): PosterWorkHistoryItem {
  const savedTask: PosterImageTask = {
    ...task,
    text: {
      title: editableText.subhead,
      body: editableText.body,
      coverText: editableText.headline
    },
    commerce: {
      ...task.commerce,
      productName: editableCommerce.productName,
      price: editableCommerce.price,
      campaign: editableCommerce.campaign
    }
  };
  const store = {
    storeName: profile?.storeName || "未命名小店",
    ...(profile?.address ? { address: profile.address } : {}),
    ...(profile?.phone ? { phone: profile.phone } : {}),
    ...(profile?.wechatId ? { wechatId: profile.wechatId } : {}),
    ...(profile?.qrCodeAssetId ? { qrCodeAssetId: profile.qrCodeAssetId } : {})
  };

  return {
    id: `poster_${savedTask.source.generationId}`,
    type: "work",
    title: `宣传图草稿：${savedTask.text.coverText || savedTask.text.title}`,
    createdAt,
    source: "image-studio",
    industryId: savedTask.industryId,
    channelId: savedTask.channelId,
    contentTypeId: savedTask.contentTypeId,
    generationId: savedTask.source.generationId,
    poster_task: savedTask,
    poster_draft: {
      schemaVersion: "poster_draft.v1",
      templateId,
      backgroundId,
      store,
      fieldVisibility,
      previewText: editableText,
      commerceText: editableCommerce
    },
    status: "succeeded",
    errorMessage: null
  };
}

export function isPosterWorkHistoryItem(item: HistoryItem): item is PosterWorkHistoryItem {
  return (
    item.type === "work" &&
    item.source === "image-studio" &&
    item.poster_task !== undefined &&
    item.poster_draft !== undefined &&
    isPosterImageTask(item.poster_task)
  );
}

export function getPosterWorkSummary(item: PosterWorkHistoryItem) {
  const commerceText = item.poster_draft.commerceText ?? item.poster_task.commerce;
  const parts = [
    item.poster_draft.fieldVisibility.storeName ? item.poster_draft.store.storeName : "",
    item.poster_draft.fieldVisibility.productName ? commerceText.productName : "",
    item.poster_draft.fieldVisibility.price ? commerceText.price : ""
  ].filter(Boolean);

  return parts.length > 0 ? parts.join(" · ") : item.poster_task.text.coverText;
}

function getPosterText(outputJson: TextGenerationOutputJson) {
  if (outputJson.channelId === "moments") {
    const title = outputJson.content.openingOptions[0] || truncateText(outputJson.content.copy, 18);
    return {
      title,
      body: outputJson.content.copy,
      coverText: title
    };
  }

  return {
    title: outputJson.content.titles[0],
    body: outputJson.content.body,
    coverText: outputJson.content.coverTexts[0] || outputJson.content.titles[0]
  };
}

function isPosterImageTask(value: unknown): value is PosterImageTask {
  if (value === null || typeof value !== "object") return false;
  const task = value as Partial<PosterImageTask>;
  return (
    task.schemaVersion === "poster_image_task.v1" &&
    task.source?.type === "text-generation" &&
    typeof task.source.generationId === "string" &&
    typeof task.source.textSource === "string" &&
    typeof task.industryId === "string" &&
    typeof task.channelId === "string" &&
    typeof task.contentTypeId === "string" &&
    task.text !== undefined &&
    typeof task.text.title === "string" &&
    typeof task.text.body === "string" &&
    typeof task.text.coverText === "string" &&
    task.commerce !== undefined &&
    Array.isArray(task.imageAssetIds) &&
    task.renderMode === "template-preview" &&
    task.imageRecognitionEnabled === false &&
    task.imageModel?.enabled === false
  );
}

function normalizePosterDraft(value: unknown): PosterDraft | null {
  if (value === null || typeof value !== "object") return null;
  const draft = value as Partial<PosterDraft>;
  const templateId = normalizePosterTemplateId(draft.templateId);
  const backgroundId = normalizePosterBackgroundId(draft.backgroundId);
  if (
    draft.schemaVersion === "poster_draft.v1" &&
    templateId &&
    draft.store !== undefined &&
    typeof draft.store.storeName === "string" &&
    isPosterFieldVisibility(draft.fieldVisibility) &&
    draft.previewText !== undefined &&
    typeof draft.previewText.headline === "string" &&
    typeof draft.previewText.subhead === "string" &&
    typeof draft.previewText.body === "string"
  ) {
    return {
      schemaVersion: "poster_draft.v1",
      templateId,
      backgroundId,
      store: draft.store,
      fieldVisibility: draft.fieldVisibility,
      previewText: draft.previewText,
      ...(isPosterCommerceText(draft.commerceText)
        ? { commerceText: draft.commerceText }
        : {})
    };
  }

  return null;
}

function isPosterTemplateId(value: unknown): value is PosterTemplateId {
  return typeof value === "string" && POSTER_TEMPLATES.some((template) => template.id === value);
}

function normalizePosterTemplateId(value: unknown): PosterTemplateId | null {
  if (isPosterTemplateId(value)) return value;
  if (typeof value === "string") return LEGACY_POSTER_TEMPLATE_ID_MAP[value] ?? null;
  return null;
}

function normalizePosterBackgroundId(value: unknown): PosterBackgroundId {
  if (isPosterBackgroundId(value)) return value;
  return "warm-shop-v1";
}

function isPosterBackgroundId(value: unknown): value is PosterBackgroundId {
  return typeof value === "string" && POSTER_BACKGROUNDS.some((background) => background.id === value);
}

function isPosterCommerceText(value: unknown): value is NonNullable<PosterDraft["commerceText"]> {
  if (value === null || typeof value !== "object") return false;
  const commerce = value as Partial<NonNullable<PosterDraft["commerceText"]>>;
  return (
    typeof commerce.productName === "string" &&
    typeof commerce.price === "string" &&
    typeof commerce.campaign === "string"
  );
}

function isPosterFieldVisibility(value: unknown): value is PosterFieldVisibility {
  if (value === null || typeof value !== "object") return false;
  const visibility = value as Partial<PosterFieldVisibility>;
  return (
    typeof visibility.storeName === "boolean" &&
    typeof visibility.address === "boolean" &&
    typeof visibility.phone === "boolean" &&
    typeof visibility.wechatQr === "boolean" &&
    typeof visibility.productName === "boolean" &&
    typeof visibility.price === "boolean" &&
    typeof visibility.campaign === "boolean"
  );
}

function truncateText(text: string, maxLength: number) {
  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}
