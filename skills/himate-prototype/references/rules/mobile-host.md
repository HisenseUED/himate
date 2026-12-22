# 移动端飞书工作台预览

HiMate 默认启用宿主预览。两种入口、缩放、触屏、逐层返回和键盘机制沿用基准 [patterns/mobile-shell.md](https://github.com/HisenseUED/hisense-common-shadcn/blob/v2.0.1/skills/hisense-common-shadcn/references/patterns/mobile-shell.md) 第 1–3、6–8 节。宿主与产品共用 `apps/mobile/src/preview/host-bridge.ts` 的 `host:` 消息。

## 返回、主题、Tab 栏

- 顶部 88px，保留飞书状态栏图片与 HiMate 演示说明抽屉。专家页退出时回到打开它的首页或 Agent 页。
- 宿主标题栏右侧 44px 太阳 / 月亮按钮控制主题。状态栏、标题栏、Tab 栏与 Agent 页同步，工作台首页固定浅色。宿主内抽屉隐藏切换按钮，纯网页保留。
- 飞书 Tab 栏按 402:90 分层显示。白 / neutral-900 底、1px 分隔线、13/16px 标签（未选 #676c72 / neutral-400，选中 #2d57b9 / 推导 #6f95ff）、134×5px Home Indicator；图标为 `apps/mobile/public/host-tabs/` 透明 PNG。
- Tab 栏只在工作台首页（含首页上打开的抽屉）显示（产品经 `host:tab-bar` 告知）；新对话页、对话页、专家页隐藏，网页延伸到底边，Home Indicator 以透明底叠在底部 34px（前景色、无边框、不拦截点击），产品通过 `--host-bottom-inset` 预留 34px；底部面板背景连续到底边。
