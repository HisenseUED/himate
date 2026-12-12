# 当前项目上下文

更新时间：2026-12-12（Asia/Shanghai）

## 产品

企业 AI 工作台前端 Mock 原型，两个独立应用，不共享源码：

- 桌面 `apps/desktop-web/`：首页 · 新对话、对话与右侧制品面板、专家目录。预置五个会话（差旅报销制度、会议纪要、项目周报、业务分析、宣传素材）。
- 移动 `apps/mobile/`：宿主预览外壳（飞书工作台示意）、工作台首页、Agent 模式（新对话、对话、全屏制品）、专家列表页。

页面与到达路径见 [产品地图](../../skills/himate-prototype/references/product-map.md)；规则见 [himate-prototype skill](../../skills/himate-prototype/SKILL.md)。所有数据为示例，状态只在内存中，刷新重置。

## 运行

- 桌面 `npm run dev -- --host 127.0.0.1 --port 5173`；移动 `npm run dev:mobile`（5174）。两者当前后台运行。
- Git：默认分支 main，远端为私有仓库 `ysredcity/himate`，计划在 skill 完成后改为公开。

## 当前任务

himate-prototype skill、文档重整与移动端同步均已完成（[方案](../plans/2026-12-12-himate-prototype-skill.md)、[核对](../plans/2026-12-12-restructure-review.md)）。待维护者决定：[公开前检查](../plans/2026-12-12-public-release-check.md) P1–P5；工作区尚未提交。

## 最近验证（2026-12-12）

- 根 `npm run gate` 通过，两端构建仍提示主包超过 500 kB。
- 治理检查已包含上下文检查，通过（入口约 7KB）。

## 已知限制与待办

- 双端差异只剩有意不同项，见 [同步台账](../../skills/himate-prototype/references/parity.md)。
- 真机未验证。
