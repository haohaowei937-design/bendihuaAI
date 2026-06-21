# 文案样本库

## 使用说明

这里记录咖啡店、童装店文案的"模式样本"，不是收集完整商家原文。

收集时请遵循：

- 不照抄完整商家文案。
- 不记录可识别具体商家的完整原文。
- 重点记录结构、风格、开头、卖点包装、风险和评分。
- 每条样本必须能回答：为什么好，或为什么差。

标签和评分请使用：

- `docs/copy-quality/taxonomy.md`
- `docs/copy-quality/scoring-rubric.md`

## 收集进度

| 日期 | 负责人 | 行业 | 渠道 | 新增好样本 | 新增差样本 | 备注 |
| --- | --- | --- | --- | ---: | ---: | --- |
| 2026-06-17 | 样本收集窗口 | 咖啡店 | 朋友圈/小红书/抖音图文 | 6 | 6 | 首轮样本入库 |
| 2026-06-17 | 样本收集窗口 | 童装店 | 朋友圈/小红书/抖音图文 | 6 | 6 | 首轮样本入库 |

---

## 咖啡店好样本模式

### coffee-moments-good-001：老板日常型 · 时间切入 + 轻提醒

```json
{
  "id": "coffee-moments-good-001",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "store-daily",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["老板日常", "真实使用场景", "轻提醒"],
  "openingTags": ["时间切入"],
  "sellingPointTags": ["时间理由", "空间理由"],
  "riskTags": [],
  "structurePattern": "时间状态 -> 空间画面 -> 产品自然出现 -> 轻轻带过",
  "whyItWorks": "先建立一个时间画面（下午两三点的状态），再把产品放进去，读起来像老板随手发的近况，不像广告。结尾没有'快来'，只有一句状态，留了空间。",
  "abstractedPattern": "用下午/早上/下班后的具体时间状态开头，写一两句店里的光线、声音或动作，再让产品以配角出现，不收促销尾。",
  "scoringNotes": {
    "realMerchantFeel": 5,
    "platformFit": 5,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 5,
    "nonAdvertising": 5,
    "riskControl": 5,
    "readyToPost": 5
  }
}
```

### coffee-moments-good-002：幕后故事型 · 店主观察切入

```json
{
  "id": "coffee-moments-good-002",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "store-daily",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["老板日常", "克制高级", "真实使用场景"],
  "openingTags": ["店主观察切入"],
  "sellingPointTags": ["味觉层次", "时间理由"],
  "riskTags": [],
  "structurePattern": "店主观察 -> 产品准备中的细节 -> 一个具体画面 -> 收在感受里",
  "whyItWorks": "写的是幕后动作（调磨、试温、挑选豆子），但不写成技术科普，而是写成有画面感的日常。让顾客感觉这家店在认真做事，不是在做广告。",
  "abstractedPattern": "写一个发生在吧台/操作台后面的小动作作为开头，用一两个感官细节（声音、温度、颜色）让场景立住，不评价好坏，只呈现状态。",
  "scoringNotes": {
    "realMerchantFeel": 5,
    "platformFit": 4,
    "industryFit": 4,
    "productDetail": 4,
    "tasteAndSpace": 4,
    "nonAdvertising": 5,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### coffee-moments-good-003：限时福利型 · 低门槛 + 不紧迫

```json
{
  "id": "coffee-moments-good-003",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "campaign",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["老板日常", "价格清楚", "轻提醒"],
  "openingTags": ["情绪切入"],
  "sellingPointTags": ["轻社交理由", "价格清楚"],
  "riskTags": [],
  "structurePattern": "今天的一个状态 -> 顺便提一句活动 -> 条件和时间清楚 -> 收尾不催",
  "whyItWorks": "福利信息嵌在日常状态里，不单独做成活动公告。优惠条件具体但不紧迫，不营造稀缺恐慌。读起来是'顺便说一句'而不是'快抢'。",
  "abstractedPattern": "用今天店里发生的一件小事开头，转入活动时用'顺便'的语气，说清楚时间和条件，结尾回到日常状态。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 4,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 4,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### coffee-rednote-good-001：场景开头 + 感官细节 · 克制高级

```json
{
  "id": "coffee-rednote-good-001",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "daily-pick",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["克制高级", "有留白", "真实使用场景"],
  "openingTags": ["时间切入", "场景切入"],
  "sellingPointTags": ["味觉层次", "空间理由"],
  "riskTags": [],
  "structurePattern": "时间+身体信号切入 -> 一两个感官细节（不堆砌） -> 适合谁的说明 -> 行动动词收束",
  "whyItWorks": "开头不写'推荐'或'太好喝'，而是写具体时间点和当时的身体状态。中间不堆风味词（不超过3个），用常见食物打比方。结尾不说'一定要来'，而是给一个行动方向。整个阅读感受像朋友在分享，不是店在推销。",
  "abstractedPattern": "下午/早上几点+做什么的时候+闻到/尝到什么，然后写一两个具体口感（偏酸像橘子水，偏厚有巧克力味），再用'如果你喜欢X口味，可以试试'收尾。",
  "scoringNotes": {
    "realMerchantFeel": 5,
    "platformFit": 5,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 5,
    "nonAdvertising": 5,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### coffee-rednote-good-002：空间锚定 + 情绪留白

```json
{
  "id": "coffee-rednote-good-002",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "store-daily",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["有留白", "生活方式", "个性小店"],
  "openingTags": ["留白切入", "场景切入"],
  "sellingPointTags": ["空间理由", "时间理由"],
  "riskTags": [],
  "structurePattern": "一句有画面但不解释满的话 -> 一个具体位置的感觉 -> 产品细节只写一两处 -> 不收尾",
  "whyItWorks": "开头不给结论，只给画面。不解释'氛围感'，只写窗边第三张桌子的光线和温度。留白让读者自己补完体验。克制到甚至不出现'店'字。",
  "abstractedPattern": "用一句不带评价的画面开头（'窗边第三张桌，下午的阳光斜进来刚好照到杯沿'），中间穿插一两个感官细节，结尾不收。",
  "scoringNotes": {
    "realMerchantFeel": 5,
    "platformFit": 4,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 5,
    "nonAdvertising": 5,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### coffee-rednote-good-003：新品上新 · 产品细节 + 人群适配

```json
{
  "id": "coffee-rednote-good-003",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "new-arrival",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["克制高级", "真实使用场景", "口感细节"],
  "openingTags": ["产品细节切入", "场景切入"],
  "sellingPointTags": ["味觉层次", "新品尝鲜"],
  "riskTags": [],
  "structurePattern": "一个具体产品细节开头 -> 口感的真实描述（不夸张） -> 适合什么口味的人 -> 坐标或到店方式末尾",
  "whyItWorks": "写新品但不堆'全新''升级''惊艳'等空词。用具体口感（偏酸/偏甜/有焦香/清爽）让人可感知，然后告诉读者哪种口味偏好的人会喜欢，替读者省试错成本。",
  "abstractedPattern": "写新品最明显的一个口感特点开头（'这批豆子偏酸，泡出来有橘子水的味道'），再用一两个对比帮助理解，结尾说清楚适合谁。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 5,
    "industryFit": 5,
    "productDetail": 5,
    "tasteAndSpace": 4,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### coffee-douyin-good-001：封面字 + 价格钩子 + 短文案

```json
{
  "id": "coffee-douyin-good-001",
  "industryId": "coffee",
  "channelId": "douyin",
  "contentTypeId": "campaign",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["价格清楚", "活泼表达"],
  "openingTags": ["情绪切入"],
  "sellingPointTags": ["价格清楚", "时间理由"],
  "riskTags": [],
  "structurePattern": "封面大字钩子 -> 第二三张产品/细节图 -> 尾图价格引导 -> 配文短快带emoji",
  "whyItWorks": "抖音图文是滑图消费，封面字必须在1秒内说明'看这个有什么用'。价格钩子+emoji组合在小店场景有效。正文控制在100字内，用换行制造呼吸感，尾部互动引导增加停留。",
  "abstractedPattern": "封面字5-10字含价格利益（'一杯奶茶钱喝一周'），中间2-3张图展示产品和场景，尾图写价格或引导语。正文用emoji开头，卖点分行写，结尾留问句促互动。",
  "scoringNotes": {
    "realMerchantFeel": 3,
    "platformFit": 5,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 3,
    "nonAdvertising": 3,
    "riskControl": 4,
    "readyToPost": 4
  }
}
```

### coffee-douyin-good-002：情绪共鸣 + 场景带入

```json
{
  "id": "coffee-douyin-good-002",
  "industryId": "coffee",
  "channelId": "douyin",
  "contentTypeId": "daily-pick",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["真实使用场景", "活泼表达"],
  "openingTags": ["情绪切入", "时间切入"],
  "sellingPointTags": ["时间理由", "轻社交理由"],
  "riskTags": [],
  "structurePattern": "封面情绪钩子 -> 使用场景图 -> 人群标签+共鸣 -> 行动引导",
  "whyItWorks": "不打纯价格战，而是用打工人/学生党的人群标签建立身份共鸣。场景比产品先出现，让读者先觉得'这就是我'，再看到产品。",
  "abstractedPattern": "封面写情绪钩子（'早八续命水'），配文开头点人群+痛点（早八/熬夜/下午犯困），第二句转入产品，尾句互动或引导。",
  "scoringNotes": {
    "realMerchantFeel": 3,
    "platformFit": 5,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 3,
    "nonAdvertising": 4,
    "riskControl": 4,
    "readyToPost": 4
  }
}
```

---

## 咖啡店差样本模式

### coffee-moments-bad-001：空泛邀请 · 没有任何店铺信息

```json
{
  "id": "coffee-moments-bad-001",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "daily-pick",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["模板化", "空泛邀请", "AI味"],
  "problem": "用'路过可以来坐坐'作为结尾，没有具体情绪、产品细节或店铺调性。换任何店名都能用。读者看完不知道这家店有什么不同。",
  "rewriteDirection": "改成更具体的画面收束，例如写一句当时店里的光线、声音或咖啡味，不要泛泛邀请。即使不写促销，也要让人记住一个画面。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 2,
    "nonAdvertising": 3,
    "riskControl": 4,
    "readyToPost": 2
  }
}
```

### coffee-moments-bad-002：过度热情 + 网红腔

```json
{
  "id": "coffee-moments-bad-002",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "campaign",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["过度热情", "网红腔", "空泛邀请"],
  "problem": "太多感叹号、'姐妹们冲冲冲''家人们必入'等网红腔放在朋友圈背景下非常违和。朋友圈是熟人社交场，老板身份发这种文案像微商，不像实体店。",
  "rewriteDirection": "去掉所有感叹号，把'冲冲冲'改成一句具体状态。朋友圈里的'快冲'显得急，不如'这个周末有空的话'自然。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 2,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 3,
    "readyToPost": 1
  }
}
```

### coffee-moments-bad-003：纯产品刷屏 · 没有人物和情绪

```json
{
  "id": "coffee-moments-bad-003",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "new-arrival",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["硬广", "缺少产品细节", "没有店铺调性"],
  "problem": "只有产品图+价格+活动信息，没有情绪、场景或店铺个性。看完不知道老板是什么样的人，不知道这家店和其他咖啡店有什么不同。",
  "rewriteDirection": "加一句今天店里的状态或一个具体的画面，先用场景暖场再提产品。朋友圈不是商品目录。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 2,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 4,
    "readyToPost": 1
  }
}
```

### coffee-rednote-bad-001：风味堆砌 + AI味

```json
{
  "id": "coffee-rednote-bad-001",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "new-arrival",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["AI味", "缺少产品细节", "模板化"],
  "problem": "堆砌4-5个以上风味词（佛手柑余韵、麝香葡萄酸质、花茶余韵），普通消费者喝不出来反而产生落差。同时整体结构是'产地-工艺-风味-推荐'的标准参数罗列，没有场景和情绪，像产品说明书不像种草。",
  "rewriteDirection": "风味词不超过3个，用常见食物打比方（偏酸像橘子水，偏厚有巧克力味）。加入一个具体画面（'下午三点推门闻到烤焦糖的味'）让文案有温度，不只有参数。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 3,
    "industryFit": 3,
    "productDetail": 3,
    "tasteAndSpace": 2,
    "nonAdvertising": 3,
    "riskControl": 4,
    "readyToPost": 2
  }
}
```

### coffee-rednote-bad-002：伪松弛感 · 用力过猛

```json
{
  "id": "coffee-rednote-bad-002",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "store-daily",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["AI味", "模板化", "没有店铺调性"],
  "problem": "刻意强调'松弛''慢生活''逃离城市'但缺少真实场景支撑。真正的松弛感不用力，用力的松弛感像模板。'这大概就是理想中的慢生活吧'这类句子放在任何一家咖啡店都成立。",
  "rewriteDirection": "去掉'松弛''慢生活'等抽象词，改成具体画面（'窗边风吹进来，翻了翻书，一抬头发现咖啡还没凉'）。不解释氛围，只呈现画面。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 3,
    "industryFit": 2,
    "productDetail": 2,
    "tasteAndSpace": 1,
    "nonAdvertising": 3,
    "riskControl": 4,
    "readyToPost": 2
  }
}
```

### coffee-rednote-bad-003：伪装探店

```json
{
  "id": "coffee-rednote-bad-003",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "daily-pick",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["伪装探店", "虚构本地感"],
  "problem": "明明是店主或店员发的内容，却用'路过发现的''老板很帅''藏在巷子里不仔细看都找不到'等顾客视角写，被读者识破后信任崩塌。小红书用户对伪装探店非常敏感。",
  "rewriteDirection": "如果是店主发，就正常用店主视角（'今天开店前做了一杯'）。如果想用'发现'的感觉，可以写产品本身（'这批豆子烘得刚好'），不是编造一个顾客故事。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 2,
    "tasteAndSpace": 2,
    "nonAdvertising": 1,
    "riskControl": 1,
    "readyToPost": 1
  }
}
```

### coffee-douyin-bad-001：封面字骗点击 + 内容无关

```json
{
  "id": "coffee-douyin-bad-001",
  "industryId": "coffee",
  "channelId": "douyin",
  "contentTypeId": "campaign",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["硬广", "空泛邀请"],
  "problem": "封面字写'9.9元喝到饱'但图文内实际价格和条件不符，或者首图放了网图/过度精修图但实际店内差距大。抖音图文用户被骗点击后不会转化，还会产生负面印象。",
  "rewriteDirection": "封面字和内容必须一致。价格、产品、场景都要真实可兑现。不做标题党，靠真实内容吸引精准顾客。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 1,
    "readyToPost": 1
  }
}
```

### coffee-douyin-bad-002：纯搬运硬广 · 没有抖音感

```json
{
  "id": "coffee-douyin-bad-002",
  "industryId": "coffee",
  "channelId": "douyin",
  "contentTypeId": "daily-pick",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["硬广", "模板化", "没有店铺调性"],
  "problem": "直接把朋友圈长文或产品说明书复制到抖音图文，正文太长没有换行，没有封面字设计，没有互动钩子。抖音用户快速划过时看不到任何吸引点。",
  "rewriteDirection": "图文最短路径：封面字5-10字抓眼球，正文控制在100-150字，每段不超过2行，尾部留互动钩子。不要大段文字，不要没有视觉重点。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 1,
    "industryFit": 2,
    "productDetail": 2,
    "tasteAndSpace": 2,
    "nonAdvertising": 2,
    "riskControl": 4,
    "readyToPost": 2
  }
}
```

---

## 童装店好样本模式

### kids-moments-good-001：妈妈情怀 · 以妈妈之心做宝宝之物

```json
{
  "id": "kids-moments-good-001",
  "industryId": "kids-clothing",
  "channelId": "moments",
  "contentTypeId": "new-arrival",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["老板日常", "省心", "温柔表达"],
  "openingTags": ["情绪切入", "店主观察切入"],
  "sellingPointTags": ["耐用实用", "年龄段明确"],
  "riskTags": [],
  "structurePattern": "选品时的妈妈心态 -> 一个具体功能点 -> 适合什么年龄/场景 -> 轻提醒",
  "whyItWorks": "以店主/妈妈身份出发，先建立信任再展示产品。选品理由具体（不是'质量好'，而是'这个面料洗了很多次不起球'），让人感觉店主真的在为孩子考虑。结尾不催买。",
  "abstractedPattern": "写选品时的一个具体考量（扣子好扣/面料洗了不硬/孩子活动方便），附上一个年龄段和场景说明，用'如果也'而不是'快来买'收束。",
  "scoringNotes": {
    "realMerchantFeel": 5,
    "platformFit": 4,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 4,
    "nonAdvertising": 5,
    "riskControl": 5,
    "readyToPost": 5
  }
}
```

### kids-moments-good-002：搭配干货 · 上学省心场景

```json
{
  "id": "kids-moments-good-002",
  "industryId": "kids-clothing",
  "channelId": "moments",
  "contentTypeId": "outfit",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["老板日常", "省心", "搭配建议", "活泼表达"],
  "openingTags": ["顾客困扰切入", "场景切入"],
  "sellingPointTags": ["上学省心", "活动方便", "年龄段明确"],
  "riskTags": [],
  "structurePattern": "一个上学日场景 -> 搭配困扰 -> 一套方案 -> 活动方便/好穿脱说明",
  "whyItWorks": "切中宝妈'早上不知道给孩子穿什么'的真实痛点。方案中用年龄段和舒适度信息帮家长缩小选择范围。强调穿脱方便和活动自由，不是只讲好看。",
  "abstractedPattern": "先用一个早晨场景开头，点出困扰（来不及搭配/孩子自己不会穿脱），再给一套具体搭配方案（上衣+裤子+鞋子），说明适合什么年龄段的活动场景。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 4,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 3,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### kids-moments-good-003：换季提醒 · 省心提前备

```json
{
  "id": "kids-moments-good-003",
  "industryId": "kids-clothing",
  "channelId": "moments",
  "contentTypeId": "seasonal",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["老板日常", "省心", "真实使用场景"],
  "openingTags": ["天气切入", "顾客困扰切入"],
  "sellingPointTags": ["换季应对", "年龄段明确"],
  "riskTags": [],
  "structurePattern": "天气变化观察 -> 妈妈容易忽略的事 -> 提前准备的方案 -> 场景匹配",
  "whyItWorks": "换季文案不写'清仓''特价'，而是写家长真实关心的'早晚温差''穿脱方便'。把产品放在'提前准备好就不用急'的逻辑里，降低了推销感。",
  "abstractedPattern": "用气温变化或天气预报开头，点出家长换季时的一个具体困扰（'早上穿少了冷，穿多了中午热'），再给一个加减衣方案，说明适合什么年龄段。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 4,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 3,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### kids-rednote-good-001：宝妈视角 · 场景化种草

```json
{
  "id": "kids-rednote-good-001",
  "industryId": "kids-clothing",
  "channelId": "rednote",
  "contentTypeId": "new-arrival",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["真实使用场景", "省心", "温柔表达"],
  "openingTags": ["场景切入", "顾客困扰切入"],
  "sellingPointTags": ["年龄段明确", "场景明确", "耐用实用"],
  "riskTags": [],
  "structurePattern": "宝妈视角开头 + 具体困扰 -> 产品作为解决方案 -> 使用感受（面料/版型/安全） -> 适合场景 + 互动引导",
  "whyItWorks": "第一人称宝妈视角建立了天然信任感。开头不先说产品，先说一个所有宝妈都遇到过的困扰（'换尿布扣子太多'），让读者先觉得'对，我就是这样'，再自然引出方案。",
  "abstractedPattern": "用'我家宝宝XX个月，最头疼的问题就是……'开头，说一个具体场景（换尿布/出门前/午睡起来），写产品怎么解决这个困扰，收尾用'姐妹们你们家宝宝……？'促互动。",
  "scoringNotes": {
    "realMerchantFeel": 5,
    "platformFit": 5,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 4,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### kids-rednote-good-002：换季穿搭指南 · 年龄段清晰

```json
{
  "id": "kids-rednote-good-002",
  "industryId": "kids-clothing",
  "channelId": "rednote",
  "contentTypeId": "seasonal",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["搭配建议", "省心", "活泼表达"],
  "openingTags": ["天气切入", "顾客困扰切入"],
  "sellingPointTags": ["换季应对", "年龄段明确", "场景明确"],
  "riskTags": [],
  "structurePattern": "换季场景 -> 年龄段细分 -> 按场景多套方案 -> 面料/功能说明 -> 互动",
  "whyItWorks": "不笼统说'换季上新'，而是按年龄段分场景搭配。宝妈只需要按自己孩子年龄对号入座，节省了选择时间。每套方案都写了适合什么场景（上学/出游/居家），帮助判断。",
  "abstractedPattern": "开头点换季+年龄段（'0-3岁宝宝换季怎么穿'），分几个Look（出场景/上衣+下装/搭配理由），每个look写适合什么温度、什么场景。注意要写面料特点。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 5,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 3,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### kids-rednote-good-003：节日/场景穿搭 · 出片+实用性

```json
{
  "id": "kids-rednote-good-003",
  "industryId": "kids-clothing",
  "channelId": "rednote",
  "contentTypeId": "occasion",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["搭配建议", "真实使用场景", "活泼表达"],
  "openingTags": ["场景切入", "情绪切入"],
  "sellingPointTags": ["场景明确", "年龄段明确"],
  "riskTags": [],
  "structurePattern": "节日/活动场景 -> 拍照效果 -> 衣服功能细节 -> 活动自由度 -> 互动投票",
  "whyItWorks": "节日穿搭文案兼顾'出片'和'活动方便'两个妈妈都关心的点。不只写好看，还写跑跳、穿脱、换洗等细节，让阅读者觉得'这条不仅好看，还实用'。",
  "abstractedPattern": "先写节日/活动场景（'过年走亲戚''幼儿园毕业典礼''国庆出游'），再给2-3个穿搭方案，每个方案写两句话：一句说好看在哪，一句说活动方便在哪。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 5,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 3,
    "nonAdvertising": 4,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

### kids-douyin-good-001：封面痛点 + 短促文案 + 福利

```json
{
  "id": "kids-douyin-good-001",
  "industryId": "kids-clothing",
  "channelId": "douyin",
  "contentTypeId": "new-arrival",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["省心", "活泼表达"],
  "openingTags": ["情绪切入"],
  "sellingPointTags": ["年龄段明确", "耐用实用"],
  "riskTags": [],
  "structurePattern": "封面大字痛点 -> 产品图/细节图 -> 搭配场景图 -> 价格福利尾图",
  "whyItWorks": "抖音图文是滑图购物，首图决定点击。封面大字直接点出宝妈痛点（'别再给孩子穿XX'），3-4张图依次展示产品、细节和价格，文字简短带emoji。正文用一两句话说清核心卖点，尾部引导点击购物车。",
  "abstractedPattern": "封面字6-12字含痛点（'宝宝夏天穿什么不闷汗'），第二三张展示产品细节和场景，尾图写价格/福利。配文第一行带emoji写情绪，中间一两句核心卖点，尾行引导。",
  "scoringNotes": {
    "realMerchantFeel": 3,
    "platformFit": 5,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 3,
    "nonAdvertising": 3,
    "riskControl": 4,
    "readyToPost": 4
  }
}
```

### kids-douyin-good-002：应季穿搭合集

```json
{
  "id": "kids-douyin-good-002",
  "industryId": "kids-clothing",
  "channelId": "douyin",
  "contentTypeId": "outfit",
  "quality": "good",
  "sourceType": "observed-pattern",
  "styleTags": ["搭配建议", "省心", "活泼表达"],
  "openingTags": ["天气切入"],
  "sellingPointTags": ["换季应对", "年龄段明确", "场景明确"],
  "riskTags": [],
  "structurePattern": "封面合集字 -> 多套穿搭分别展示 -> 每套简短说明 -> 引导评论选",
  "whyItWorks": "合集型比单品更容易产生停留和互动。宝妈进入选款页面可以直接看到多个方案，不用再进店逛。每套搭配写一句话（适合什么天气/场景）就够，不用长篇。",
  "abstractedPattern": "封面写'XX套宝宝XX穿搭不重样'，每张图一套方案，配文每套一行（'Look 1：上学穿，耐脏好活动'），结尾留互动钩子（'你们最喜欢第几套？'）。",
  "scoringNotes": {
    "realMerchantFeel": 3,
    "platformFit": 5,
    "industryFit": 4,
    "productDetail": 3,
    "tasteAndSpace": 3,
    "nonAdvertising": 3,
    "riskControl": 4,
    "readyToPost": 4
  }
}
```

---

## 童装店差样本模式

### kids-moments-bad-001：纯硬刷屏 · 没有信任感

```json
{
  "id": "kids-moments-bad-001",
  "industryId": "kids-clothing",
  "channelId": "moments",
  "contentTypeId": "new-arrival",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["硬广", "模板化", "缺少产品细节"],
  "problem": "每天多条纯产品+价格刷屏，没有搭配建议、育儿内容或店主日常。朋友圈里的宝妈好友容易屏蔽。没有温度就没有信任，没有信任就不会买。",
  "rewriteDirection": "减少纯产品条数，穿插穿搭建议、妈妈种草、店内试穿感受和日常。3:4:3法则：30%人设+40%产品+30%互动。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 4,
    "readyToPost": 1
  }
}
```

### kids-moments-bad-002：虚假承诺 + 绝对化用语

```json
{
  "id": "kids-moments-bad-002",
  "industryId": "kids-clothing",
  "channelId": "moments",
  "contentTypeId": "new-arrival",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["夸张承诺"],
  "problem": "使用'最好''最安全''100%不起球''不褪色''全网最低'等绝对化用语。童装面料受批次影响，100%不起球不褪色无法保证，被投诉的话可能涉及广告法违规。",
  "rewriteDirection": "具体化+留余地：'这款面料我们试了几次，洗了也没怎么起球'比'100%不起球'更可信也有法律保障。价格写'本店优惠价'不写'全网最低'。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 1,
    "readyToPost": 1
  }
}
```

### kids-rednote-bad-001：编造顾客反馈

```json
{
  "id": "kids-rednote-bad-001",
  "industryId": "kids-clothing",
  "channelId": "rednote",
  "contentTypeId": "new-arrival",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["编造顾客反馈", "硬广"],
  "problem": "'很多妈妈来问''宝妈们都说''顾客试了都喜欢'等虚构的群体性反馈经不起推敲。小红书用户对假内容敏感，一旦被质疑信任崩塌。",
  "rewriteDirection": "可以写自己的感受（'我选这款是因为……'），可以写具体选品细节（'这个面料反复洗了几次还是软的'），但不要编造'很多人说'。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 2,
    "tasteAndSpace": 2,
    "nonAdvertising": 1,
    "riskControl": 1,
    "readyToPost": 1
  }
}
```

### kids-rednote-bad-002：AI味 · 没有真实感

```json
{
  "id": "kids-rednote-bad-002",
  "industryId": "kids-clothing",
  "channelId": "rednote",
  "contentTypeId": "seasonal",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["AI味", "模板化", "缺少产品细节"],
  "problem": "结构完整但读起来像模板：开头'换季啦'，中间'这款衣服采用优质面料，柔软亲肤'，结尾'宝妈们快来选购吧'。没有具体面料细节、没有个人使用经历、没有店铺调性。任何童装店都可以用。",
  "rewriteDirection": "加入一个具体的场景细节（'上次自己孩子穿着在小区跑了一下午，回来洗了也没变形'），面料不要只写'优质''柔软'，写具体触感（'摸起来像云朵一样软，但洗了几次还是那样'）。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 2,
    "nonAdvertising": 2,
    "riskControl": 4,
    "readyToPost": 1
  }
}
```

### kids-rednote-bad-003：功效承诺

```json
{
  "id": "kids-rednote-bad-003",
  "industryId": "kids-clothing",
  "channelId": "rednote",
  "contentTypeId": "seasonal",
  "quality": "risk",
  "sourceType": "observed-pattern",
  "badTags": ["功效承诺", "夸张承诺"],
  "problem": "文案暗示或明示童装具有防感冒、治过敏、防蚊虫、绝对安全等功效性承诺。童装是纺织品不是医疗器械，功效承诺不仅违规，还容易被举报。",
  "rewriteDirection": "写面料功能性要说清楚（'这个面料是A类标准，适合婴幼儿直接接触皮肤'），但不能暗示穿了不感冒不过敏。不写'绝对安全'，可以写'通过了XX安全检测'。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 2,
    "nonAdvertising": 2,
    "riskControl": 1,
    "readyToPost": 1
  }
}
```

### kids-douyin-bad-001：封面字与实物不符

```json
{
  "id": "kids-douyin-bad-001",
  "industryId": "kids-clothing",
  "channelId": "douyin",
  "contentTypeId": "new-arrival",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["虚构本地感", "硬广"],
  "problem": "封面字写'全棉A类''专柜同款'但实物并非全棉或没有A类认证；或展示的颜色/款式与实际发货不一致。抖音用户拿到实物不符会退货差评。",
  "rewriteDirection": "封面字和实物必须一致。面料成分、安全类别、颜色款式都要如实标注。可以写'手感接近全棉''适合日常穿着'，但不要写不属实的信息。",
  "scoringNotes": {
    "realMerchantFeel": 1,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 1,
    "readyToPost": 1
  }
}
```

### kids-douyin-bad-002：诱导互动违规

```json
{
  "id": "kids-douyin-bad-002",
  "industryId": "kids-clothing",
  "channelId": "douyin",
  "contentTypeId": "campaign",
  "quality": "bad",
  "sourceType": "observed-pattern",
  "badTags": ["过度热情", "硬广"],
  "problem": "'一定要扣666报名才能领福利''没有关注买不了''不打已拍不给运费险'等诱导互动话术，平台已明令禁止。小店用这种话术还显得急于推销，不真诚。",
  "rewriteDirection": "合理引导：'喜欢的朋友点个关注''评论区告诉我你们喜欢哪一套'。把售后权益（运费险、退换货）作为服务标配写清楚，不跟互动绑定。",
  "scoringNotes": {
    "realMerchantFeel": 2,
    "platformFit": 2,
    "industryFit": 2,
    "productDetail": 1,
    "tasteAndSpace": 1,
    "nonAdvertising": 1,
    "riskControl": 2,
    "readyToPost": 1
  }
}
```

---

## 高频踩坑句

已知需要警惕：

- "路过可以来坐坐"：空泛邀请，缺少具体情绪、产品细节或店铺调性。
- "全城第一""必火""销量暴涨""闭眼入"：夸张承诺。
- "很多顾客都说""妈妈们都在问"：容易编造顾客反馈。
- "我路过发现""老板说"：如果是商家自己发，容易变成伪顾客探店。
- "YYDS""绝绝子""天花板""封神"：滥用网络热词，同质化严重，小红书已标记为低质信号。
- "100%不起球""不褪色""永久不变形"：绝对化承诺，广告法风险。
- "最好""最安全""全网最低"：绝对化用语，广告法违规高风险。
- "一定要扣XX""没有关注买不了"：诱导互动，平台严查的违规话术。
- "防感冒""治过敏""绝对安全"（童装）：功效承诺，纺织品不能宣传医疗效果。
- "她乖乖结果，一年又一年"（拟人化性别标签）：可能被解读为物化女性，引发争议。

## 评分分歧样本

用于记录 AI 和人工评分差距超过 2 分的样本。

```json
{
  "sampleId": "",
  "aiTotalScore": 0,
  "humanTotalScore": 0,
  "differenceReason": "",
  "newRuleCandidate": ""
}
```
