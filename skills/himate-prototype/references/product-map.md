# 产品地图

业务页面没有独立 URL，交付时用「入口 → 页面」描述到达路径。规则文件在 `references/rules/`。

## 桌面（`npm run dev -- --host 127.0.0.1 --port 5173`）

| 页面 | 到达路径 | 规则 |
| --- | --- | --- |
| 首页 · 新对话（欢迎语、Composer、推荐指令、首页区块） | 打开即是；左侧图标栏「首页 · 新对话」 | [desktop-home.md](rules/desktop-home.md) |
| 对话页 | 首页发送；或左侧「已置顶 / 对话」悬停窗口选一条 | [desktop-conversation.md](rules/desktop-conversation.md) |
| 右侧制品面板、媒体查看器 | 对话中点制品卡片或缩略图 | [desktop-conversation.md](rules/desktop-conversation.md) |
| 专家目录（市场 / 我的专家 / 已安装、详情） | 左侧图标栏「专家」；或 Composer「添加 → 专家 → 查看更多专家」 | [desktop-experts.md](rules/desktop-experts.md) |

预置会话在 `apps/desktop-web/src/App.tsx`：差旅报销制度（置顶）、会议纪要、项目周报、业务分析、专家市场上线 · 宣传素材。

## 移动（`npm run dev:mobile`，端口 5174）

| 页面 | 到达路径 | 规则 |
| --- | --- | --- |
| 宿主预览外壳 | 默认地址；纯网页加 `?preview=web` | [mobile-host.md](rules/mobile-host.md) |
| 工作台首页 | 打开即是 | [mobile-home.md](rules/mobile-home.md) |
| 新对话页 | 首页点底部输入框；或抽屉「新对话」 | [mobile-agent.md](rules/mobile-agent.md) |
| 对话页、制品面板、媒体查看器 | 抽屉选一条会话；对话中点制品 | [mobile-agent.md](rules/mobile-agent.md) |
| 会话抽屉 | 首页历史按钮；Agent 页左上「展开导航」 | [mobile-agent.md](rules/mobile-agent.md) |
| 专家列表页（底部三 Tab、详情抽屉） | 抽屉「专家」；或 Composer「+ → 专家 → 查看更多专家」 | [mobile-experts.md](rules/mobile-experts.md) |

两端共用的规则在 [shared.md](rules/shared.md)。
