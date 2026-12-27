# 当前项目上下文

更新时间：2026-12-22（Asia/Shanghai）

## 产品

企业 AI 工作台前端 Mock 原型，两个独立应用，各自持有共享层副本，不互相导入：

- 桌面 `apps/desktop-web/`：首页 · 新对话、对话与右侧制品面板、专家目录。预置五个会话（差旅报销制度、会议纪要、项目周报、业务分析、宣传素材）。
- 移动 `apps/mobile/`：宿主预览外壳（飞书工作台示意）、工作台首页、Agent 模式（新对话、对话、全屏制品）、专家列表页。

页面与到达路径见 [产品地图](../../skills/himate-prototype/references/product-map.md)；规则见 [himate-prototype skill](../../skills/himate-prototype/SKILL.md)。所有数据为示例，状态只在内存中，刷新重置。

## 运行

- 桌面 `npm run dev -- --host 127.0.0.1 --port 5173`；移动 `npm run dev:mobile`（5174）。两者当前后台运行。
- Git：默认分支 main，远端为公开仓库 `HisenseUED/himate`（2026-12-17 改写历史后公开，见 ADR 0015；2026-12-18 由 `ysredcity/himate` 转移到 HisenseUED 组织，旧地址自动跳转）。

## 当前基准与验证（2026-12-22）

- 双端已对齐 hisense-common-shadcn v2.0.6（基准默认官方圆角，HiMate 开启可选全圆角 `data-radius="full"`，单行可交互元素胶囊形，导航选中为主色浅底 + 深青绿；此前 v2.0.2 首屏按需加载，入口桌面 376 kB、移动 346 kB），见 [ADR 0016](../decisions/0016-align-hisense-common-shadcn.md)。共享层只用 `npm run sync:base` 更新。根 gate 需要同级基准检出或 HCS_BASE，操作见 [README](../../README.md#基准仓库)。
- 专家、工作台、推荐、飞书与 Office 预览由产品维护。专家市场先展示两条活动，再展示三条专家推荐。运营素材流程见 [himate-banner](../../skills/himate-banner/SKILL.md)。
- 两端门禁、宿主协议测试、92 组双主题对图及桌面与移动交互结果见 [验收记录](../verification/2026-12-22-base.md) 与 [最近交接](handoff.md)。两端构建仍有主包超过 500 kB 提示。

## SIT 桌面端 UIUE 验收（2026-12-12）

- 对照《信鸿工作台_1.4.0_UED文档》V1.3 与桌面 Demo，SIT 部分验收。确认专家模块 5 项问题（中 2、低 3），现场截图和覆盖明细见 Codex 本轮交付的独立 HTML 报告。
- 制品指令停在「授权豆包工作」。等待可直接打开的测试制品会话或已授权测试账号。主页悬停、断点与深色全量覆盖待复验。

## 已知限制与待办

- 双端差异只剩有意不同项，见 [同步台账](../../skills/himate-prototype/references/parity.md)。
- 真机未验证。
- 仓库迁移后 Cloudflare Pages 连接如需使用，仍需在新组织下核对授权。本轮未触及部署。
