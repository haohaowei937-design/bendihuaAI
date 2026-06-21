# AI 能力聊天框 Brief

## 负责范围

- 文案模型接入。
- 图片模型接入。
- 提示词结构。
- 成本控制。
- 失败兜底。
- 生成质量评估。

## 读取规则

本项目中文文档使用 UTF-8。Windows PowerShell 读取时请显式使用：

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Get-Content -Encoding UTF8 -LiteralPath "<文档路径>"
```

## 当前产品约束

- 第一版文案生成不做图片识别。
- 上传图片主要用于发布配图和后续图片生成。
- 只有进入图片能力时才调用图片模型。
- 第一版内容渠道只做朋友圈、小红书、抖音图文。
- 小红书和抖音图文可共用结构，但行业提示词不同。

## 近期优先级

1. 先接文案生成。
2. 再接结构化输出。
3. 再做提示词后台配置。
4. 再验证图片模型。

2026-06-16 状态：后端已实现 `POST /api/generations/text` 闭环，当前默认使用 mock 文案模型，并校验结构化 `output_json`；生成记录会保存完整 `input_json/output_json/status/errorMessage/createdAt`，用户保存后素材库可复用。真实文案模型已用 DeepSeek `deepseek-v4-flash` 完成 3 个小样本验证：咖啡店/朋友圈图文、咖啡店/小红书图文、女装店/小红书图文均 HTTP 201、`status=succeeded`，且 `imageRecognitionEnabled=false`。

2026-06-16 图片/海报状态：第一版只做文案转宣传图模板草稿，不调用真实图片模型。`poster_image_task.v1` 独立承接文案结果、门店展示字段和参考图信息，并在 `imageModel` 字段保留后续独立接入点；文案生成阶段仍保持 `imageRecognitionEnabled=false`。

## 真实文案模型验证记录

- 配置方式：`TEXT_MODEL_MODE=real`、`TEXT_MODEL_BASE_URL=https://api.deepseek.com`、`TEXT_MODEL_NAME=deepseek-v4-flash`、`TEXT_MODEL_API_KEY` 使用本机环境变量，不写入代码或文档。
- 验证接口：`POST /api/generations/text`。
- 验证时间：2026-06-16。
- 验证结论：真实模型返回可被现有 JSON 解析和结构校验通过；3 个小样本均保存 `generations` 成功记录。
- 注意事项：本次只验证文案模型，不验证图片生成、图片理解、短视频脚本和口播稿；后续仍需做批量稳定性、成本、限流和文案质量评估。
- Windows 注意：PowerShell 内联中文可能变成乱码；真实验证应使用 UTF-8 文件或显式 UTF-8 请求。

## 短视频脚本 / 口播稿补测

- 验证时间：2026-06-16。
- 用户判断：短视频脚本和口播稿不涉及图片，可先验证文本模型能力。
- 当前后端状态：`POST /api/generations/text` 只支持图文内容类型；传入 `contentTypeId=short-video-script` 会返回 HTTP 400 `INVALID_GENERATION_INPUT`，说明产品链路尚未开放。
- 模型直测结果：直接调用 DeepSeek `deepseek-v4-flash` 可生成结构化 JSON：
  - 30 秒短视频脚本：`short_video_script_output.v1`，包含 `hook/scenes/cta/shootingTips`。
  - 45 秒口播稿：`oral_script_output.v1`，包含 `opening/script/pauseTips/titleOptions`。
- 下一步建议：若要接入产品，需要新增内容类型、提示词模板、输出 schema、后端校验、前端结果展示和素材库保存复用；不需要接图片模型。

## 文案输出结构

朋友圈：

- 文案 1 条。
- 备选开头 3 个。
- 配图建议。

小红书/抖音图文：

- 标题 3 个。
- 正文 1 条。
- 封面文字 3 个。
- 话题标签 8-12 个。
- 图片建议。

## 咖啡店 / 童装店提示词优化记录

- 验证时间：2026-06-17。
- 优化范围：咖啡店（今日推荐、新品上新、优惠活动、店内日常）、童装店（新品上新、搭配推荐、换季推荐、节日/场景推荐）；渠道覆盖朋友圈图文、小红书图文、抖音图文。
- 调研结论：本地商家图文不应像硬广，应把商品放进真实生活场景里。咖啡店强调时间、天气、香气、口感、靠窗/吧台/路过等到店场景；童装店强调家长省心、上学、换季、出游、过节、舒服耐洗和孩子活动方便。
- 渠道策略：
  - 朋友圈：像老板本人发近况，短、自然、有画面感；备选开头不是标题，要像一句随手说的话。
  - 小红书：像店主认真写的真实推荐，默认店主/店员视角，不伪装顾客探店；按场景/困扰 -> 产品细节 -> 适合谁 -> 轻量到店提醒组织。
  - 抖音图文：优先考虑封面第一眼和滑图顺序；`coverTexts` 要短，适合放在封面或图片角落。
- 事实边界：禁止“全城第一”“必火”“销量暴涨”“闭眼入”“全网爆款”“天花板”；禁止伪装顾客探店；禁止编造销量、排名、达人推荐、顾客反馈、地址地标、店主孩子试穿、妈妈来问、自己给娃留一件等未经输入提供的情节。
- 模型参数：真实模型请求温度已从 `0.7` 降为 `0.25`，优先提升事实边界遵守和输出稳定性。
- 验证结果：优化后通过后端 `POST /api/generations/text` 跑通咖啡店/朋友圈、咖啡店/小红书、童装店/朋友圈、童装店/小红书 4 个真实模型小样本；均 HTTP 201、`status=succeeded`、`imageRecognitionEnabled=false`，结构化 JSON 校验通过。
- 风险：只完成小样本质量验证，尚未做批量 A/B 和真实老板反馈；后续批测仍要人工扫是否偶发伪真实表达。

## 提示词工程库

- 2026-06-19 已新增 `docs/prompt-engineering/`，用于沉淀外部文案专家协作的提示词资产。
- 第一版范围：小红书图文、抖音图文；咖啡店、童装店。
- 固定风格层 8 类：自然日常分享、促销活动、种草、文艺高级、场景化宣传、个性小店、出单宣传、客户故事。
- 每个平台 × 行业 × 发布类型 × 风格，至少预留 3 套提示词坑位，后续由外部专家填写。
- 关键文件：
  - `docs/prompt-engineering/README.md`
  - `docs/prompt-engineering/style-library.md`
  - `docs/prompt-engineering/expert-fill-template.md`
  - `docs/prompt-engineering/rednote-coffee.md`
  - `docs/prompt-engineering/rednote-kids-clothing.md`
  - `docs/prompt-engineering/douyin-coffee.md`
  - `docs/prompt-engineering/douyin-kids-clothing.md`
  - `docs/prompt-engineering/risk-rules.md`
- 当前只建立专家填写框架，尚未把这些提示词模块接入 `POST /api/generations/text`。

## 图片能力路线

先验证：

- 活动海报。
- 产品宣传图。
- 菜单/套餐图。
- 今日推荐图。
- 产品图换背景。
- 门店漫画风。
- 探店封面。
- 手绘标记。

当前已完成最小闭环：

- 文案结果可转成 `poster_image_task.v1`。
- 图片功能页可用模板生成宣传图草稿。
- 草稿可保存为作品素材并再次打开复用。
- 暂不接真实图片模型，不把图片生成混入文案接口。

暂缓：

- 真人模特试穿。
- 复杂换装。
- 完整图片设计软件。
