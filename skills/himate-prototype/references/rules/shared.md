# 两端共用规则

两端都适用的当前规则。某一端特有的写在对应 desktop-* / mobile-* 文件。数值以代码为准。

## 设计来源

- 基础：Pangea 沉浸式 Agent 模板及其交互约束，关系见 [pangea-relation.md](../pangea-relation.md)。
- Figma 文件 `FIGMA_FILE_KEY`，各模块节点号写在对应 rules 文件。
- 素材必须下载为本地文件（桌面 `apps/desktop-web/public/figma-home/`，清单 `docs/figma/asset-manifest.json`；移动 `apps/mobile/public/figma-home/`），保留比例与原位置，SVG 用固有尺寸，不用临时下载 URL。
- `docs/reference/UED-员工智能工作台V1.0.md` 为上游参考，部分旧行为与用户后续确认不同。发现冲突先核实，不回退用户已确认的交互。

## Mock 边界

- 所有制度、资料、数字、资讯、专家与审批均为示例；不接真实模型、企业系统或平台，状态只在内存中，刷新重置。
- 界面中“更多 / 全部 / 配置”等入口用本地演示；未接入的入口只给说明，不伪造流程。
- 上传附件只展示元数据，不宣称解析正文。
- 高风险真实写操作若未来引入，必须有明确确认与结果回写；当前不执行真实写操作。

## 对话与产物

- 保持“委托 → 执行 → 结论 → 可点击产物”闭环。执行过程反映真实演示复杂度，完成后默认收起；不强造规划层。
- 每轮智能体以头像和名称开场；结论与完整产物分开，产物用面板或专注查看承载。
- 同一产物不重复打开；切换或删除会话立即清理产物面板与查看器。
- 制品卡片按文件扩展名共用图标映射（`apps/desktop-web/src/components/agent-layout/icon-registry.ts`）：Word 类 FileText，Excel / CSV 类 TableProperties，PPT 类 Presentation，其余 File；在线制品第二行显示「飞书文档」或「链接」，文件第二行只显示大小。预览与下载是两个独立操作。
- 飞书示例为本地静态页头（标题路径、权限、修改日期、分享与编辑示意）；飞书卡片和 Tab 为蓝色 FileText，系统链接为蓝色 Globe。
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

## 视觉与无障碍

- 颜色只用语义 Token，主题色来源为物化的 `theme.css`；业务组件不写裸色值。
- 界面功能图标一律用 lucide（currentColor，随主题变色）；Figma 导出的单色 SVG 颜色写死，只用于本身带固定配色的插图、应用图标和头像。
- 正文 15px / 1.6，辅助 14px / 20px，次要 12px。
- 纯图标按钮提供可访问名；键盘可完成核心任务，折叠或非当前页面不可聚焦；动效尊重减少动态偏好。
- 不把模板已有实现当作无障碍全面达标的证明，修改时检查受影响组件。
- 产品身份头像：primary 青绿圆底 + primary-foreground 的 HiMate 标识（`resource-visuals.tsx` 的 HiMateMark），用于导航顶部与未指定专家的对话轮次。
