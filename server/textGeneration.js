import { randomUUID } from "node:crypto";
import { HISTORY_SOURCES, SUPPORTED_INDUSTRY_IDS } from "./seedData.js";

const CHANNEL_LABELS = {
  moments: "朋友圈图文",
  rednote: "小红书图文",
  douyin: "抖音图文"
};

const INDUSTRY_LABELS = {
  coffee: "咖啡店",
  "women-clothing": "女装店",
  "kids-clothing": "童装店"
};

const CONTENT_TYPE_LABELS = {
  "daily-pick": "今日推荐",
  "new-arrival": "新品上新",
  campaign: "优惠活动",
  "store-daily": "店内日常",
  "customer-story": "顾客故事",
  outfit: "搭配推荐",
  clearance: "特价/清仓",
  seasonal: "换季推荐",
  occasion: "节日/场景推荐"
};

const CONTENT_TYPE_INDUSTRIES = {
  "daily-pick": ["coffee"],
  "new-arrival": ["coffee", "women-clothing", "kids-clothing"],
  campaign: ["coffee"],
  "store-daily": ["coffee"],
  "customer-story": ["coffee"],
  outfit: ["women-clothing", "kids-clothing"],
  clearance: ["women-clothing", "kids-clothing"],
  seasonal: ["women-clothing", "kids-clothing"],
  occasion: ["women-clothing", "kids-clothing"]
};

const STYLE_LABELS = {
  natural: "自然日常",
  promo: "促销",
  seeding: "种草",
  editorial: "文艺",
  playful: "搞笑"
};

const SUPPLEMENT_KEYS = [
  "productName",
  "price",
  "sellingPoints",
  "campaign",
  "targetCustomer",
  "ownerNote"
];

const CHANNEL_QUALITY_GUIDANCE = {
  moments: [
    "朋友圈要像老板本人发的近况，不要像广告标题或促销海报。",
    "朋友圈优先用状态画面开头，例如时间、天气、店里光线、整理货架、刚出杯、刚到货、早上给孩子搭衣服这些瞬间。",
    "让产品自然出现，不要在开头就喊卖点；先写人和场景，再轻轻带到商品。",
    "文案可写今天店里发生的小细节：天气、时间、路过、出炉/刚到货、老板观察到的商品细节。",
    "如果输入没有提到熟客或试穿，不要写熟客反馈或孩子试穿情节。",
    "content.openingOptions 是发圈开头，不是标题；要自然、有画面感、像一句随手说的话。",
    "结尾不要硬收促销尾，不要把“路过可以来坐坐”作为结尾或开头；如果需要提醒，用更具体的场景表达。"
  ],
  rednote: [
    "小红书要像店主认真写的一篇真实推荐，从具体场景切入，再自然带到产品。",
    "默认以店主或店员视角写，不要伪装成顾客探店，不要写“我路过”“老板说”“昨天路过小店”。",
    "标题不要夸张爆款，可用人群+场景+具体感受，例如“下午路过想喝点不苦的”。",
    "小红书咖啡文案要使用克制感官细节；风味词不要超过 3 个，优先用常见食物或日常体验打比方。",
    "正文按 场景/困扰 -> 产品细节 -> 适合谁 -> 轻量到店提醒 的顺序写。",
    "不要把正文写成测评表，也不要堆满香气、口感、层次；细节要服务场景和判断。"
  ],
  douyin: [
    "抖音图文要优先考虑封面第一眼和滑图顺序。",
    "coverTexts 要短，适合放在封面或图片角落；封面字建议 5 到 10 个字。",
    "用短促信任表达，例如价格、场景、年龄段、口感偏好或穿着用途，不要喊口号。",
    "正文适合更短、更直接，按 首图钩子 -> 细节图 -> 场景图 -> 尾图提醒 组织。",
    "抖音图文可以更利落，但不要使用夸张网感和虚假爆款语气。"
  ]
};

const INDUSTRY_QUALITY_GUIDANCE = {
  coffee: [
    "咖啡店文案要写出时间、天气、香气、口感和到店场景。",
    "优先写真实本地小店感：下午路过、下班前、雨后、靠窗、吧台、熟客。",
    "咖啡卖点用具体味觉表达：不苦、奶香、桂花香、冰感、回甘、甜度，而不是只说好喝。",
    "少用“宝藏”“绝绝子”等模板词，避免像统一 AI 种草。"
  ],
  "women-clothing": [
    "服装店文案要写穿着场景、身形感受和搭配用途，不要只堆流行词。",
    "卖点用具体穿法表达：通勤、约会、显精神、好搭、坐下不勒、走路方便。"
  ],
  "kids-clothing": [
    "童装店文案要从家长视角写。",
    "这里的家长视角是理解家长顾虑，不是冒充妈妈发帖。",
    "多写上学、换季、出游、过节这些真实使用场景。",
    "卖点优先写舒服、耐洗、好活动、好搭配、孩子愿意穿、家长早上省心。",
    "不要承诺防感冒、治过敏、绝对安全。",
    "不要写店主自己试穿童装。",
    "不要写“昨天有妈妈来店里说”“自己给娃留了一件”“我家娃”。"
  ]
};

const CONTENT_TYPE_QUALITY_GUIDANCE = {
  coffee: {
    "daily-pick": [
      "今日推荐要给出今天为什么适合这一杯，例如天气、时间、心情或路过场景。",
      "不要只写“今日主推”，要写出老板为什么今天想推荐它。"
    ],
    "new-arrival": [
      "新品上新要写清楚第一口、后味、甜度、适合人群和点单理由。",
      "不要把新品写成大促销，要像店主把新口味介绍给熟客。"
    ],
    campaign: [
      "优惠活动要把规则讲清楚，但语气保持轻，不要制造焦虑。",
      "优惠不要写成夸张倒计时，可写“这几天路过可以顺手试试”。"
    ],
    "store-daily": [
      "店内日常不要强卖产品，可以写吧台、座位、天气、客人常点和一天里的小片段。",
      "让读者觉得这是附近一家真实小店的日常，而不是广告。"
    ]
  },
  "kids-clothing": {
    "new-arrival": [
      "童装新品要写适合什么天气、年龄段、活动量和家长最关心的细节。",
      "不要只写新款好看，要写孩子穿着跑跳、上学、洗晒是否省心。"
    ],
    outfit: [
      "搭配推荐要写一套衣服解决什么早晨搭配问题。",
      "可写上衣、裤子、外套怎么组合，适合幼儿园、周末出门或拍照。"
    ],
    seasonal: [
      "换季推荐要写早晚温差、加减衣方便、内搭外套层次和活动舒适度。",
      "不要写成保健或防病承诺，只写穿搭和体感。"
    ],
    occasion: [
      "节日/场景推荐要写上学、出游、生日、儿童节、走亲戚等具体场景。",
      "强调好看和方便活动并重，不要只写拍照出片。"
    ]
  }
};

const GENERAL_QUALITY_GUIDANCE = [
  "整体不要像普通 AI 文案：少用空泛形容词，多写具体场景、具体感受和老板口吻。",
  "不要使用“全城第一”“必火”“销量暴涨”“闭眼入”“全网爆款”“天花板”。",
  "不要使用“100%不起球”“不褪色”“永久不变形”“最好”“最安全”“全网最低”。",
  "不要编造销量、排名、达人推荐、顾客反馈、地址、地标、库存、功效。",
  "不要编造“卖得好”“很多熟客问”。",
  "不要写“点的人多”“最近很多人点”。",
  "不要编造自己孩子试穿或具体顾客反馈。",
  "不要写“最近好多家长问”“刚送完娃回来”“妈妈来问”。",
  "如果需要真实感，用商品细节和使用场景，不要编出某个顾客、某个孩子或某次探店经历。",
  "没有明确给出的信息不要自己补；如果需要到店信息，用“店里”“附近”“路过”这类保守表达。",
  "不要把“路过可以来坐坐”作为结尾或开头，这句话太空，换成更具体的时间、状态或到店理由。",
  "不要写“扣 1”“一定要扣”“没有关注买不了”这类诱导互动。",
  "不要写拟人化性别敏感表达，例如“她乖乖结果，一年又一年”。",
  "少用“快冲”“家人们”“姐妹们”“YYDS”“yyds”“绝绝子”“封神”“天花板”等网感口头禅，除非用户明确要求。",
  "可以有轻微本地感，但不要虚构具体城市、商圈或地标。"
];

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function isStringArray(value) {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function hasText(value) {
  if (typeof value !== "string") return false;
  return value.trim() !== "";
}

function hasSupplementText(supplements) {
  if (!isPlainObject(supplements)) return false;
  return SUPPLEMENT_KEYS.some((key) => hasText(supplements[key]));
}

function readOptionalNestedString(value, objectKey, fieldKey) {
  if (!isPlainObject(value?.[objectKey])) return undefined;
  const nestedValue = value[objectKey][fieldKey];
  return typeof nestedValue === "string" && nestedValue.trim() !== ""
    ? nestedValue
    : undefined;
}

function normalizeSupplements(supplements) {
  const source = isPlainObject(supplements) ? supplements : {};
  return Object.fromEntries(
    SUPPLEMENT_KEYS.map((key) => [key, typeof source[key] === "string" ? source[key] : ""])
  );
}

function validateTextGenerationInput(inputJson) {
  if (!isPlainObject(inputJson)) return "input_json 必须是一个对象。";
  if (inputJson.imageRecognitionEnabled !== false) {
    return "文案生成阶段不会识别图片，imageRecognitionEnabled 必须是 false。";
  }
  if (!SUPPORTED_INDUSTRY_IDS.includes(inputJson.industryId)) {
    return "行业暂时只支持 coffee、women-clothing、kids-clothing。";
  }
  if (!Object.keys(CHANNEL_LABELS).includes(inputJson.channelId)) {
    return "渠道暂时只支持 moments、rednote、douyin。";
  }
  if (!Object.keys(CONTENT_TYPE_LABELS).includes(inputJson.contentTypeId)) {
    return "内容类型不是当前支持的类型。";
  }
  if (!CONTENT_TYPE_INDUSTRIES[inputJson.contentTypeId].includes(inputJson.industryId)) {
    return "这个内容类型不适用于当前行业。";
  }
  if (!isPlainObject(inputJson.supplements)) return "supplements 必须是一个对象。";
  if (!isStringArray(inputJson.imageAssetIds)) return "imageAssetIds 必须是字符串数组。";
  if (!isPlainObject(inputJson.source)) return "source 必须是一个对象。";
  if (!HISTORY_SOURCES.includes(inputJson.source.type)) {
    return "source.type 不是当前支持的来源。";
  }
  if (inputJson.outputFormat !== "structured_json_v1") {
    return "outputFormat 必须是 structured_json_v1。";
  }
  if (!hasText(inputJson.quickInput) && !hasSupplementText(inputJson.supplements)) {
    return "请至少填写一句话描述或一个补充字段。";
  }
  return null;
}

function normalizeInputJson(inputJson) {
  return {
    ...inputJson,
    quickInput: typeof inputJson.quickInput === "string" ? inputJson.quickInput : "",
    styleId:
      inputJson.channelId === "moments" && !isNonEmptyString(inputJson.styleId)
        ? "natural"
        : inputJson.styleId,
    supplements: normalizeSupplements(inputJson.supplements),
    imageAssetIds: Array.isArray(inputJson.imageAssetIds) ? inputJson.imageAssetIds : []
  };
}

async function createGenerationRecordBase({ inputJson, dataStore }) {
  const merchantProfile = await dataStore.getMerchantProfile();
  return {
    id: `gen_${randomUUID()}`,
    userId: readOptionalNestedString(inputJson, "user", "id") ?? "temp-user",
    storeId: readOptionalNestedString(inputJson, "store", "id") ?? "temp-store",
    storeName:
      readOptionalNestedString(inputJson, "store", "storeName") ??
      merchantProfile?.storeName ??
      "临时小店",
    channel: typeof inputJson?.channelId === "string" ? inputJson.channelId : "unknown",
    industry: typeof inputJson?.industryId === "string" ? inputJson.industryId : "unknown",
    contentType:
      typeof inputJson?.contentTypeId === "string" ? inputJson.contentTypeId : "unknown",
    input_json: clone(inputJson),
    output_json: null,
    status: "pending",
    errorMessage: null,
    createdAt: new Date().toISOString()
  };
}

function buildOutputTemplate(inputJson) {
  const commonLines = [
    "{",
    '  "schemaVersion": "text_generation_output.v1",',
    `  "channelId": "${inputJson.channelId}",`,
    `  "industryId": "${inputJson.industryId}",`,
    `  "contentTypeId": "${inputJson.contentTypeId}",`,
    '  "content": {'
  ];

  if (inputJson.channelId === "moments") {
    return [
      ...commonLines,
      '    "copy": "可直接发布的朋友圈文案",',
      '    "openingOptions": ["备选开头 1", "备选开头 2", "备选开头 3"],',
      '    "imageSuggestions": ["配图建议 1"]',
      "  }",
      "}"
    ].join("\n");
  }

  return [
    ...commonLines,
    '    "titles": ["标题 1", "标题 2", "标题 3"],',
    '    "body": "可直接发布的正文",',
    '    "coverTexts": ["封面文字 1", "封面文字 2", "封面文字 3"],',
    '    "hashtags": ["话题1", "话题2", "话题3", "话题4", "话题5", "话题6", "话题7", "话题8"],',
    '    "imageSuggestions": ["图片建议 1"]',
    "  }",
    "}"
  ].join("\n");
}

function buildQualityGuidance(inputJson) {
  const channelLines = CHANNEL_QUALITY_GUIDANCE[inputJson.channelId] ?? [];
  const industryLines = INDUSTRY_QUALITY_GUIDANCE[inputJson.industryId] ?? [];
  const contentTypeLines =
    CONTENT_TYPE_QUALITY_GUIDANCE[inputJson.industryId]?.[inputJson.contentTypeId] ?? [];

  return [
    "文案质量要求：",
    ...GENERAL_QUALITY_GUIDANCE.map((line) => `- ${line}`),
    "渠道写法：",
    ...channelLines.map((line) => `- ${line}`),
    "行业写法：",
    ...industryLines.map((line) => `- ${line}`),
    "内容类型写法：",
    ...(contentTypeLines.length > 0
      ? contentTypeLines.map((line) => `- ${line}`)
      : ["- 按用户输入和行业语气写，避免模板化表达。"])
  ].join("\n");
}

function buildPrompt(inputJson) {
  const supplementLines = SUPPLEMENT_KEYS.map(
    (key) => `- ${key}: ${inputJson.supplements[key] || "未填写"}`
  ).join("\n");
  const channelRequirement =
    inputJson.channelId === "moments"
      ? [
          "content.copy: 1 条可直接发的朋友圈文案。",
          "content.openingOptions: 正好 3 个备选开头。",
          "content.imageSuggestions: 至少 1 条配图建议。"
        ].join("\n")
      : [
          "content.titles: 正好 3 个标题。",
          "content.body: 1 条正文。",
          "content.coverTexts: 正好 3 个封面文字。",
          "content.hashtags: 8 到 12 个话题标签。",
          "content.imageSuggestions: 至少 1 条图片建议。"
        ].join("\n");

  return [
    "你是本地小店内容助手。请只输出 JSON，不要输出 Markdown。",
    `行业：${INDUSTRY_LABELS[inputJson.industryId]}（${inputJson.industryId}）`,
    `发布渠道：${CHANNEL_LABELS[inputJson.channelId]}（${inputJson.channelId}）`,
    `内容类型：${CONTENT_TYPE_LABELS[inputJson.contentTypeId]}（${inputJson.contentTypeId}）`,
    `朋友圈风格：${STYLE_LABELS[inputJson.styleId] ?? "不适用"}`,
    `一句话描述：${inputJson.quickInput}`,
    "补充字段：",
    supplementLines,
    `素材图片 ID：${inputJson.imageAssetIds.join(", ") || "无"}`,
    "注意：当前文案生成阶段不能识别图片，只能把图片作为发布配图建议来处理。",
    buildQualityGuidance(inputJson),
    "输出 JSON 必须包含 schemaVersion、channelId、industryId、contentTypeId、content。",
    "只允许输出一个 JSON 对象；不要输出 Markdown、代码块、解释、前后缀文字。",
    "必须严格使用下面的 JSON 主结构，字段名不能改：",
    buildOutputTemplate(inputJson),
    "所有字符串字段都必须有内容，数组长度必须符合要求，不要新增图片识别字段。",
    channelRequirement
  ].join("\n");
}

function validateCommonOutput(outputJson, inputJson) {
  if (!isPlainObject(outputJson)) return "模型输出必须是一个对象。";
  if (outputJson.schemaVersion !== "text_generation_output.v1") {
    return "模型输出 schemaVersion 不正确。";
  }
  if (outputJson.channelId !== inputJson.channelId) return "模型输出 channelId 不匹配。";
  if (outputJson.industryId !== inputJson.industryId) return "模型输出 industryId 不匹配。";
  if (outputJson.contentTypeId !== inputJson.contentTypeId) {
    return "模型输出 contentTypeId 不匹配。";
  }
  if (!isPlainObject(outputJson.content)) return "模型输出 content 必须是对象。";
  return null;
}

function validateMomentsOutput(outputJson) {
  const { content } = outputJson;
  if (!isNonEmptyString(content.copy)) return "模型返回的朋友圈文案不能为空。";
  if (!Array.isArray(content.openingOptions) || content.openingOptions.length !== 3) {
    return "模型返回的朋友圈备选开头必须正好 3 个。";
  }
  if (!content.openingOptions.every(isNonEmptyString)) {
    return "模型返回的朋友圈备选开头不能为空。";
  }
  if (!Array.isArray(content.imageSuggestions) || content.imageSuggestions.length < 1) {
    return "模型返回的配图建议至少要有 1 条。";
  }
  if (!content.imageSuggestions.every(isNonEmptyString)) {
    return "模型返回的配图建议不能为空。";
  }
  return null;
}

function validateSocialNoteOutput(outputJson) {
  const { content } = outputJson;
  if (!Array.isArray(content.titles) || content.titles.length !== 3) {
    return "模型返回的标题必须正好 3 个。";
  }
  if (!content.titles.every(isNonEmptyString)) return "模型返回的标题不能为空。";
  if (!isNonEmptyString(content.body)) return "模型返回的正文不能为空。";
  if (!Array.isArray(content.coverTexts) || content.coverTexts.length !== 3) {
    return "模型返回的封面文字必须正好 3 个。";
  }
  if (!content.coverTexts.every(isNonEmptyString)) {
    return "模型返回的封面文字不能为空。";
  }
  if (!Array.isArray(content.hashtags) || content.hashtags.length < 8 || content.hashtags.length > 12) {
    return "模型返回的话题标签必须是 8 到 12 个。";
  }
  if (!content.hashtags.every(isNonEmptyString)) return "模型返回的话题标签不能为空。";
  if (!Array.isArray(content.imageSuggestions) || content.imageSuggestions.length < 1) {
    return "模型返回的图片建议至少要有 1 条。";
  }
  if (!content.imageSuggestions.every(isNonEmptyString)) {
    return "模型返回的图片建议不能为空。";
  }
  return null;
}

function validateOutputJson(outputJson, inputJson) {
  const commonError = validateCommonOutput(outputJson, inputJson);
  if (commonError) return commonError;
  if (inputJson.channelId === "moments") return validateMomentsOutput(outputJson);
  return validateSocialNoteOutput(outputJson);
}

async function saveFailedGeneration({ dataStore, recordBase, errorMessage }) {
  const record = {
    ...recordBase,
    output_json: null,
    status: "failed",
    errorMessage
  };
  await dataStore.saveGeneration(record);
  return record;
}

export async function generateTextContent({ inputJson, dataStore, textModelClient }) {
  const recordBase = await createGenerationRecordBase({ inputJson, dataStore });
  const inputValidationError = validateTextGenerationInput(inputJson);
  if (inputValidationError) {
    await saveFailedGeneration({
      dataStore,
      recordBase,
      errorMessage: inputValidationError
    });
    return {
      ok: false,
      statusCode: 400,
      code: "INVALID_GENERATION_INPUT",
      message: inputValidationError
    };
  }

  const normalizedInputJson = normalizeInputJson(inputJson);
  const prompt = buildPrompt(normalizedInputJson);
  let outputJson;
  try {
    outputJson = await textModelClient.generateText({
      inputJson: normalizedInputJson,
      prompt
    });
  } catch (error) {
    const errorMessage =
      error instanceof Error && error.message === "Text model response is not valid JSON."
        ? "文案模型返回格式不稳定，请重试。"
        : "文案模型调用失败，请稍后重试。";
    await saveFailedGeneration({ dataStore, recordBase, errorMessage });
    return {
      ok: false,
      statusCode: 502,
      code: "TEXT_MODEL_FAILED",
      message: errorMessage
    };
  }

  const outputValidationError = validateOutputJson(outputJson, normalizedInputJson);
  if (outputValidationError) {
    await saveFailedGeneration({
      dataStore,
      recordBase,
      errorMessage: outputValidationError
    });
    return {
      ok: false,
      statusCode: 502,
      code: "INVALID_MODEL_OUTPUT",
      message: outputValidationError
    };
  }

  const record = {
    ...recordBase,
    input_json: clone(normalizedInputJson),
    output_json: clone(outputJson),
    status: "succeeded",
    errorMessage: null,
    model: {
      mode: textModelClient.mode ?? "unknown",
      name: textModelClient.modelName ?? "unknown"
    }
  };
  await dataStore.saveGeneration(record);

  return {
    ok: true,
    statusCode: 201,
    data: {
      generationId: record.id,
      status: record.status,
      output_json: record.output_json
    }
  };
}
