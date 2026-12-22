# 桌面：首页与 Composer

新对话页即首页（`apps/desktop-web/src/components/agent-layout/new-conversation-page.tsx#NewConversationPage`）。设计来源：Figma 1971:42117；信数报表 5263:13699；我的智能体 5027:181735。

## 结构

- 欢迎语「Hey [虚拟头像] 有什么需要我搞定的？」。标题区高 80px、顶部留白 112px，内容最大宽度 768px；<660px 时顶部 80px、标题区 64px、头像 72px。
- 欢迎语下为 Composer，再下为推荐指令，然后依次为：信数报表、我的应用、我的智能体、学习与成长、资讯。区块间距 40px，内容最大宽度 1240px。
- 首页底部不显示演示数据提示；对话内的业务边界说明保留。
- 首页左上角圆形「展开导航」按钮只在导航退为抽屉时（<660px）出现：红点 8px 含 1px 白边；悬停 / 键盘聚焦为 foreground 深灰底、反白的 lucide IndentIncrease 16px 图标。桌面常驻图标栏时不显示。
- 首页配置在新对话页组件生命周期内有效。

## 首页区块

- 所有区块标题栏「配置 / 全部 / 更多」按钮全圆角。
- 信数报表卡片：92px 高、12px 圆角、16px 内边距、4px 内容间距；分类 12/14px，标题 14/20px Medium。每日 Badge 高 18px、圆角 4px、success 8% 浅底 + success-foreground 文字，12px lucide CalendarFold 图标、图文间隔 2px、水平内边距 4px 且文字额外 1px；分类与元信息字距 0.12px，更新时间 12/14px。
- 我的应用、学习与成长、资讯卡片悬停：不透明 `card` 背景 + `shadow-home-card-hover`（主层 0 8 28 -4px 10% 前景色，辅层 0 2 8 -2px 4% 前景色），布局与圆角不变。课程标题 Medium 14/20px。
- 我的智能体：
  - 标题右侧为白底分段胶囊，依次为全景规划、智能体管理平台、运营看板，使用原稿三个本地 SVG；入口间 1×12px 分隔线，外框 1px、内边距 2px、全圆角，阴影 `shadow-platform-toolbar`（0 1px 10px 黑 6%）。配置 / 全部在其右侧。
  - 个人智能体为独立白底卡片：1px 边框、12px 圆角、条目高 84px、图文间距 12px、头像 40px、卡片间距 8px。默认八项，认证标记在第 1 / 2 / 4 / 8 项。
  - 配置只作用于个人列表；平台入口点击展示用途和未接入说明。
  - <660px 平台工具条换到标题下方，<480px 平台入口纵排；触控高度至少 44px，桌面入口 28px。

## 响应式

按新对话工作区的容器宽度判定（命名容器 `home`），不以浏览器宽度替代；侧栏展开后必须重新计算。

| 工作区宽度 | 报表 / 智能体 / 课程 / 资讯 | 应用图标 |
| --- | --- | --- |
| <660px | 2 列 | 4 列 |
| 660–899px | 3 列 | 6 列 |
| 900–1099px | 4 列 | 8 列 |
| ≥1100px | 5 列 | 12 列 |

我的智能体在工作区 <480px 时为 1 列。

## 推荐指令

实现在 `apps/desktop-web/src/components/agent-layout/home-recommendations.tsx`；数据口径见 [shared.md](shared.md#推荐指令数据)。

- Composer 下方 32px 显示五个圆角分类，默认不选中、不展示指令。分类单行，桌面高 36px、窄屏 44px；按容器和按钮实际宽度测量，保留 8px 间隔并预留「更多」，右侧溢出的分类收进 Base UI 下拉菜单，宽度恢复时移回。隐藏分类被选中时「更多」显示选中样式，菜单内标注已选。测量副本 inert 且 aria-hidden。
- 单击分类展开列表；再次点击当前分类收起；切换分类只显示新分类。选中分类为 foreground 深灰底 + background 白色图文，悬停与展开保持该配色，悬停或键盘聚焦时图标换为 X。按钮提供 aria-pressed、aria-expanded、aria-controls；收起的列表从 DOM 移除。
- 展开 / 切换时列表从上方 8px 归位并淡入，200ms ease-out，只动 transform 与 opacity；减弱动效时禁用，收起即时卸载。
- 列表复用基准 `RecommendationList`：距分类 20px、14/20px 常规字重、水平内边距 12px、垂直 8px、圆角 10px、右侧左上箭头；悬停 / 聚焦为 accent 底色，箭头沿用基准 up-left 左移。桌面行高 36px，窄屏至少 44px 且长文案换行。条目可带 label（Medium 标签 + 竖分隔线 + muted 描述）。
- 点击指令通过 prepareTask 只预填并聚焦 Composer，不发送；草稿写入后光标折叠到末尾，重复选择同一条仍重新定位，手动输入不触发。

## Composer

首页与对话页共用 `apps/desktop-web/src/components/agent-layout/composer.tsx`，外观默认值集中在 Composer，页面只配置业务状态与菜单方位。

- 空态高 104px，Placeholder「发送消息给我」。左下角 Plus「添加」（Tooltip 与可访问名一致），另有语音与发送按钮。
- 「添加」菜单只有「上传图片」和「专家」：上传接受图片；专家子菜单只列已安装专家（含企业默认，按目录顺序，随安装 / 卸载实时更新），头像为专家目录头像图片 20px 圆形裁切，选中后操作栏专家 Chip 用同一图片。专家列表最高 288px（且不超过可用高度 −64px），超出内部滚动；底部分隔线后固定显示「查看更多专家」（ArrowUpRight），打开专家目录市场 Tab。主菜单宽 160px、专家子菜单 176px，外层圆角 16px、菜单项圆角 10px。
- 不提供内联上下文：输入 `/`、`@` 不弹菜单，按普通文字发送。
- 首页菜单向下、对话页向上；对话播放与审批待决期间禁用。
- 对话页输入框下方显示「以上内容由AI生成」（`apps/desktop-web/src/agent-ui/conversation/conversation-surface.tsx`）。
