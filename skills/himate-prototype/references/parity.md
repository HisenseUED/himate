# 双端同步台账

按功能记录两端的状态。只改一端时，在这里把另一端标为「待同步」或「有意不同」。

- 状态只用：已对齐 / 有意不同 / 待同步 / 不适用 / 待裁决。
- 「有意不同」写原因；「待同步」写模板端；「待裁决」等维护者决定后改为其他状态。
- 「对齐提交」写最近一次确认两端状态的提交（桌面 / 移动）；初次建表取各端主文件的最近提交，不等于语义同步点。
- 路径省略前缀：桌面 `apps/desktop-web/src/components/agent-layout/`，移动 `apps/mobile/src/components/agent-layout/`，除非另写。

| 功能 | 桌面 | 移动 | 状态 | 说明 | 对齐提交 |
| --- | --- | --- | --- | --- | --- |
| 首页区块 | `home-workspace-sections.tsx`、`home-data.ts` | `apps/mobile/src/components/home-sections.tsx`、`apps/mobile/src/home-data.ts` | 有意不同 | 设计来源不同（桌面 1971 / 5027，移动 3264），移动端多轮播、海信生活、一卡通 | 069ced8 / 8a7efc0 |
| 推荐指令 | `home-recommendations.tsx` | `composer-recommendations.tsx`、`recommendation-data.ts` | 有意不同 | 数据一致（5 类 25 条）；交互不同：桌面分类展开，移动全屏蒙层 | 069ced8 / e86c368 |
| Composer 输入、附件、专家选择 | `composer.tsx` | `mobile-composer.tsx` | 有意不同 | 移动端独立组件；附件用本地示例图；专家口径一致（只列已安装 + 查看更多专家） | 069ced8 / ce5aa40 |
| Composer 语音 | `composer.tsx`（申请麦克风，不转写） | `mobile-composer.tsx`（按住说话，只提示） | 有意不同 | 移动设计稿为按住说话 | 069ced8 / ce5aa40 |
| Composer 内联上下文（技能 / 文件库 / 最近对话） | 无 | 无 | 已对齐 | 两端都不提供；桌面已移除模板遗留的 `/`、`@` 快捷键 | a7f77e4 / 0384d9c |
| 「以上内容由AI生成」 | `apps/desktop-web/src/agent-ui/conversation/conversation-surface.tsx` | `conversation-section.tsx`（关闭） | 有意不同 | 移动设计稿隐藏 | c226a83 / 9258c83 |
| 新对话页 | `new-conversation-page.tsx` | `new-conversation-page.tsx` | 有意不同 | 桌面与首页一体；移动为独立页面 | 069ced8 / e86c368 |
| 对话流 L1/L2/L3、澄清、确认卡 | `conversation-flow.tsx` | `conversation-flow.tsx` | 已对齐 | `agent-ui/conversation/` 下核心文件逐字相同 | c226a83 / 0384d9c |
| 追问回复与分阶段执行 | `conversation-section.tsx`、`use-demo-playback.ts` | `conversation-section.tsx` | 已对齐 | 移动端已按桌面补齐（含每轮按名单调度专家） | a7f77e4 / 97834ac |
| 未命中剧本的兜底回复 | `conversation-data.ts`（任务需求记录） | `conversation-data.ts`（任务需求记录） | 已对齐 | 两端均生成任务需求记录 | a7f77e4 / 97834ac |
| 重新生成 | `message-actions.tsx` | `message-actions.tsx` | 已对齐 | 位于点踩按钮右侧，执行中或待批准时禁用 | c226a83 / 97834ac |
| 制品卡片 | `conversation-flow.tsx`、`icon-registry.ts` | `conversation-flow.tsx`、`icon-registry.ts` | 已对齐 | 两端按飞书格式显示图标。桌面默认宽 288px，移动撑满 | 20afc32 / 工作区待提交 |
| 制品面板 | `artifact-panel.tsx`、`panel-containers.tsx` | `artifact-panel.tsx`、`panel-containers.tsx` | 有意不同 | 两端支持只读工作表和幻灯片。桌面右侧多 Tab 与浏览器导航。移动全屏单面板，链接与飞书标题左对齐，刷新和外开在右侧更多菜单，幻灯片缩略图在底部，实体 Office 文件用页面图（ADR 0014） | 20afc32 / 工作区待提交 |
| 图片查看器 | `image-viewer.tsx`、`media-viewer.tsx` | `image-viewer.tsx`、`media-viewer.tsx` | 已对齐 | 移动工具栏在底部、可拖动、无 Tooltip | 6cc783b / 0384d9c |
| 媒体下载 | `media-viewer.tsx`（示意） | `media-viewer.tsx`、`conversation-flow.tsx` | 已对齐 | 两端只作示意；移动端点击提示「媒体下载为演示操作」 | a7f77e4 / 97834ac |
| 视频播放 | `video-player.tsx`（打开即播放） | `video-player.tsx`（手动播放） | 有意不同 | 移动浏览器限制自动播放 | c226a83 / 0384d9c |
| 会话导航形态 | `sidebar.tsx`、`agent-shell.tsx` | `sidebar.tsx`、`agent-shell.tsx` | 有意不同 | 桌面侧栏 / 图标栏，移动抽屉。两端均按当前页面高亮，消息区按会话 ID 切换 | 069ced8 / 069ced8 |
| 置顶、重命名 | `sidebar.tsx`、`conversation-page.tsx` | `sidebar.tsx`、`conversation-page.tsx` | 已对齐 | — | 069ced8 / 069ced8 |
| 删除对话 | `agent-shell.tsx`、`sidebar.tsx` | `agent-shell.tsx`、`sidebar.tsx`、`conversation-page.tsx` | 已对齐 | 两端相同的确认弹窗；移动删除当前对话后回新对话页 | a7f77e4 / 97834ac |
| 待处理红点 | `sidebar.tsx` | `agent-shell.tsx`、`mobile-header.tsx` | 已对齐 | 判断条件相同，位置不同 | 069ced8 / e86c368 |
| 深浅色主题 | `agent-shell.tsx`、`sidebar.tsx` | `agent-shell.tsx`、`apps/mobile/src/preview/host-bridge.ts` | 有意不同 | 移动由宿主控制，首页固定浅色（ADR 0010） | 069ced8 / 069ced8 |
| 专家目录：Tab、筛选、详情 | `expert-page.tsx` | `expert-page.tsx` | 已对齐 | 布局按端不同；移动无「前往管理」；移动筛选标签直接用 foreground 填充、不用 selected 变体，属有意不同（深色下效果一致） | 517bb6b / 517bb6b |
| 专家搜索口径 | `expert-page.tsx` | `expert-page.tsx` | 已对齐 | 不区分大小写，匹配名称、角色、简介、场景、标签 | 517bb6b / 97834ac |
| 专家空状态文案 | `expert-page.tsx` | `expert-page.tsx` | 已对齐 | 文案与「清空筛选」与桌面一致 | a7f77e4 / 97834ac |
| 企业默认专家按钮文字 | `expert-page.tsx`（已安装） | `expert-page.tsx` 详情（企业默认安装） | 有意不同 | 维护者确认保持各自现状 | 517bb6b / 517bb6b |
| 专家安装、卸载、额度、企业默认 | `expert-rules.ts` | `expert-rules.ts` | 已对齐 | 规则文件除首行注释外相同 | 282464b / 282464b |
| 使用权限申请 | `expert-page.tsx`、`agent-shell.tsx` | `expert-page.tsx`、`agent-shell.tsx` | 已对齐 | 移动用底部抽屉 | 282464b / 282464b |
| 专家示例数据（长介绍） | `expert-data.ts` | `expert-data.ts` | 已对齐 | 两端数据一致（移动仅多头注释） | a7f77e4 / 97834ac |
| 专家推荐 Banner | `expert-recommendation-banner.tsx` | `expert-recommendation-banner.tsx` | 有意不同 | 两条活动文案与顺序已同步，分端配图。移动无翻页按钮，高 160px（ADR 0011）；人事深色配图与文字／分页配色已同步，差旅与经营分析保留浅色配色 | 6250794 / ea3d118 |
| 专家召唤与首轮调度 | `agent-shell.tsx`、`new-conversation-page.tsx` | `agent-shell.tsx`、`expert-context.ts` | 已对齐 | 追问轮次见上「追问回复」 | 282464b / 282464b |
| 剧本：原有 6 个示例场景 | 无 | `conversation-data.ts` | 有意不同 | 移动保留原有示例（ADR 0008） | — / 0384d9c |
| 剧本：HiMate 业务场景 | `conversation-data.ts`（制度、会议、周报、经营、宣传素材） | `conversation-data.ts`（同上） | 已对齐 | 两端五个业务场景；周报触发词不同属有意不同（移动避开原有示例「生成周报」） | a7f77e4 / 97834ac |
| 宿主预览 | 无 | `apps/mobile/src/preview/host-preview-layout.tsx` | 不适用 | 移动专有，消息沿用基准 host:，保留产品布局 | — / 工作区待提交 |
| 402px 等比缩放 | 无 | `apps/mobile/src/lib/design-scale.ts` | 不适用 | 移动专有（ADR 0012） | — / 3071258 |
