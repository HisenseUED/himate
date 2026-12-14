# 参照实现表

新增或修改功能时，照本端对应的参照实现做。只有经维护者确认的实现才能写进本表。

格式（`check-context.mjs` 按此解析）：桌面、移动两列写 `路径#符号`，可写多个，某端没有写「—」；核对提交写最近一次确认该条仍成立的提交短哈希。

| 类别 | 桌面 | 移动 | 照做要点 | 不要照抄 | 核对提交 |
| --- | --- | --- | --- | --- | --- |
| 新增或修改剧本 | `apps/desktop-web/src/components/agent-layout/conversation-data.ts#conversationScenes`、`apps/desktop-web/src/components/agent-layout/scenes.ts#scenes` | `apps/mobile/src/components/agent-layout/conversation-data.ts#conversationScenes`、`apps/mobile/src/components/agent-layout/scenes.ts#scenes` | 剧本只写在数据文件，不进 JSX；trigger 命中首句；审批结构由 `check:scripts` 校验；未命中走 `createDraftScene` | — | 5b23d74 |
| 追问与分阶段播放 | `apps/desktop-web/src/components/agent-layout/conversation-section.tsx#ConversationSection`、`apps/desktop-web/src/components/agent-layout/use-demo-playback.ts#useDemoPlayback` | `apps/mobile/src/components/agent-layout/conversation-section.tsx#ConversationSection`、`apps/mobile/src/components/agent-layout/use-demo-playback.ts#useDemoPlayback` | 追问经场景工厂生成，`use-demo-playback.ts` 分阶段推进，每轮调用 `resolveDelegatedExpert`；场景经 onSceneChange 回写壳层 | — | 5b23d74 |
| 新增制品类型或面板容器 | `apps/desktop-web/src/components/agent-layout/panel-registry.ts#panelContainers`、`apps/desktop-web/src/components/agent-layout/panel-containers.tsx#FilePreviewBody`、`apps/desktop-web/src/components/agent-layout/panel-types.ts#panelViewKey` | `apps/mobile/src/components/agent-layout/panel-registry.ts#panelContainers`、`apps/mobile/src/components/agent-layout/panel-containers.tsx#OfficePreview` | 扩展类型 → 容器实现 → 注册表；壳层不出现类型分支；内容放 `panel-data.ts` | — | 5b23d74 |
| 文件类型与资源图标 | `apps/desktop-web/src/components/agent-layout/icon-registry.ts#fileArtifactIcon`、`apps/desktop-web/src/components/agent-layout/resource-visuals.tsx#ExpertAvatar` | `apps/mobile/src/components/agent-layout/icon-registry.ts#fileArtifactIcon`、`apps/mobile/src/components/agent-layout/resource-visuals.tsx#ExpertAvatar` | 图标映射只在注册表扩展，组件 JSX 不即兴映射 | — | 5b23d74 |
| 首页区块 | `apps/desktop-web/src/components/agent-layout/home-workspace-sections.tsx#HomeSection` | `apps/mobile/src/components/home-sections.tsx#HomeSections` | 数据在各端 `home-data.ts`；标题栏按钮全圆角；桌面按容器宽度断点 | — | 5b23d74 |
| 分页与轮播 | `apps/desktop-web/src/components/agent-layout/expert-recommendation-banner.tsx#ExpertRecommendationBanner` | `apps/mobile/src/components/home-sections.tsx#Dots`、`apps/mobile/src/components/agent-layout/expert-recommendation-banner.tsx#ExpertRecommendationBanner` | 非当前页 inert / aria-hidden；悬停、聚焦、页面隐藏暂停；减弱动效停播；桌面按推荐页设文字和分页明暗 | — | 工作区待提交 |
| 筛选标签 | `apps/desktop-web/src/components/agent-layout/expert-page.tsx#FilterChips` | `apps/mobile/src/components/agent-layout/expert-page.tsx#FilterChips` | 桌面用 Button `selected` 变体；aria-pressed | 移动端直接写 `bg-foreground`（有意不同，移动新代码沿用本端写法） | 5b23d74 |
| 卡片与列表项 | `apps/desktop-web/src/components/agent-layout/expert-page.tsx#ExpertCard`、`apps/desktop-web/src/components/agent-layout/expert-page.tsx#ExpertActions` | `apps/mobile/src/components/agent-layout/expert-page.tsx#ExpertRow`、`apps/mobile/src/components/agent-layout/expert-page.tsx#DetailActions` | 卡片与详情共用同一操作组件；静态区域打开详情，操作按钮不打开 | — | 5b23d74 |
| 确认与表单弹层 | `apps/desktop-web/src/components/agent-layout/expert-page.tsx#ExpertPage`（卸载确认、申请权限 Dialog） | `apps/mobile/src/components/sheet.tsx#Sheet` | Base UI Dialog；Esc、焦点约束与回归；必填为空时禁用提交 | — | 5b23d74 |
| 推荐列表 | `apps/desktop-web/src/components/agent-layout/home-recommendations.tsx` | `apps/mobile/src/components/agent-layout/composer-recommendations.tsx` | 复用模板 `RecommendationList`；点击只填入、不发送 | — | 5b23d74 |
| 移动顶栏按钮 | — | `apps/mobile/src/components/agent-layout/mobile-header.tsx#GlassAction`、`apps/mobile/src/components/agent-layout/mobile-header.tsx#NavMenuAction` | 玻璃外观统一取自 `mobile-header.tsx`，不在页面重写 | — | 5b23d74 |
| 宿主通信 | — | `apps/mobile/src/preview/host-bridge.ts#isHostBridgeMessage`、`apps/mobile/src/preview/host-bridge.ts#reportBackState` | 新消息类型在 host-bridge 定义常量与校验；同源 postMessage | — | 5b23d74 |
| 业务规则与测试 | `apps/desktop-web/src/components/agent-layout/expert-rules.ts`、`apps/desktop-web/scripts/tests/expert-rules.test.ts` | `apps/mobile/src/components/agent-layout/expert-rules.ts`、`apps/mobile/scripts/tests/expert-rules.test.ts` | 规则集中在规则文件，界面不替代规则层校验；两端同步修改并测试；`expert-data.ts` 除头注释外两端逐字一致 | — | 5b23d74 |
| 移动 Composer | — | `apps/mobile/src/components/agent-layout/mobile-composer.tsx#MobileComposer` | 单行与多行同一结构，只过渡高度与圆角 | 部分注释（图片按钮、不自动聚焦）已过时 | 5b23d74 |
