# 当前项目上下文

- 更新时间：2026-11-09（Asia/Shanghai）
- 状态：移动端阶段性完成；桌面端专项开发中（本轮：左侧导航收起改为图标栏）。
- 当前分支：`main`，与 `feat/home-agents-figma` 及两者远端同步（2026-11-12 第七次提交：已安装说明文案、桌面人事 / 项目推进专家长描述；此前 `21908e9`）。注意：桌面 `expert-data.ts` 已改长描述，移动端副本尚未同步。`.genie` 与 `.ued-tmp/` 已忽略。
- 截至 2026-11-08 22:50 的逐轮完整记录已归档到 [archive/context-2026-11-08](../archive/context-2026-11-08/current.md)，需要追溯细节时再读。

## 当前产品

HiMate 是员工智能工作台的前端 Mock Demo，无后端、鉴权、持久化，状态刷新即重置。

### 桌面端 `apps/desktop-web/`（下一阶段重点）

- 左侧导航：展开 240px / 收起 52px 图标栏（默认图标栏）。已置顶、对话各一个图标，悬停在右侧弹出对话列表窗口；<660px 或开启产物且 <980px 退为抽屉。规则见设计契约「对话与产物」。
- 首页：新对话入口、分类推荐、报表 / 应用 / 智能体 / 课程 / 资讯区块；「我的智能体」按 Figma 5027:181735（标题右侧三个分段平台入口 + 八张白底卡片，悬停柔和阴影）。
- 对话：四类任务剧本（L3 每步含过程说明 `detail`）、多轮对话、L1/L2/L3 执行过程、产物面板与图片查看器（物化的 pangea-design-ai 沉浸式模板）。
- 专家目录（侧栏 graduation-cap 入口）：市场 / 我的专家 / 已安装三个 Tab，15 条示例（4 条个人发布）。10 位可召唤且可安装，5 位仅「进入」不可安装；个人安装上限 20 位，另有 2 位企业默认（不计额、不可删除），初始已安装 5 位。名单内按本地关键词自动匹配，手动指定优先。Composer 专家菜单只列已安装专家，底部「查看更多专家」打开目录。规则在 `expert-rules.ts`，有 6 项 Node 测试。见 ADR 0005、0006。
- 专家推荐 Banner（`expert-recommendation-banner.tsx`）：180px，3 张主题背景 WebP（生成说明 `docs/reference/expert-banner-generation.md`），5 秒自动轮播、分页长条、悬停出现的左右翻页按钮。

### 移动端 `apps/mobile/`

402px 基准的工作台首页（宿主预览壳 + iframe），Agent 模式新对话 / 对话页（独立 MobileComposer：推荐分类、「+」面板内的图片上传演示与「专家」列表、语音演示；专家数据为桌面副本），宿主 header 负责返回与明暗切换，飞书 Tab 栏分层且只在首页显示；全局无悬停样式与 Tooltip（2026-11-08）。2026-11-10 新增专家列表页（抽屉入口、三 Tab、Banner、搜索、详情安装、召唤），专家数据 / 规则 / 测试为桌面副本。2026-11-11 起整体以 402 宽为基准等比缩放（rem + 构建时 px 换算，ADR 0012）。宿主壳有模拟键盘（ADR 0013）。决策见 ADR 0004、0007–0013，规则见 [设计契约](../DESIGN.md)「独立移动端首页」与「移动端 Agent 模式」。

## 工程与运行

- 根 npm workspace（`apps/*`），唯一 lockfile；React 19 / TypeScript / Vite 8 / Tailwind v4 / shadcn + Base UI / lucide-react。两应用不互相导入源码。
- 桌面：`npm run dev -- --host 127.0.0.1 --port 5173 --strictPort` → http://127.0.0.1:5173/ （2026-11-09 已启动运行）。
- 移动：5174 被 HR-Portal 的 AskHR 占用，使用 `npm run dev:mobile -- --port 5175` → http://127.0.0.1:5175/ （宿主）、`?preview=web`（纯网页）。22:50 在运行。
- 交付前运行根 `npm run gate`（治理 → 桌面 lint / 专家测试 / 剧本 / Token / 类型 / 构建 → 移动 gate）。

## 最近验证

| 检查 | 日期 | 结果 |
| --- | --- | --- |
| 根 `npm run gate` | 2026-11-09 | 见 handoff（双端主包均超 500 kB，构建提示保留） |
| 桌面图标栏 / 对话悬停窗口浏览器实测（Playwright，1280 / 700 / 659px，浅色 + 深色） | 2026-11-09 | 通过 |
| `git diff --check` | 2026-11-08 | 通过 |
| 桌面专家页 / Banner 浏览器视觉复测 | 2026-11-07～08 | **大部分未完成**（当时 CUA getTab 超时），仅 755px 下 Banner 布局做过检查 |
| 移动端浏览器链路（320/375/402px） | 2026-11-08 | 通过，见归档记录 |

## 限制

- 所有业务、数字、专家、资讯均为示例；无模型、企业系统、附件解析、支付或宿主平台接入。
- 依赖审计：2026-10-23 报告 7 项高危，此后未重新审计。
- 未做真机、软键盘与辅助技术全面测试。

## 下一步（桌面）

见 [最近交接](handoff.md)。

## 桌面预览启动（2026-12-09）

运行 `npm run dev -- --host 127.0.0.1 --port 5173`，桌面Vite服务已启动；HTTP请求返回HiMate企业AI工作台HTML，地址 http://127.0.0.1:5173/ ，已请求在Codex打开预览。本轮未改产品代码；gate及浏览器交互检查未运行。

## 桌面制品卡片与预览栏（2026-12-09）

panel-containers.tsx移除文件栏左图标，panel-data.ts文档格式为Markdown、周报日期去掉演示前缀；conversation-flow.tsx助手制品卡片288px并限制容器宽、禁止换行，file-preview / image右侧独立下载，在线browser / 搜索无下载。新artifact-download.ts共用原文档下载逻辑，按钮z20避免触发z10预览层。仅改桌面；Mock事实不变，未提交推送。

验证：本轮npm run gate通过（治理、6项专家测试、双端lint / 剧本 / Token / 类型 / 构建），git diff --check通过，5173 HTTP200；Node模拟DOM验证下载文件名、正文与click通过。原双端大包提示保留。当前无浏览器控制工具，实际页面布局 / 点击下载 / 在线类型视觉复测未运行。

## 桌面文档阅读区扩展（2026-12-09）

panel-containers.tsx隐藏文件格式文字，预览正文去掉外部padding / 卡片圆角 / 边框 / 阴影 / max-width，内部16px（sm24px）阅读边距、上下24px；conversation-flow.tsx两个制品下载入口改icon-sm（28px），用共用Tooltip显示“下载”，覆盖层级与在线类型规则保持。未改移动源码，未提交推送。

验证：本轮根npm run gate最终通过（首次Tooltip条件放置导致类型错误，已修正后重跑通过），包含6项专家测试与双端检查构建；5173 HTTP200、git diff --check通过，双端既有大包警告保留。当前无浏览器控制工具，实际宽度与Tooltip悬停视觉未运行。

## 制品分类（2026-12-09）

桌面对话的在线制品使用蓝色地球图标和单行标题，在右侧浏览器容器显示本地页面及域名，支持后退、前进和刷新。文件制品使用 File 图标，第二行只显示大小，右侧按钮下载原文件。Markdown 直接渲染，DOCX、PPTX 和 XLSX 示例使用原文件导出的 PDF 预览。鼠标点击后卡片回到默认样式，键盘保留焦点提示。 周报会话提供 Markdown、PPTX 和项目空间入口。根 npm run gate 通过，Chrome 923×803 实测浏览器导航、PPTX 预览入口及下载、Markdown 预览。在线页面仍为本地示例。

## 桌面制品面板导航（2026-12-09）

桌面右侧 Tab 宽度范围调整为 144–256px，在线和文件分别复用制品卡片的蓝色 Globe 和 File 图标。系统链接保留浏览器导航，飞书文档显示本地示例页头，Markdown 保留文件名和下载栏，其他文件直接预览。容器导航图标按钮悬停显示名称。 从系统页面打开飞书示例时单开制品 Tab，保留原浏览历史。根 npm run gate 与 git diff --check 通过。Chrome 923×803 验证 Tab 图标、导航 Tooltip、飞书页头、PPTX 和 Markdown 工具栏。

## 桌面制品导航与图标（2026-12-09）

飞书示例使用静态文档页头，包含标题路径、权限、修改日期与分享和编辑等示意控件，按面板宽度显示。飞书卡片和 Tab 均为蓝色 FileText，系统链接为蓝色 Globe，本地文件为 File。卡片图标底色使用对应的浅蓝或中性色。浏览器导航将刷新和在浏览器打开置于地址框右侧，外开使用 SquareArrowOutUpRight。 根 npm run gate 与 git diff --check 通过，Chrome 923×803 验证了飞书卡片和 Tab 图标、静态页头、导航按钮位置及 Tooltip。

## 制品 Tab 横向滚动（2026-12-09）

右侧制品 Tab 保留 144–256px 宽度范围，超出可用宽度时横向滚动。自动在打开、切换、关闭制品或面板尺寸变化时把当前 Tab 完整滚入视野。 Chrome 923×803 验证多 Tab 溢出时新打开的末尾 Tab 完整可见，重新选中靠前 Tab 时反向滚动。npm run gate 与 git diff --check 通过。

2026-12-09：制品 Tab 固定为 238px。Chrome 923×803 验证首尾 Tab 均为 238px，自动横向滚动后完整可见。npm run gate 与 git diff --check 通过。

2026-12-09：制品 Tab 的横向滚动条贴着底部分隔线，仅在鼠标悬停 Tab 栏时显示。Chromium 和 WebKit 使用 3px 滚动条，Firefox 使用原生细滚动条。 Chrome 923×803 验证悬停显隐、3px 高度、底部对齐与当前 Tab 自动滚动。npm run gate 与 git diff --check 通过。

2026-12-09：制品 Tab 在顶部栏内垂直居中，高度保持 36px，底部滚动条显隐及溢出状态不改变标签位置。 Chrome 923×803 验证滚动条显隐及禁用滚动时位置和高度一致，保留自动滚动与底部分隔线对齐。npm run gate 与 git diff --check 通过。

2026-12-10：桌面在线制品卡片第二行按类型显示「飞书文档」或「链接」。Chrome 923×803 验证两类标签和文件大小。npm run gate 与 git diff --check 通过。

2026-12-10：桌面对话输入框下方复用默认提示「以上内容由AI生成」。Chrome 已验证底部提示，npm run gate 与 git diff --check 通过。

2026-12-10：桌面右侧制品并排空间不足时，左侧保留 52px 图标栏。展开以浮层显示 240px 桌面导航，窄于 792px 时制品使用全屏。 Chrome 验证 923px 的图标栏、浮层和 Esc，791px 制品全屏，1000px 桌面停靠，600px 移动抽屉。npm run gate、治理检查与 git diff --check 通过。

2026-12-10：桌面新增预置对话「专家市场上线 · 宣传素材」。助手的图片与视频产出直接以缩略图呈现，视频封面带播放图标。点击分别打开图片查看器与遮罩视频播放器，视频支持播放、暂停、进度定位及全屏，点击遮罩或按 Esc 可关闭。 本地 9 秒无声 MP4 使用现有三张专家主题图合成。Chrome 923px 与 390px 验证缩略图、图片查看器、视频播放、Esc 和遮罩关闭。npm run gate 与 git diff --check 通过。

2026-12-10：移除桌面图片查看器底部提示文字。Chrome 验证提示已移除且 Esc 可关闭，npm run gate 与 git diff --check 通过。

2026-12-10：桌面图片和视频共用全屏媒体查看器，顶栏右侧统一提供下载与关闭。下载保存原文件，图片保留缩放旋转，视频使用原生播放控件。 Chrome 验证两类下载按钮位置一致、WebP 和 MP4 原文件名、图片快捷键缩放、视频播放、关闭按钮、Esc 与窄屏遮罩关闭。npm run gate 与 git diff --check 通过。

2026-12-10：桌面图片缩略图悬停时显示半透明遮罩反馈和放大镜光标。图片与视频缩略图悬停时在右下角显示独立下载入口，使用「下载」Tooltip。键盘聚焦下载按钮时可见，无悬停能力的设备上常显。 Chrome 验证遮罩和光标、下载入口显隐、Tooltip、原文件名及下载不触发查看器。npm run gate 与 git diff --check 通过。

2026-12-10：桌面图片和视频用 1:1 缩略图并保持素材比例裁切。缩略图右下角的下载按钮为 32px，缩略图和查看器的媒体下载仅作交互示意。全屏媒体顶栏隐藏格式标签，按钮悬停显示名称。 「专家市场上线 · 宣传素材」预置对话加入两张用户参考图，任务耗时显示 12 秒。 Chrome 验证缩略图尺寸、两张参考图、耗时、顶栏 Tooltip、点击下载无下载事件。npm run gate、治理检查和 git diff --check 通过。

2026-12-10：桌面图片和视频产出缩略图为 192px 正方形，窄容器内等比收缩。用户输入图片使用独立的 72px 带边框样式，右对齐，不显示产出下载按钮。 Chrome 实测两种尺寸及用户预览，确认标注的 L1 按钮显示「任务耗时 12秒」。npm run gate 与 git diff --check 通过。

2026-12-10：去掉桌面用户上传图片 72px 缩略图的外边框。Chrome 验证两张附图无边框，键盘焦点可见且 Enter 可预览。npm run gate 与 git diff --check 通过。

2026-12-10：从「专家市场上线 · 宣传素材」回复删去「每个主题停留 3 秒」。npm run gate 与 git diff --check 通过。

2026-12-10：桌面文件制品卡片与右侧 Tab 按文件扩展名共用图标映射。Word 类用 FileText，Excel 和 CSV 类用 TableProperties，PPT 类用 Presentation，其余用 File。 Chrome 验证 Markdown、DOCX、XLSX、PPTX 的卡片与 Tab 图标，npm run gate 和 git diff --check 通过。

2026-12-10：桌面智能体回复操作栏在点踩后显示「重新生成」。点击会将对应轮次的用户原文、附件和专家上下文重新送入当前对话的发送流程，追加新的执行过程及回复。执行中或等待审批时禁用。 宣传素材场景增加关键词，便于通过同一发送流程再次执行。Chrome 验证 Tooltip、执行中禁用、两张参考图重发、原回复保留及新回复追加。npm run gate 与 git diff --check 通过。

2026-12-10：移除桌面图片查看器旋转按钮。Chrome 验证旋转入口已移除，放大和重置缩放正常。npm run gate 与 git diff --check 通过。

2026-12-10：桌面图片与视频产出缩略图缩至 160px。Chrome 验证 160×160、媒体预览和 72px 用户参考图，npm run gate 与 git diff --check 通过。

2026-12-10：本次 Git 同步范围为 12 月 9–10 日桌面端对话与制品改动、配套样例和文档。开发核对见 [飞书版本改动范围与验收清单](https://hisense.feishu.cn/docx/J3pNdffWNoJOkvxQwNLcaAmynpc)。提交前根 npm run gate 通过。

2026-12-10：恢复桌面图片全屏查看器旋转，点击顺时针 90°，横竖方向自动适配。Chrome 验证按钮提示、四次旋转完整显示与缩放，npm run gate 与 git diff --check 通过。
