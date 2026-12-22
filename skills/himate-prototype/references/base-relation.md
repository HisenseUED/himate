# 与 hisense-common-shadcn 的关系

基准为 [hisense-common-shadcn v2.0.1](https://github.com/HisenseUED/hisense-common-shadcn/tree/v2.0.1/skills/hisense-common-shadcn)。版本与完整提交见 [base-version.json](../../../base-version.json)。维护者读取该版本仓库内的 skill 和 references。

## 调用时机

- 两端都没有的新形态，调用基准 skill 完成界面架构需求确认。
- 核对通用规则时，读基准 `references/design.md`、组件清单 `references/components/base-inventory.md`、主题 `references/theme/design-tokens.md` 或相应形态的 patterns。
- 升级或吸收上游变化时，对照锁定版本与目标版本。日常业务调整沿用 [本端参照](patterns.md)。

## 同步边界

[同步脚本](../../../scripts/sync-base.mjs) 直接读取已物化模板。桌面用 `immersive-starter`，移动用 `mobile-starter`。共享代码只通过 `npm run sync:base` 更新。

- 两端同步对话、剧本引擎、沉浸式契约、主题和排版、UI 基础件、hooks、utils、agent-ux 检查脚本。agent-layout 只同步脚本逐项声明的文件。
- 移动另同步 design-scale、宿主预览与含禁用 hover 的 Vite 配置。hover 变体内联于各自入口样式。产品保留工作台样式、跟进建议排版与底部面板遮罩。
- 产品自有覆盖仅移动 `apps/mobile/src/preview/host-preview-layout.tsx`。它使用飞书状态栏原图、HiMate 网页标题和带演示说明的抽屉。桥接协议、键盘、宿主样式均沿用基准。
- 产品新增官方组件来自官方 base-nova registry，单独登记。两端均有 `alert.tsx` 用于专家说明，桌面另有 `button-group.tsx`。基准提供同名文件后重新核对归属。
- 专家、首页、推荐数据、品牌、业务会话、飞书与 Office 预览保留在产品层。文件归属见 [本次核对清单](../../../docs/verification/2026-12-22-base.md)。

## 沿用基准

移动端 402 等比缩放、关闭 hover 与 Tooltip、宿主返回及模拟键盘见基准 [mobile-shell.md](https://github.com/HisenseUED/hisense-common-shadcn/blob/v2.0.1/skills/hisense-common-shadcn/references/patterns/mobile-shell.md)。独立移动 Composer 也沿用该形态，业务入口和专家选择见 [移动 Agent](rules/mobile-agent.md)。选中态、推荐 label、浏览器 provider、文件 asset 与危险按钮由基准提供。

## 产品例外

| 产品规则 | 端 | 原因与依据 |
| --- | --- | --- |
| 首页五类推荐按需展开，溢出收进「更多」 | 桌面 | [工作台首页](rules/desktop-home.md) 的分类与预填需求 |
| 由 renderHome 装配独立工作台首页，默认开启飞书宿主 | 移动 | 共用会话抽屉，工作台与 Agent 分页，见 ADR 0008 |
| 输入面板只显示已安装专家，推荐蒙层按业务条目带入专家 | 移动 | [移动 Agent](rules/mobile-agent.md) 的调度与预填规则 |
| 对话隐藏「以上内容由AI生成」 | 移动 | [移动 Agent](rules/mobile-agent.md) 设计稿 |
| 媒体下载只作演示，文件仍下载原件 | 桌面 | [制品规则](rules/desktop-conversation.md)，移动沿用基准 |
| 首页和专家页保留四个阴影与轮播局部浅色 | 桌面 | 维持工作台卡片、平台工具条与推荐图的视觉层级 |

## 升级基准

1. 记录旧版本截图。在基准仓库 `git fetch --tags`（工作区可在任意分支，脚本只读锁定提交），核对标签、完整 SHA、模板目录及上游变更。
2. 更新版本锁、skill 的版本引用和基准链接，复核脚本的目录、单文件、覆盖与新增清单。优先把能复用的能力交还基准。
3. 先跑 `npm run check:base` 查看漂移，再跑 `npm run sync:base`。逐项审查差异，产品适配写在外壳或产品样式中。旧文件经确认后迁移，脚本不自动删除。
4. 再跑同步确认零更新，执行根 gate，按 [验证规则](verification.md) 对图和走链路。按维护者流程更新决策、变更记录与交接。
