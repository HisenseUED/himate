# 两端共用规则

两端都适用的当前规则。某一端特有的写在对应 desktop-* / mobile-* 文件。数值以代码为准。

## 设计来源

- 基础：[hisense-common-shadcn](../base-relation.md) 的纯前端与 Mock 边界、对话与产物（design.md 第三章）、无障碍与视觉（5.3、第六章）作为通用规则。
- 设计稿在维护者的 Figma 文件中（文件链接不入库），各模块节点号写在对应 rules 文件。
- 素材必须下载为本地文件（桌面 `apps/desktop-web/public/figma-home/`，清单 `docs/figma/asset-manifest.json`；移动 `apps/mobile/public/figma-home/`），保留比例与原位置，SVG 用固有尺寸，不用临时下载 URL。
- 原始 UED 文档为企业内部资料，不在仓库中；其中部分旧行为与用户后续确认不同，以本 skill 规则为准。

## HiMate 示例

制度、资讯、数字、专家与审批均为示例。「更多 / 全部 / 配置」使用本地演示，未接入入口只给说明。

## 对话与产物

- 两端对话正文按会话 ID 重新挂载，优先用壳层保存的场景初始化。追问和重新生成追加的轮次随完整场景回写，切回会话时继续显示。历史和已播完的场景直接显示完整内容。新场景只播放最后一轮，每 800ms 推进一步，启用减弱动效时延迟为 0ms。播放完成后才显示该轮回复与跟进建议。
- 在线示例正文由 `panel-data.ts` 提供，剧本通过 `onlineAttachment` 引用。
- 同一产物不重复打开；切换或删除会话立即清理产物面板与查看器。
- 制品卡片按文件扩展名共用图标映射（`apps/desktop-web/src/components/agent-layout/icon-registry.ts`）：Word 类 FileText，Excel / CSV 类 TableProperties，PPT 类 Presentation，其余 File；在线制品第二行显示「飞书文档」或「链接」，文件第二行只显示大小。预览与下载是两个独立操作。
- 飞书示例在浏览器容器内显示本地页头（标题路径、权限、修改日期、分享与编辑示意）。双端助手在线制品卡片与桌面 Tab 共用蓝色图标。普通链接用 Globe；飞书按 `feishuFormat` 显示图标，文档用 FileText，电子表格和多维表格用 TableProperties，演示文稿用 Presentation，其他或未标注格式用 File。
- Markdown 预览只显示文件名和下载；正文铺满面板，保留内部阅读边距。
- 图片查看器支持缩放和顺时针 90° 旋转；视频使用原生播放控件。图片和视频缩略图 1:1 裁切。

## 推荐指令数据

- 两端共用同一份数据口径：人事服务 / 差旅出行 / 日常办公 / 数据分析 / 知识学习五类，每类 5 条，共 25 条。
- 条目可带 `expert`：人事服务 5 条带入人事专家、差旅出行 5 条带入差旅专家，其余不带；点击条目填入 prompt（可能不同于标题）并按条目设置专家，没有 expert 时清除已选专家。分类本身不选专家。填入不自动发送。
- 数据：桌面 `apps/desktop-web/src/components/agent-layout/home-data.ts`，移动 `apps/mobile/src/components/agent-layout/recommendation-data.ts`。两端交互不同，见各端 rules。

## 专家业务规则

规则实现在两端的 `expert-rules.ts`（逻辑相同，改动必须两端同步，并跑两端的 `apps/desktop-web/scripts/tests/expert-rules.test.ts` 与 `apps/mobile/scripts/tests/expert-rules.test.ts`）；示例数据在两端 `expert-data.ts`。

- 目录 15 条示例，其中 4 条为个人发布；10 位可召唤（`canSummon`），其余 5 位只能「进入」，「进入」本期无跳转。
- `canSummon` 是能否安装的唯一条件：不可召唤的专家不显示安装 / 已安装 / 卸载入口，规则层拒绝安装（返回 unsupported），规范化时清除旧名单中的不可召唤 ID，不计额、不参与自动调度。Composer 手动专家选项与视觉映射从 `summonableExperts` 派生。
- 人事 / 差旅为企业默认安装：始终在名单中、不可卸载、不计入额度；规范化与删除入口都保护默认 ID。
- 自行安装上限 10 位（`SCHEDULED_EXPERT_LIMIT`）；初始自行安装 3 位（财税、IT 服务、采购协同），共 5 位。满额再安装时 Toast（error）「每人最多安装 10 个专家」，不安装。安装去重，卸载后可重装。「已安装」后的数字只统计自行安装。
- 已安装说明 Alert 只有标题：「安装后支持自动调度，最多安装10个专家，企业默认安装的专家不计数量且不可卸载」。
- 卸载需二次确认（标题「卸载{名称}？」，说明不再参与自动调度、已有对话不受影响、可重新安装），确认后移出名单并提示「已卸载」；卸载入口只在已安装 Tab。
- 使用权限：`hasPermission: false` 表示无权限。名称旁不显示权限标记，状态只由按钮表达。申请需填理由（必填），提交后为审核中，约 8 秒后模拟通过并按 `canSummon` 恢复按钮；体验设计专家初始为审核中（`initialPendingPermissionIds`），不会自动通过。
- 召唤：回到新对话页预选专家，不自动发送。发送时手动指定优先且不受名单约束；未指定时只在已安装名单内按本地关键词匹配，无匹配用通用助手。卸载不改历史会话或显式选择。
- 没有收藏功能。

## 专家推荐 Banner

- 双端 `marketBanners` 前两页为智能体市场升级、AI 办公场景征集，随后为三条 `expertRecommendations`。活动使用本地无字图，标题和描述由页面渲染，保留说明换行。活动仅展示，专家推荐打开对应详情。

- 每条推荐在本端数据中配置配图明暗。标题与说明使用对应的语义文字色，分页点随当前页切换。轮播配色独立于应用主题。
- 配图裁切后，标题、说明和分页点仍须清晰可辨。按端和实际容器宽度调整文字区域或局部渐变，验收见 [verification.md](../verification.md#专家推荐-banner)。

## 产品身份与素材

- 导航头像与桌面通用助手使用 primary 圆底和 HiMateMark。移动对话的通用助手使用工作台本地头像，专家身份按业务映射。
- Figma 固定配色素材只用于插图、应用图标和头像。
