# 当前项目上下文

更新时间：2026-12-17（Asia/Shanghai）

## 产品

企业 AI 工作台前端 Mock 原型，两个独立应用，不共享源码：

- 桌面 `apps/desktop-web/`：首页 · 新对话、对话与右侧制品面板、专家目录。预置五个会话（差旅报销制度、会议纪要、项目周报、业务分析、宣传素材）。
- 移动 `apps/mobile/`：宿主预览外壳（飞书工作台示意）、工作台首页、Agent 模式（新对话、对话、全屏制品）、专家列表页。

页面与到达路径见 [产品地图](../../skills/himate-prototype/references/product-map.md)；规则见 [himate-prototype skill](../../skills/himate-prototype/SKILL.md)。所有数据为示例，状态只在内存中，刷新重置。

## 运行

- 桌面 `npm run dev -- --host 127.0.0.1 --port 5173`；移动 `npm run dev:mobile`（5174）。两者当前后台运行。
- Git：默认分支 main，远端为公开仓库 `HisenseUED/himate`（2026-12-17 改写历史后公开，见 ADR 0015；2026-12-18 由 `ysredcity/himate` 转移到 HisenseUED 组织，旧地址自动跳转）。

## 当前任务

运营素材制作见 [himate-banner](../../skills/himate-banner/SKILL.md)，独立于应用运行，交付到背景图、文案和模拟预览为止。

「AI 办公场景征集」采用浅绿微调版背景。专家市场双端轮播先展示两条运营活动，再展示三条专家推荐。活动未配置跳转，文案在两端 expert-data.ts，背景位于各端 public/generated-banners。

已整理移动端产出物的宿主预览截图，涵盖文件、在线制品、媒体和浏览器更多菜单。

双端飞书制品按格式使用蓝色图标。移动端链接与飞书顶栏标题和文件类统一为 16px Medium，左对齐，刷新与外开位于右侧更多菜单。会议纪要、项目周报和区域业务分析预置对话覆盖各格式。

双端飞书电子表格和多维表格显示只读工作表，演示文稿显示可切页的幻灯片预览。移动端在全屏单面板中使用底部缩略图。

移动端修复从左侧列表切换对话时正文沿用上一条会话的问题。

移动端抽屉按当前页面高亮，进入专家页时取消原对话的高亮。

移动专家市场人事推荐已同步桌面深色配色，差旅与经营分析保留浅色配色。配色与验收规则见 [himate-prototype skill](../../skills/himate-prototype/SKILL.md)。

himate-prototype skill、文档重整与移动端同步均已完成（[方案](../plans/2026-12-12-himate-prototype-skill.md)、[核对](../plans/2026-12-12-restructure-review.md)）。待维护者决定：[公开前检查](../plans/2026-12-12-public-release-check.md) P1–P5。

## 最近验证（2026-12-12）

- 根 `npm run gate` 通过，两端构建仍提示主包超过 500 kB。
- 治理检查已包含上下文检查，通过（入口约 7KB）。

## SIT 桌面端 UIUE 验收（2026-12-12）

- 对照《信鸿工作台_1.4.0_UED文档》V1.3 与桌面 Demo，SIT 部分验收。确认专家模块 5 项问题（中 2、低 3），现场截图和覆盖明细见 Codex 本轮交付的独立 HTML 报告。
- 制品指令停在「授权豆包工作」。等待可直接打开的测试制品会话或已授权测试账号。主页悬停、断点与深色全量覆盖待复验。

## 桌面专家推荐背景（2026-12-14）

- 人事推荐新增本地深青 WebP 配图与浅色文字和分页，桌面窄工作区保留渐变保护。移动端在提交 `ea3d118` 同步了该配图与配色。

## Git 同步（2026-12-14）

- 人事推荐改动与此前五个本地提交纳入同一轮同步。提交前根 npm run gate 通过。

## 已知限制与待办

- 双端差异只剩有意不同项，见 [同步台账](../../skills/himate-prototype/references/parity.md)。
- 真机未验证。
