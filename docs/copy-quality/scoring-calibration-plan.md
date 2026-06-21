# AI 与人工评分校准计划

## 目标

用真实模型生成 10-15 条文案，比较 AI 评分器和人工评分的分歧，判断评分器是否真的能识别“像本地老板会发”的好文案。

本计划只校准文案质量，不接图片模型，不做短视频脚本和口播稿。

## 样本范围

建议每轮 12 条，覆盖：

| 行业 | 渠道 | 数量 | 内容类型 |
|------|------|------|----------|
| 咖啡店 | 朋友圈图文 | 2 | 今日推荐、店内日常 |
| 咖啡店 | 小红书图文 | 2 | 新品上新、优惠活动 |
| 咖啡店 | 抖音图文 | 2 | 今日推荐、新品上新 |
| 童装店 | 朋友圈图文 | 2 | 搭配推荐、换季推荐 |
| 童装店 | 小红书图文 | 2 | 新品上新、节日/场景推荐 |
| 童装店 | 抖音图文 | 2 | 换季推荐、搭配推荐 |

## 生成要求

- 走 `POST /api/generations/text`。
- `imageRecognitionEnabled` 必须是 `false`。
- 记录完整 `input_json`、`output_json`、接口状态、结构校验结果。
- 不把真实 API Key 写进任何文档、脚本或聊天记录。
- 每条样本先保留模型原始输出，再做评分，不先人工润色。

## AI 评分步骤

1. 用 `docs/copy-quality/scoring-rubric.md` 的 AI 评分器 Prompt 给每条样本打分。
2. 每条输出 JSON 评分结果。
3. 必须记录：
   - `totalScore`
   - `level`
   - `goodPoints`
   - `problems`
   - `riskFlags`
   - `weakPhrases`
   - `rewriteAdvice`
   - `humanReviewFocus`

## 人工评分步骤

人工评分者先不看 AI 总分，只看：

1. 这条像不像老板自己能发。
2. 有没有“AI 味”。
3. 有没有编造事实或风险表达。
4. 是否符合对应渠道。
5. 是否愿意拿给真实老板做陌拜演示。

人工评分完成后再对照 AI 分数。

## 分歧判定

满足任一条件，记录为评分分歧样本：

- AI 总分与人工总分差距超过 2 分。
- AI 判为“优质”，人工判为“普通”或更低。
- AI 未标记风险，但人工认为存在风险。
- 抖音图文因为短促表达被 AI 误判为“缺少留白”或“非硬广低分”。

## 分歧记录格式

```json
{
  "sampleId": "coffee-rednote-generated-001",
  "industryId": "coffee",
  "channelId": "rednote",
  "contentTypeId": "new-arrival",
  "aiTotalScore": 32,
  "humanTotalScore": 27,
  "difference": 5,
  "disagreementType": "AI 奖励了具体细节，但人工认为缺少店铺调性",
  "humanNotes": [],
  "newRuleCandidate": "",
  "promptFixCandidate": "",
  "scoringFixCandidate": ""
}
```

## 校准输出

每轮校准结束后，至少更新：

- `docs/copy-quality/scoring-rubric.md`：新增稳定分歧规则。
- `docs/copy-quality/sample-library.md`：只沉淀可复用样本模式，不写入完整商家原文。
- `docs/copy-quality/collection-notes.md`：记录渠道差异、评分分歧和下一轮建议。
- `agent_memory/progress.md`：记录本轮校准完成情况。
- `agent_memory/bugs.md`：记录新发现的风险表达或评分盲区。

## 当前待校准重点

- 朋友圈：状态画面开头是否真的降低 AI 味。
- 小红书：克制感官细节是否比堆叠卖点更像真实种草。
- 抖音图文：封面字 + 短促信任是否能被评分器正确识别。
- 风险：网络热词、诱导互动、绝对化承诺、拟人化性别敏感表达是否会被稳定标记。
