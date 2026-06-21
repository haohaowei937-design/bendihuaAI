# 数据库聊天框 Brief

## 负责范围

- 数据库表结构。
- 字段设计。
- 关系设计。
- 迁移方案。
- 种子数据。
- 数据保留和删除策略。

## 读取规则

本项目中文文档使用 UTF-8。Windows PowerShell 读取时请显式使用：

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Get-Content -Encoding UTF8 -LiteralPath "<文档路径>"
```

## 当前要支持的业务对象

- 用户。
- 店铺。
- 行业。
- 内容类型。
- 发布渠道。
- 提示词。
- 图片模板。
- 同行案例。
- 老板投稿。
- 上传素材。
- 生成记录。
- 生成结果。
- 今日推荐/内容计划。

## 近期最小数据目标

V0.2 只需要先支持：

- 店铺资料保存：已用 `.local-data/api-data.json` 的 `merchantProfile` 支持。
- 行业记忆：已由店铺资料页保存，今天推荐页读取。
- 生成记录保存：已用 `generations` 保存完整 `input_json/output_json/status/errorMessage/createdAt`。
- 素材库历史：已用 `historyItems` 保存素材/历史摘要，并可携带完整生成输入输出。
- 同行案例读取：已用 `inspirationCases` 支持 published 列表。
- 提示词配置。

当前暂不切 SQLite/PostgreSQL；后续替换点是 `server/dataStore.js`。

## 设计原则

- 不一次性设计过重。
- 先服务当前闭环。
- 所有生成记录都要能追溯：谁生成、用什么行业/渠道/内容类型、输入是什么、输出是什么。
- 图片文件不要直接塞数据库，数据库只存文件地址和元数据。

## 需要产出

- ERD 或表结构说明。
- 每张表的用途。
- 每张表的关键字段。
- 当前版本需要的查询。
- 后续扩展点。
