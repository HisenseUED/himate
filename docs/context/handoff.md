# 最近交接

## 移动端同步与公开前检查（2026-12-12）

- 状态：完成。双端同步台账已无待同步与待裁决项；公开前检查待维护者决定。
- 代码（均在 `apps/mobile/src/`）：新增 `components/agent-layout/use-demo-playback.ts`；改 `conversation-section.tsx`（追问回放、重新生成）、`conversation-flow.tsx` 与 `message-actions.tsx`（重新生成按钮、媒体下载示意）、`agent-shell.tsx` / `chat-workspace.tsx` / `conversation-page.tsx` / `sidebar.tsx`（场景回写、删除对话）、`conversation-data.ts` 与 `panel-data.ts`（未命中兜底、差旅制度剧本）、`App.tsx`（置顶会话）、`expert-data.ts`（长介绍）、`expert-page.tsx`（搜索口径、空状态、详情分段）、`media-viewer.tsx` / `image-viewer.tsx`、`mobile-composer.tsx` / `new-conversation-page.tsx`（删除无用 `quickExpertIds`）。改前副本在 `.ued-tmp/sync-backup/`（不入库）。
- 验证：根 `npm run gate` 通过。Chrome 402×874 纯网页逐项实测 15 项（追问执行中禁用与恢复、任务需求记录、重新生成追加一轮、切换会话保留、删除确认与移除、制度会话、小写搜索、无结果与清空筛选、长介绍分段、媒体下载只提示）；制度会话另截 320 / 390 / 402 / 480 与宿主 402 深色。真机未运行。
- 公开前检查：结果在 `docs/plans/2026-12-12-public-release-check.md`，P1–P5 待决定（UED 原始文档、Figma key、真实企业资讯与品牌图、素材授权、提交作者邮箱）。
- 注意：提交后把 `skills/himate-prototype/references/patterns.md` 的「核对提交」与 parity.md 的「未提交」更新为实际提交号，`check:context` 的 4 条参照变化提示随之消失。
- 服务：桌面 5173、移动 5174 后台运行。未提交。
