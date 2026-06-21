# 样本收集任务说明

## 任务目标

另一个聊天框负责收集和整理咖啡店、童装店的文案样本模式，不负责修改生成接口。

它的主要任务是：

- 收集可学习的好文案模式。
- 收集应该避免的差文案模式。
- 标注标签。
- 按评分器做初步评分。
- 把发现反馈到项目文档，方便 AI 文案窗口和主控同步看到。

## 必读文件

开始前按 UTF-8 读取：

- `C:\Users\weiji\Documents\bendihuaAI\docs\project-map.md`
- `C:\Users\weiji\Documents\bendihuaAI\docs\chat-briefs\ai-models.md`
- `C:\Users\weiji\Documents\bendihuaAI\docs\copy-quality\taxonomy.md`
- `C:\Users\weiji\Documents\bendihuaAI\docs\copy-quality\scoring-rubric.md`
- `C:\Users\weiji\Documents\bendihuaAI\agent_memory\context.md`
- `C:\Users\weiji\Documents\bendihuaAI\agent_memory\progress.md`
- `C:\Users\weiji\Documents\bendihuaAI\agent_memory\bugs.md`

## 收集范围

行业：

- 咖啡店。
- 童装店。

渠道：

- 朋友圈图文。
- 小红书图文。
- 抖音图文。

内容类型：

咖啡店：

- 今日推荐。
- 新品上新。
- 优惠活动。
- 店内日常。

童装店：

- 新品上新。
- 搭配推荐。
- 换季推荐。
- 节日/场景推荐。

## 收集要求

- 不照抄完整商家文案。
- 不保存可识别具体商家的完整原文。
- 可以记录抽象模式、结构、风格、开头方式、卖点表达方式。
- 如果引用片段，只能短摘并用于分析，不作为产品文案。
- 每个样本必须标注好坏原因，不要只堆素材。

## 样本输出格式

每个样本整理成：

```json
{
  "id": "coffee-rednote-good-001",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "new-arrival",
  "quality": "good",
  "sourcePlatform": "小红书",
  "sourceNote": "只记录模式，不保留完整原文",
  "styleTags": ["克制高级", "有留白"],
  "openingTags": ["时间切入", "场景切入"],
  "sellingPointTags": ["味觉层次"],
  "riskTags": [],
  "structurePattern": "场景 -> 感受 -> 产品细节 -> 轻提醒",
  "whyItWorks": "先建立下午咖啡场景，再让产品自然出现，没有急着卖。",
  "abstractedPattern": "用一个有画面但不解释满的下午场景开头，再写一两个口感细节。",
  "scoringNotes": {
    "realMerchantFeel": 4,
    "platformFit": 4,
    "industryFit": 5,
    "productDetail": 4,
    "tasteAndSpace": 5,
    "nonAdvertising": 5,
    "riskControl": 5,
    "readyToPost": 4
  }
}
```

差样本整理成：

```json
{
  "id": "coffee-moments-bad-001",
  "industryId": "coffee",
  "channelId": "moments",
  "contentTypeId": "daily-pick",
  "quality": "bad",
  "badTags": ["模板化", "空泛邀请", "AI味"],
  "problem": "用“路过可以来坐坐”作为结尾，没有具体情绪、产品细节或店铺调性。",
  "rewriteDirection": "改成更具体的状态，或者用更有留白的收束，不要泛泛邀请。"
}
```

## 需要沉淀的文件

本轮建议新增或更新：

- `docs/copy-quality/sample-library.md`：样本模式库。
- `docs/copy-quality/collection-notes.md`：收集过程、平台观察、阶段结论。
- `agent_memory/progress.md`：记录本轮完成了哪些样本、覆盖哪些行业和渠道。
- `agent_memory/bugs.md`：记录发现的高频风险表达和后续注意事项。

## 反馈格式

完成后请用以下格式向主控和 AI 文案窗口反馈：

```text
## 模块

文案样本收集窗口

## 本轮完成

- ...

## 样本覆盖

- 咖啡店：...
- 童装店：...

## 发现的好文案模式

- ...

## 发现的差文案模式

- ...

## 高频风险表达

- ...

## 对评分器的反馈

- 哪些维度好用。
- 哪些维度需要调整。
- AI 和人工可能产生分歧的点。

## 已更新文件

- ...

## 建议 AI 文案窗口下一步

- ...
```

## 限制

- 不改 `POST /api/generations/text`。
- 不接图片模型。
- 不做短视频脚本和口播稿。
- 不新增前端功能。
- 不把真实 API Key 写入任何文件。
- 不把具体商家的完整文案照搬进项目。

