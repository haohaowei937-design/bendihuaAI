export type HomeEntryId = "today" | "content" | "images";
export type ChannelId = "moments" | "rednote" | "douyin";
export type IndustryId = "coffee" | "women-clothing" | "kids-clothing";
export type ImageToolGroupId = "quick-layout" | "ai-enhance";

export type HomeEntryPoint = {
  id: HomeEntryId;
  title: string;
  description: string;
  path: string;
};

export type Channel = {
  id: ChannelId;
  name: string;
  description: string;
};

export type SupportedIndustry = {
  id: IndustryId;
  name: string;
  category: "coffee" | "clothing";
  tone: string;
};

export type ContentType = {
  id: string;
  name: string;
  industryIds: IndustryId[];
};

export type ImageTool = {
  id: string;
  name: string;
  description: string;
  modelMode: "template" | "image-model";
};

export type ImageToolGroup = {
  id: ImageToolGroupId;
  name: string;
  description: string;
  tools: ImageTool[];
};

export type PromptKeyInput = {
  industryId: IndustryId;
  channelId: ChannelId;
  contentTypeId: string;
};

export const HOME_ENTRY_POINTS: HomeEntryPoint[] = [
  {
    id: "today",
    title: "今天发什么",
    description: "按行业推荐今日内容类型、同行案例和可套用灵感。",
    path: "/today"
  },
  {
    id: "content",
    title: "生成内容",
    description: "先选朋友圈、小红书或抖音图文，再输入一句话生成。",
    path: "/content"
  },
  {
    id: "images",
    title: "图片变好看",
    description: "快速做宣传图，也能逐步处理照片精修。",
    path: "/images"
  }
];

export const CHANNELS: Channel[] = [
  {
    id: "moments",
    name: "朋友圈图文",
    description: "短、自然、像老板自己发。"
  },
  {
    id: "rednote",
    name: "小红书图文",
    description: "标题、正文、封面文字、话题标签。"
  },
  {
    id: "douyin",
    name: "抖音图文",
    description: "与小红书接近，但会按行业调整表达。"
  }
];

export const SUPPORT_INDUSTRIES: SupportedIndustry[] = [
  {
    id: "coffee",
    name: "咖啡店",
    category: "coffee",
    tone: "松弛、质感、适合下午茶和店内日常"
  },
  {
    id: "women-clothing",
    name: "女装店",
    category: "clothing",
    tone: "显瘦、气质、通勤、约会、日常搭配"
  },
  {
    id: "kids-clothing",
    name: "童装店",
    category: "clothing",
    tone: "舒服、耐洗、上学、出游、妈妈视角"
  }
];

export const CONTENT_TYPES: ContentType[] = [
  {
    id: "daily-pick",
    name: "今日推荐",
    industryIds: ["coffee"]
  },
  {
    id: "new-arrival",
    name: "新品上新",
    industryIds: ["coffee", "women-clothing", "kids-clothing"]
  },
  {
    id: "campaign",
    name: "优惠活动",
    industryIds: ["coffee"]
  },
  {
    id: "store-daily",
    name: "店内日常",
    industryIds: ["coffee"]
  },
  {
    id: "customer-story",
    name: "顾客故事",
    industryIds: ["coffee"]
  },
  {
    id: "outfit",
    name: "搭配推荐",
    industryIds: ["women-clothing", "kids-clothing"]
  },
  {
    id: "clearance",
    name: "特价/清仓",
    industryIds: ["women-clothing", "kids-clothing"]
  },
  {
    id: "seasonal",
    name: "换季推荐",
    industryIds: ["women-clothing", "kids-clothing"]
  },
  {
    id: "occasion",
    name: "节日/场景推荐",
    industryIds: ["women-clothing", "kids-clothing"]
  }
];

export const MOMENTS_STYLES = [
  { id: "natural", name: "自然日常" },
  { id: "promo", name: "促销" },
  { id: "seeding", name: "种草" },
  { id: "editorial", name: "文艺" },
  { id: "playful", name: "搞笑" }
] as const;

export const IMAGE_TOOL_GROUPS: ImageToolGroup[] = [
  {
    id: "quick-layout",
    name: "快速做图",
    description: "先用模板快速排版，日常活动和上新都能马上出草稿。",
    tools: [
      {
        id: "campaign-poster",
        name: "活动海报",
        description: "活动主题、价格、门店信息按模板勾选展示。",
        modelMode: "template"
      },
      {
        id: "product-promo",
        name: "产品宣传图",
        description: "上传产品图，生成适合朋友圈的宣传图片。",
        modelMode: "template"
      },
      {
        id: "menu-board",
        name: "菜单/套餐图",
        description: "多个产品、名称和价格排成菜单式宣传图。",
        modelMode: "template"
      },
      {
        id: "daily-pick",
        name: "今日推荐图",
        description: "把今日主推产品做成轻量推荐图。",
        modelMode: "template"
      }
    ]
  },
  {
    id: "ai-enhance",
    name: "照片精修",
    description: "后续用于产品图、门店图和封面图的进一步美化。",
    tools: [
      {
        id: "background-refresh",
        name: "产品图换背景",
        description: "保留产品主体，换成更适合宣传的背景。",
        modelMode: "image-model"
      },
      {
        id: "store-comic",
        name: "门店漫画风",
        description: "陌拜现场可拍门头生成漫画/插画风店面图。",
        modelMode: "image-model"
      },
      {
        id: "cover-card",
        name: "探店封面",
        description: "把门店或产品图做成图文封面。",
        modelMode: "image-model"
      },
      {
        id: "handdrawn-mark",
        name: "手绘标记",
        description: "给产品图加卖点箭头、圈注和手绘强调。",
        modelMode: "image-model"
      }
    ]
  }
];

export function getPromptKey(input: PromptKeyInput): string {
  return `${input.industryId}.${input.channelId}.${input.contentTypeId}`;
}

export function listContentTypesForIndustry(industryId: IndustryId): ContentType[] {
  return CONTENT_TYPES.filter((contentType) =>
    contentType.industryIds.includes(industryId)
  );
}
