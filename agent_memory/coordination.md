# 多聊天框协作记忆

更新时间：2026-06-15

## 协作模式

- 当前聊天框作为主控聊天框。
- 子聊天框按模块拆分：前端、后端/API、数据库、AI 能力、测试/上线。
- 子聊天框只保留自己模块上下文，避免单个聊天过长。
- 所有子聊天框启动前先读 `docs/project-map.md` 和对应 `docs/chat-briefs/*.md`。
- 子聊天框阶段完成后，把结果同步回 `docs/project-map.md`、对应 brief 或 `agent_memory/`，再回主控聊天框确认下一步。

## 统一入口

- 项目地图：`docs/project-map.md`
- 产品决策：`docs/product-decisions.md`
- 子聊天 brief：`docs/chat-briefs/`

## Windows 中文读取规则

- 本项目中文文档默认使用 UTF-8。
- Windows PowerShell 工具输出有时会按系统默认编码或控制台编码解读，导致中文乱码。
- 子聊天框读取项目文档时应优先使用：

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Get-Content -Encoding UTF8 -LiteralPath "<文档路径>"
```

- 如果已经看到乱码，不要基于乱码内容下结论，应重新用显式 UTF-8 读取。

## 主控判断

当用户要深入某个功能时，主控聊天框应判断它属于哪个模块，并建议用户进入对应子聊天框。

例子：

- 页面交互、移动端、按钮流程 -> 前端聊天框。
- 登录、保存、上传、生成接口 -> 后端/API 聊天框。
- 表结构、字段、关系 -> 数据库聊天框。
- 文案模型、图片模型、提示词、成本 -> AI 能力聊天框。
- 部署、本地运行、陌拜演示 -> 测试/上线聊天框。
