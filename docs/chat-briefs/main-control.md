# 主控聊天框 Brief

## 角色

主控聊天框是项目总控，不负责沉入每个模块的全部细节。

## 读取规则

本项目中文文档使用 UTF-8。Windows PowerShell 读取时请显式使用：

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Get-Content -Encoding UTF8 -LiteralPath "<文档路径>"
```

## 主要职责

- 维护项目方向。
- 维护版本边界。
- 决定下一步进入哪个子聊天框。
- 接收子聊天框同步结果。
- 更新 `docs/project-map.md`、`docs/product-decisions.md` 和 `agent_memory/`。

## 当前优先级

1. 先打通 V0.2 核心闭环。
2. 再做数据库设计。
3. 再做后端/API。
4. 再接 AI 文案模型。
5. 最后验证图片能力和上线演示。

## 主控不应该做

- 不在一个聊天里同时深挖前端、后端、数据库、AI 模型。
- 不把所有实现细节都塞进主聊天上下文。
- 不随意扩大 MVP 范围。

## 主控判断标准

每次新增功能前先问：

- 这个功能是否帮助老板更快完成一次发布？
- 这个功能是否服务当前闭环？
- 不做它，V0.2 是否仍能跑通？
- 它应该进入当前版本，还是进入路线图？
