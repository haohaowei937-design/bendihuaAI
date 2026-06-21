# 后端/API 聊天框 Brief

## 负责范围

- 登录和账号。
- 店铺资料接口。
- 素材上传接口。
- 生成记录接口。
- 同行案例接口。
- 投稿审核接口。
- 提示词管理接口。
- 模型调用接口。
- 错误处理和权限边界。

## 读取规则

本项目中文文档使用 UTF-8。Windows PowerShell 读取时请显式使用：

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Get-Content -Encoding UTF8 -LiteralPath "<文档路径>"
```

## 当前状态

前端目前通过 `src/services/api/types.ts` 和 `src/services/api/mockApi.ts` 使用 mock API。后端/API 聊天框的任务是设计并实现真实接口，逐步替换 mock。

2026-06-15 已完成 V0.2 最小后端 API 实现：

- 使用 Node 原生 `http` 模块，后端目录为 `server/`。
- 本地临时数据存储为 `.local-data/api-data.json`，由 `server/dataStore.js` 隔离，后续可替换为数据库。
- 已实现接口：`GET/PUT /api/merchant-profile`、`GET/POST /api/history-items`、`GET /api/inspiration-cases`。
- 当前前端仍默认使用 `mockApi`，下一步可新增或启用 HTTP client 做平滑切换。

2026-06-15 已完成真实“生成内容”接口第一版：

- 新增 `POST /api/generations/text`，跑通 `input_json -> 文案模型 -> output_json 校验 -> generations 保存 -> 结构化返回`。
- 文案模型默认使用 mock，可通过 `TEXT_MODEL_MODE=real`、`TEXT_MODEL_API_KEY`、`TEXT_MODEL_NAME`、`TEXT_MODEL_BASE_URL` 切换到 OpenAI-compatible 文案模型。
- 生成记录保存到 `.local-data/api-data.json` 的 `generations` 数组，包含临时 user/store、行业、渠道、内容类型、`input_json`、`output_json`、状态、错误信息和创建时间。
- 前端 `httpApi` 已新增 `generateTextContent(inputJson)` 方法，生成页按钮已接入并可展示结构化结果。
- 2026-06-16 已补齐保存/复用闭环：前端点击“保存到素材”后通过 `POST /api/history-items` 保存文案历史；`historyItems` 可携带 `generationId`、行业、渠道、内容类型、`input_json`、`output_json`、状态、错误信息和创建时间，素材库可直接读取。
- 2026-06-16 已补齐第一版文案转宣传图草稿闭环：不新增图片生成接口，前端通过现有 `POST /api/history-items` 保存 `type=work` 的宣传图草稿；保存项可携带 `poster_task` 和 `poster_draft`，继续兼容 `.local-data/api-data.json` 的 `historyItems`。

## 近期最小接口

先做 V0.2 需要的接口：

- 获取/保存店铺资料。
- 创建文案生成任务。
- 保存生成结果。
- 保存宣传图/海报草稿历史。
- 获取素材历史。
- 获取今日推荐。
- 获取同行案例。

## API 设计原则

- 前端不直接知道数据库结构。
- API 返回结构化结果，方便前端展示。
- 生成失败要有明确错误码和可重试信息。
- 图片和文案调用成本要可记录。
- 后台接口和商家端接口要分权限。

## 不负责

- 页面视觉。
- 数据库具体索引优化。
- 模型提示词质量。
- 运营话术。
