# 项目上下文

## 项目定位

- 当前项目方向：面向广东揭阳本地实体店老板的内容生产助手。
- 核心不是“AI 工具”，而是“本地商家行业内容模板工具”：老板选择行业、上传图片或输入产品信息，即可生成朋友圈、小红书、抖音、海报、短视频脚本等可直接发布的内容。
- 目标用户包括咖啡店、绵绵冰/甜品店、小吃/炸串店、蛋糕店、花店、饮品店、服装店、童装店等个体户门店。

## 当前重要约束

- 默认使用中文沟通与维护记忆文件。
- 产品与运营方案要避免互联网黑话，必须贴近三线城市普通小老板的理解方式。
- MVP 优先服务揭阳本地商家，预算低，一个人可开发。
- 暂不把陪跑、起号、代运营作为 MVP 核心，但可放入未来路线图。

## 前端骨架技术决策

- 2026-06-14 已初始化前端项目：React + TypeScript + Vite。
- 前端分为商家端和管理员后台两套路由布局。
- 商家端首页三入口：`今天发什么`、`生成内容`、`图片变好看`。
- 第一版内容渠道只做 `朋友圈图文`、`小红书图文`、`抖音图文`；不做短视频脚本和口播稿。
- 第一版重点行业提示词：咖啡店、服装店；服装店细分女装、童装。
- API 层通过 `ApiClient` 接口隔离，已保留 `mockApi` 并新增同形 `httpApi`；默认仍用 mock，可通过 `VITE_API_MODE=http` 切换到真实 HTTP 后端。
- 图片模块统一入口为 `图片变好看`，内部区分 `快速做图` 与 `AI 美化图片`；实际优先级需等模型与模板效果测试后判断。

## 后端 API 技术决策

- 2026-06-15 已实现 V0.2 最小 HTTP API，使用 Node 原生 `http` 模块，暂不引入 Express、登录、权限、AI 模型或完整后台 CRUD。
- 后端目录为 `server/`，当前只覆盖 `mockApi` 的 5 个方法：店铺资料读取/保存、历史记录读取/保存、同行案例列表。
- 本地临时存储使用 `.local-data/api-data.json`，通过 `server/dataStore.js` 隔离；后续切换数据库时优先替换数据层，不让前端直接感知数据库表结构。
- API 统一返回 `{ ok: true, data }`；错误返回 `{ ok: false, error: { code, message } }`，方便后续前端 HTTP client 解包。
- 2026-06-15 前端已实现 `src/services/api/httpApi.ts`，对应 `GET/PUT /api/merchant-profile`、`GET/POST /api/history-items`、`GET /api/inspiration-cases`；默认后端地址为 `http://127.0.0.1:8787`，可用 `VITE_API_BASE_URL` 覆盖。
- 2026-06-15 已新增真实“生成内容”接口 `POST /api/generations/text`：接收已确认的 `input_json`，组装行业 + 渠道 + 内容类型提示词，调用可替换文案模型，校验 `output_json`，保存 `generations` 记录，并按统一 API envelope 返回结构化结果。
- 文案模型默认使用 mock；真实模型通过 `TEXT_MODEL_MODE=real`、`TEXT_MODEL_API_KEY`、`TEXT_MODEL_NAME`、`TEXT_MODEL_BASE_URL` 切换。当前 real 模式按 OpenAI-compatible `/chat/completions` 形态预留，尚未用真实 key 验证。
- 前端 `ApiClient` / `httpApi` / `mockApi` 已新增 `generateTextContent(inputJson)`；`ContentGeneratorPage` 的“生成图文”按钮已接入该方法，并按朋友圈/小红书/抖音图文结构展示 `output_json`。
- 2026-06-16 V0.2 闭环补齐：`HistoryItem` 保持旧摘要字段兼容，同时可选携带 `generationId`、行业、渠道、内容类型、`input_json`、`output_json`、状态和错误信息；生成记录仍写入 `generations`，用户点击“保存到素材”后再把可复用文案写入 `historyItems`。
- 2026-06-16 店铺资料页已接入 `getMerchantProfile/saveMerchantProfile`；今天推荐页会读取已保存行业，默认仍以咖啡店兜底。
- 2026-06-16 素材库已从 `listHistoryItems()` 读取真实历史，并对文案素材展示再次生成、换平台、做成宣传图、复制文案入口。
- 2026-06-16 图片/海报闭环第一版已完成：文案结果页和素材库会创建 `poster_image_task.v1` 带入图片功能页，图片页用模板生成宣传图草稿，支持勾选店名、地址、电话、微信/二维码占位、产品名、价格、活动信息，并可保存为 `work` 类型素材再次打开复用。
- 2026-06-16 宣传图草稿不新增后端生成接口，继续通过 `POST /api/history-items` 保存到 `.local-data/api-data.json` 的 `historyItems`；`work` 类型历史项可携带 `poster_task` 和 `poster_draft`。

## 已确认产品原则

- 正式产品要优先减少老板的决策疲劳，默认给“今天适合发什么”的答案，而不是先给大量设置项。
- `今天发什么` 是核心入口，应由规则、后台运营、历史记录逐步演进为本地小店内容推荐引擎。
- `套用同行生成我的版本` 是核心差异化能力，同行灵感库不能只展示案例。
- 生成结果页必须有下一步推荐循环：复制、转海报/宣传图、换平台、保存素材、再生成一版。
- 素材库的目标是复用，不是复杂文件管理；历史内容应能再次生成、换平台、转海报、复制、下载。
- 文案转宣传图第一版先走模板草稿，不接真实图片模型，不把图片生成混进文案生成接口；文案阶段 `imageRecognitionEnabled=false` 继续保持。
- 后台内容质量决定产品价值：行业提示词、同行案例、图片模板、本地场景规则和投稿审核是长期壁垒。
- 详细产品决策文档位于 `docs/product-decisions.md`。

## 多聊天框协作模式

- 当前聊天框作为项目主控聊天框，负责方向、版本边界、状态同步和下一步拆分。
- 子聊天框按模块拆分：前端、后端/API、数据库、AI 能力、测试/上线。
- 统一入口文件：`docs/project-map.md`。
- 子聊天启动 brief 位于 `docs/chat-briefs/`。
- 协作记忆位于 `agent_memory/coordination.md`。
- 后续当用户要深入某个功能时，主控聊天框应推荐进入对应子聊天框，而不是把所有细节继续塞进主控上下文。

## 记忆初始化说明

- 2026-06-12 检查发现项目根目录缺少 `agent_memory/`。
- `C:\Users\weiji\.codex\templates\agent_memory` 当前不存在，无法按模板原样创建；本次按最小可用结构创建 `context.md`、`progress.md`、`bugs.md` 与 `archive/`。
