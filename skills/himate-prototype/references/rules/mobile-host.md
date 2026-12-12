# 移动：宿主预览与缩放

宿主预览模拟飞书工作台容器，只在 `apps/mobile/` 中存在。决策见 ADR 0007、0009、0010、0012、0013（`docs/decisions/`）。实现在 `apps/mobile/src/preview/host-preview-layout.tsx#HostPreviewLayout`、`apps/mobile/src/preview/host-bridge.ts`、`apps/mobile/src/preview/host-keyboard.tsx`、`apps/mobile/src/preview/host-preview.css`。

## 两种入口

- 默认地址为宿主预览：高 100dvh，顶部 88px，产品在同源 iframe 中单独滚动，底部按 402:90 比例显示飞书 Tab 栏。顶部与 Tab 栏固定。
- `?preview=web` 为纯产品网页：无宿主 DOM，不留宿主空白；宽窗口中保持移动宽度居中，会话导航用抽屉。
- 宿主状态栏、标题栏、Tab 栏不属于 HiMate App。Tab 按钮只显示未接入说明，不修改产品状态，无悬停与点按高亮。宿主说明覆盖外层预览；产品页面弹窗只覆盖 HiMate 视口。

## 尺寸基准与缩放

- 402px 为设计基准，验证默认以 402×874 宿主为准，320 / 375px 为窄屏补充。窄于 402px 时宽度随视口收缩，宽屏居中。
- 所有元素按屏宽等比缩放：根字号 = 屏宽 / 402 × 16px；屏宽 >480px 视为桌面预览，回到 16px、402 宽居中。宿主外壳与产品同样缩放。
- 构建时 PostCSS 插件把 CSS 声明中的 px 换成 rem（≤1px 与媒体查询除外）；行内样式尺寸用 `apps/mobile/src/lib/design-scale.ts#rem`；手势阈值保持物理 px。新组件照常按 402 设计稿写 px。

## 返回、主题、Tab 栏

- 产品页面不设返回按钮。宿主 header 返回按钮经 postMessage 让产品逐层返回：媒体查看器 → 制品面板 → 会话抽屉 / 专家页 → 首页；首页再点返回显示宿主说明。
- 明暗主题由宿主标题栏右侧 44px 太阳 / 月亮按钮切换（`himate:theme`），宿主状态栏、标题栏、Tab 栏与 Agent 页同步，首页固定浅色；首次跟随系统偏好，localStorage 保存。宿主内抽屉不显示主题切换，纯网页入口保留。
- 飞书 Tab 栏分层实现：白 / neutral-900 底、1px 分隔线、13/16px 标签（未选 #676c72 / neutral-400，选中 #2d57b9 / 推导 #6f95ff）、134×5px Home Indicator；图标为 `apps/mobile/public/host-tabs/` 透明 PNG。
- Tab 栏只在工作台首页（含首页上打开的抽屉）显示（产品经 `himate:tab-bar` 告知）；新对话页、对话页、专家页隐藏，网页延伸到底边，Home Indicator 以透明底叠在底部 34px（前景色、无边框、不拦截点击），产品通过 `--host-bottom-inset` 预留 34px；底部面板背景连续到底边。

## 模拟键盘

- 只在宿主预览中。产品 Composer 聚焦时发 `himate:keyboard`，宿主底部弹出 336px iOS 拼音键盘示意（候选栏 44 + 四行按键 + 地球 / 麦克风底栏与 Home Indicator），250ms 高度过渡；iframe 随之缩短，Composer 停在键盘上方，Tab 栏与 Home Indicator 隐藏、产品底部 34px 预留归零；失焦收起。
- 按键经 `himate:key-input` 回传：小写 / 大写字母、空格、退格，「发送」等同 Enter；不做拼音候选。
