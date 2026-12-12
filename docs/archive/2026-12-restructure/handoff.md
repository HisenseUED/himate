# 最近交接

## 移动端制品交互调整（2026-12-10）

- `conversation-flow.tsx` 用两列网格排列助手媒体。Chrome 验证 320／402／480px 纯网页和宽窗口宿主，覆盖图片与视频等宽、第三项换行和预览入口。真机未运行。

- AgentShell 的移动布局固定使用抽屉导航与全屏制品面板，纯网页按 402px 基准居中。Chrome 覆盖 1056px 与 402px 纯网页、1056px 宿主预览。根 gate 与 diff 检查通过，真机未运行。

- `recommendation-list.tsx` 将对话跟进建议从 16px 调至 15px。Chrome 在 320／402／480px 核对建议与正文的计算字号及单行省略。真机未运行。

- 文件制品顶栏标题从 14px 调至 16px。Chrome 在 320／402／480px 验证 Markdown 与 Office 标题、长文件名省略及操作按钮。真机未运行。

- `artifact-panel.tsx` 与 AgentShell 持有单面板，链接跳转保留本地历史。助手文件和在线卡片撑满消息区。媒体查看器顶部显示文件名，按钮集中在底部，视频打开后手动播放。
- 根 `npm run gate` 和 `git diff --check` 通过。Chrome 验证 320／390／402／480px 的卡片、底部触控区、图片缩放旋转、视频播放及原文件下载，另测 402px 宿主的分层返回。真机未运行。构建保留主包体积提示。
- 移动端改动、示例素材和配套文档纳入同一个 Git 提交。`npm run dev:mobile -- --port 5175` 持续运行。

## 移动端制品同步（2026-12-10）

- 以桌面 `da92115` 和 `6a3b514` 为基准，移动端沿用全屏面板、402px 基准及宿主返回。四个新增历史会话覆盖 Markdown、DOCX、PPTX、XLSX、飞书文档、系统链接、图片与视频。制品类型与资源边界见 [ADR 0014](../decisions/0014-mobile-artifact-preview.md)。媒体产出下载保留桌面演示行为。
- `npm run gate` 通过治理和两端检查与构建，构建仍提示主包超过 500 kB。Chrome 实测纯网页 320／390／402／480px，检查 Office 页图和缩放、下载与原件逐字节一致、Markdown 下载、系统链接导航与 Tab 历史、图片旋转／缩放和视频播放控件。402px 宿主实测返回先关制品或媒体，再回工作台。真机未运行。
- `npm run dev:mobile -- --port 5175` 持续运行。本轮工作树尚未提交。

- 更新时间：2026-11-09（Asia/Shanghai）
- 状态：完成（桌面左侧导航收起形态改为图标栏）
- 本轮目标：③ Composer 专家菜单只列已安装并加「查看更多专家」。① 增加「专家」入口后，左侧导航收起时不再完全隐藏，改为只保留图标；已置顶、对话各一个图标，悬停在右侧打开对话列表窗口。② 预置对话的 L3 步骤补充过程文本。

## 第二十一项：Banner 深色下保持浅色文字

- `theme.css` 的 `:root` 选择器扩为 `:root, .theme-light`；Banner `section` 加 `theme-light text-foreground`（需显式 text-foreground，否则继承的是 body 已解析的深色值）。实测深色下标题 oklch(0.269) / 描述 oklch(0.556)，与浅色一致，页面其他区域不受影响；gate 通过。未提交。
## 第二十九项：详情对话框限高滚动

- `expert-page.tsx`：`DialogContent` 改为 `flex flex-col overflow-hidden max-h-[min(640px,85dvh)]`，头像标题 + 字段包进 `overflow-y-auto` 区（`-mr-2 pr-2` 给滚动条留位），底部操作栏 `shrink-0` 固定；介绍 `dd` 加 `whitespace-pre-line`；读屏描述改为简短说明（原来与可见介绍重复）。
- `expert-data.ts`：人事专家、项目推进专家的 description 改为多段长文本（卡片仍 line-clamp-2；搜索会匹配全文）。
- 实测 1280×900：长介绍 dialog 640px、内容区 543/688 可滚，滚到底后底栏位置不变、最后一段可见；差旅专家短介绍 281px 不滚动；560px 高视口 dialog 476px 仍可滚；gate 通过。未提交。

## 第二十八项：已安装 Alert 文案

- `expert-page.tsx` 已安装 AlertTitle 改为「安装后支持自动调度，最多安装{LIMIT}个专家，企业默认安装的专家不计数量且不可卸载」（按用户给的原文，句末无句号；数字读 `SCHEDULED_EXPERT_LIMIT`）。移动端同类提示未改。未提交。

## 第二十七项：满额提示文案

- `agent-shell.tsx` `addExpertToSchedule` 的 `full` 分支 Toast（error）改为「每人最多安装 {LIMIT} 个专家」（原：最多自行安装 N 位专家，请先删除其他已安装专家）。用户说“alert 提示”，按现有的 Toast 理解（点击触发的瞬时提示），未改为内联 Alert。
- 验证：示例数据自行安装最多 8 位触不到上限，浏览器验证时临时把常量改为 3 实测后已还原为 10（`git diff` 确认）。未提交。

## 第二十六项：安装上限 20 → 10

- `expert-rules.ts` 的 `SCHEDULED_EXPERT_LIMIT` 改为 10；Alert、满额 Toast 本就读常量，空状态说明（原写死“20 位”）改为读常量；`expert-rules.test.ts` 的上限用例改为按常量构造数据（limit+1 条）并断言 limit === 10；DESIGN / ARCHITECTURE 更新，ADR 0006 末尾追加调整说明。
- 注意：可召唤专家共 10 位、含 2 位企业默认，示例数据下自行安装最多 8 位，演示里无法点出“满额”，只有测试覆盖；若要演示需增加可召唤专家。移动端 `apps/mobile` 仍是 20，未改。未提交。

## 第二十五项：去掉名称旁权限标记

- 删除 `PermissionBadge` 组件、`CircleCheck` 引用和卡片 / 详情标题处的包裹 `div`，名称恢复为单个 `h2` / `DialogTitle`。权限状态仅由按钮体现（`ExpertActions` 逻辑不变）。上一项里「已有权限」Tooltip 随标记一并移除。移动端权限标记未动。未提交。

## 第二十四项：权限文案与进入按钮

- 桌面：Tooltip / 可访问名「已有权限」；「申请授权」→「申请权限」（可访问名「申请权限{名称}」，申请对话框标题仍为「申请使用「名称」」）；「申请权限」按钮为 outline；「进入」按钮 `variant="default"` + `bg-foreground text-background hover:bg-foreground/80`（浅色深灰底白字，深色浅灰底深字，沿用发送按钮的做法），「召唤」不变。
- 未改：移动端另一对话已同步过权限功能，其文案仍为「你有使用权限」「申请授权」、「进入」为 secondary，需要时另行对齐。未提交。

## 第二十三项：专家使用权限与申请授权

- `expert-data.ts` 新增可选 `hasPermission`（business / research / design 为 false）；`agent-shell.tsx` 持有 `permissionStatus` 与审批定时器（8 秒，卸载清理），`summonExpert` / `addExpertToSchedule` 拒绝无权限专家；`expert-page.tsx` 新增 `ExpertPermission` 类型、`PermissionBadge`、申请对话框，`ExpertActions` 按 none / pending / granted 切换按钮；「申请授权」按用户要求为 secondary，右侧 KeyRound 图标；`expert-data.ts` 导出 `initialPendingPermissionIds = ["design"]`，壳层以它初始化 `permissionStatus`，该条不挂审批定时器。
- 实测：15 张卡片中 12 张有权限标记；经营分析专家提交申请 → 「申请审核中」禁用（详情同步）→ 约 8 秒后显示安装 + 召唤与权限标记；行业研究专家（不可召唤）通过后显示「进入」；空理由提交禁用；深色正常；gate 通过（含 6 项专家规则测试）。
- 取舍：expert-rules 领域函数未加权限校验（权限状态在壳层，校验放在壳层入口）；移动端未同步。未提交。

## 第二十二项：深色模式检查

- 深色下截图首页全页、Composer + 专家子菜单、专家页与详情。问题集中在用 `<img>` 引入的 Figma 单色 SVG（#262626 / 白色写死）：Composer 语音（c2c7f）与发送（c07f5，白箭头在深色白底按钮上消失）、首页标题栏配置（b55ff）与箭头（7f394，原 `dark:brightness-150` 无效）、报表日历（480a3）、抽屉形态展开导航（a5e49，原靠 invert 滤镜做悬停反色）。
- 修复：分别换成 lucide `Mic` / `ArrowUp` / `Settings2` / `ChevronRight` / `CalendarFold` / `IndentIncrease`；Composer 去掉 `defaultActionIcons`（`actionIcons` prop 保留可选）；`AssetIcon` 只剩 verified 白色对勾，去掉无效的 brightness。实测深色下图标颜色为 foreground / background，浅色不变；gate 通过。
- 检查后保留：Composer 外框阴影 `rgba(0,0,0,…)`（深色下黑色阴影属正常），未开启的连接器色块，图片查看器黑色蒙层；专家页与详情深色正常。`home-data.ts` 中上述图片映射与 public 素材未删除。未提交。

## 第二十项：「添加」与列表限高

- `composer.tsx`：可访问名 / Tooltip「添加上下文」→「添加」；专家子菜单改 flex 列，列表包一层 `max-h-[min(288px,calc(var(--available-height)-64px))] overflow-y-auto`，分隔线与「查看更多专家」在滚动区外。
- `sidebar.tsx` 悬浮窗：`max-h-[min(480px,var(--available-height))] overflow-hidden`，`SidebarMenu` 内部滚动，标题固定。
- 实测：装到 10 位专家时列表 288/368 可滚，滚到底「查看更多」仍可见；17 条对话时窗口 480px、列表 428/544 可滚、标题可见；500px 高视口窗口不出界；gate 通过。未提交。

## 第十九项：选中态 Token

- 根因：outline 变体带 `dark:bg-input/30`，特异性高于选中态的 `bg-foreground`，深色下选中分类显示为半透明深底 + 深色字。
- 修复：`theme.css` 新增 `--selected` / `--selected-foreground`（:root 与 .dark 各自取值）并在 `@theme` 注册；`ui/button.tsx` 新增 `selected` 变体；首页分类与「更多」、专家页 `FilterChips` 改为按状态切换变体，删除原 `selectedCategoryClass` 与 bg-foreground 覆盖。实测浅色深底白字、深色浅底深字，悬停不变；gate 通过。未提交。

## 第十八项：首页推荐箭头不位移

- `agent-ui/conversation/recommendation-list.tsx` 的 up-left（仅首页使用）去掉 hover / focus 的 `-translate-x-0.5`；down-left（对话页跟进建议）不变。未提交。

## 第十七项：删除改卸载 + 二次确认

- `expert-page.tsx`：按钮文案 / Tooltip / 可访问名改为「卸载」，企业默认 Tooltip 改为“不可卸载”；新增 `uninstalling` 状态与确认 Dialog，卡片和详情只设置待卸载专家，确认后 `onRemove` + 关闭详情 + Toast。实测取消、Esc 不改动，确认后计数 3→2、列表移除；详情内卸载确认后两层对话框都关闭；无报错，gate 通过。
- 未改：已安装 Alert 里用户指定的文案“不可删除”保留原样。未提交。

## 第十六项：已安装筛选标签栏

- `expert-page.tsx` 抽出 `FilterChips`（市场场景筛选与已安装共用），已安装新增 `installSource` 状态（全部 / 企业默认安装 / 我安装的），在 baseLists 中过滤，与搜索叠加；无结果提示改为“尝试切换分类或清空搜索”。未提交。

## 第十五项：卡片角色图标

- 卡片角色行前加 12px `Users`（lucide 无 UserGroup 名，`users` 即用户组图标），文字仍单行省略。未提交。

## 第十四项：已安装计数口径

- `expert-page.tsx` Tab 计数由 `installedIds.length` 改为 `personalInstallationCount`（不含企业默认）。未提交。

## 第十三项：卡片安装按钮文字

- `ExpertActions`：`showText` 增加 `!canRemove`，卡片未安装时显示「+ 安装」（删除仍纯图标）；未安装 Tooltip 改为「安装后可自动调用」，详情同样生效。未提交。

## 第十二项：收起 / 展开按钮同形

- `sidebar.tsx` 展开侧栏 Header 的收起按钮（IconButton 默认 28px 全圆）非抽屉时改为 `size-9 rounded-[10px]`，与图标栏顶部按钮一致。实测两者均 36×36、10px 圆角、悬停底色相同；gate 通过。未提交。

## 第十一项：Banner 翻页按钮修复

- 根因 1（点击无反应）：Button 默认 `active:translate-y-px` 与定位 `-translate-y-1/2` 共用 translate，按下时按钮下跳 17px，松开在按钮外则无 click。改为外层 `inset-y-0 flex items-center` 容器居中，按钮不再用位移。
- 根因 2（移出不消失）：`onFocusCapture` 对鼠标点击产生的焦点也置 `focused`。改为 `event.target.matches(":focus-visible")`。
- 实测：两个按钮各 12 次圆内随机位置点击 24/24 生效；点击后移出透明度 0、pointer-events none；Tab 到「下一条推荐」可见并可回车翻页；gate 通过。随后按用户要求：悬停与深色默认底色改为不透明（popover 底 + muted 渐变叠加，原 hover 为 4% 透明 muted、深色默认为 input/30）。已提交。

## 第十项：专家详情字段

- 按用户截图：详情 Dialog 字段改为「适用角色」（role 按“、”拆为标签）、「专家介绍」（description，原 Header 下的描述改为 sr-only 供读屏）、「更新时间」。`expert-data.ts` 的 Expert 新增 `updatedAt`，15 条均为演示日期。删去场景 / 来源 / 调用方式 / 能力的展示（数据字段保留，筛选、匹配仍在用）。随后按用户要求再调整：名称与更新时间移到头像右侧；适用角色改为纯文本；`ExpertActions` 新增 `size`，详情用 default（按钮 28→32px）；头像 64→48px，名称与更新时间间距 4→8px；详情中安装 / 删除按钮显示文字（`showText`），卡片不变、卡片仍用 sm。实测人事 / 项目推进 / 销售洞察三种按钮组合均 32px、无报错；gate 通过。已提交。

## 第九项：我的专家说明改为 Alert

- `expert-page.tsx` 我的专家顶部由段落改为 Alert（Info + 标题「在智能体管理平台个人空间发布的智能体」），右侧 `AlertAction` 内 link 按钮「前往管理」，垂直居中，无点击动作；删除不再使用的 `introductions` 常量。实测 1280 / 700px 高 38px、无溢出，点击后无变化且无报错；gate 通过。已提交。

## 第八项：已安装 Alert 文案

- `expert-page.tsx` 已安装 Alert 只保留 AlertTitle：「安装后支持自动调度，最多安装20个专家，企业默认安装的专家不占名额且不可删除。」（数字取 `SCHEDULED_EXPERT_LIMIT`），去掉原标题与已用数量；图标改为单行对齐。实测高度 38px、文案一致；gate 通过。已提交。

## 第七项：Composer 专家头像与专家页一致

- `ExpertAvatar` 新增可选 `src`，有图片时渲染 `<img>`（默认 24px、rounded-md），无图片仍走原图标逻辑。`composer.tsx` 按名称从 `expertCatalog` 取 `avatar`，菜单项与 Chip 均为 20px 圆形（按用户要求由 5px 圆角改为圆形）。
- 实测：菜单 5 张图均加载成功且 src 与专家页一致；选中财税助手后 Chip 为同一图片；无报错。根 `npm run gate` 通过。
- 未改：对话流中由专家执行的轮次开头头像（`AgentAvatar` → `expertVisualKey`）仍是图标头像。

## 第六项：图标栏顶部产品头像

- `sidebar.tsx` 的 `AgentSidebarRail` 顶部改为一个按钮：默认 28px 产品头像，悬停 / focus-visible 时头像淡出、IndentIncrease 淡入（`group/expand` 控制透明度），可访问名与 Tooltip 仍为「展开导航」。
- 实测 1280px：默认透明度 头像 1 / 图标 0，悬停 0 / 1 并出现 Tooltip，点击展开侧栏；无报错。根 `npm run gate` 通过。专家页搜索框白色填充（card）也在本轮。

## 第五项：专家页搜索

- `expert-page.tsx`：Header 右侧搜索框（`role="search"`），`matchesQuery` 匹配名称 / 角色 / 简介 / 场景 / 标签；`baseLists` 为 Tab 原数据，`lists` 为搜索后数据。无结果缺省态与「清空筛选」只在有关键词且原数据非空时出现，否则沿用原空状态。
- 实测（Playwright 1280 / 700px）：市场 15 → “会议” 1 条，Banner 与分类保留；无结果显示缺省态且分类仍在；清空筛选恢复 15 条并聚焦搜索框；已安装“助手” 3 条且 Alert 保留；我的专家“助手” 1 条且说明保留；Esc 清空；700px 无溢出；无报错。根 `npm run gate` 通过。
- 取舍：参考图文案「切换分类、排序」中的“排序”当前没有对应功能，已改写为“切换分类”；关键词跨 Tab 保留。

## 第四项：产品头像换 HiMate 标识

- 源文件 `~/Downloads/himate-graph.svg`（用户提供，白色单色 512×512）内联为 `resource-visuals.tsx` 的 `HiMateMark`，`fill` 改为 currentColor；`AgentAvatar` 的产品头像保留 primary 圆底，只换图标。侧栏顶部与对话身份同步生效。源 SVG 未复制进仓库。
- 按用户要求放大标识：对话头像 14→16px（圆底 24px 不变），侧栏顶部 16→20px（圆底 28px 不变）。
- 实测：浅色 / 深色侧栏与对话头像截图正常；根 `npm run gate` 通过。

## 第三项：Composer 专家菜单只列已安装

- `agent-shell.tsx` 用 `installedExpertIds` 生成 `composerConfig`（覆盖 `composerExpertOptions`）传给 ChatWorkspace；`onBrowseExperts = openExpertDirectory` 经 ChatWorkspace → 首页 / 对话页 → ConversationSection 传到 `composer.tsx`，专家子菜单底部加分隔线与「查看更多专家」（ArrowUpRight）。
- 实测：首页菜单为 5 位初始已安装 + 入口；点入口进入专家市场且侧栏专家激活；安装「会议协作助手」后对话页菜单变为 6 位；无控制台报错。根 `npm run gate` 通过。
- 已知取舍：列表按目录顺序，新安装的专家插在中间而不是追加到末尾；召唤未安装专家的路径不受影响（召唤只对可召唤专家，选中后的 Chip 照常显示）。

## 第二项：L3 过程文本

- `conversation-data.ts` 的 `step()` 改为必填 `detail`，四个预置场景与 `createDraftScene` 的每步都写了过程说明，数字对照 `panel-data.ts` 核过（如 3,000 → 3,400 万元、华东 60% 增量、检查清单 9 项、10 月 21 日为周三）。
- `use-demo-playback.ts`：播放中 `detail` 与 `actions` 一样只在该步完成后显示，避免提前透出结果。
- 实测：区域业务分析展开过程、新发送会议纪要的播放中与完成态截图正常，控制台无报错；根 `npm run gate` 通过。

## 已完成

- `sidebar.tsx` 新增 `AgentSidebarRail`（52px）：展开导航、首页 · 新对话、专家、已置顶（Pin）、对话（MessagesSquare）、深浅色切换。已置顶 / 对话使用 Base UI Popover `openOnHover`，窗口内复用原对话行（Badge、更多菜单）；更多菜单打开期间窗口不关闭，菜单关闭或选中对话后收起。分组有未读 / 等待回复 / 等待批准时显示红点。
- `ConversationMenuItem` 增加可选 `onMenuOpenChange`，展开侧栏行为不变。
- `agent-shell.tsx`：`sidebarDocked` 改为「桌面常驻（展开或图标栏）」，展开 / 图标栏按 `sidebarOpen` 切换，宽度 240 ↔ 52 过渡；拖拽产物面板时扣除实际导航宽度。窄屏抽屉规则不变。
- 页面顶栏「展开导航」「新对话」按钮因 `isSidebarDocked` 语义变化，在图标栏常驻时自动隐藏，抽屉形态下仍显示。
- 文档：DESIGN「首页」「对话与产物」、ARCHITECTURE 文件索引、CHANGELOG、current。

## 验证

| 命令 / 检查 | 日期 | 结果 |
| --- | --- | --- |
| 根 `npm run gate` | 2026-11-09 | 通过（exit 0；主包超 500 kB 提示保留） |
| `git diff --check` | 2026-11-09 | 通过 |
| Playwright 实测（1280 浅 / 深色、700、659px） | 2026-11-09 | 通过：图标栏 52px；悬停打开窗口、移出关闭；更多菜单打开时窗口保持；点击对话后窗口关闭并进入对话、分组图标激活；键盘回车打开；专家 Tooltip 与激活；展开 / 收起切换；700px 有图标栏、659px 退为抽屉，均无横向溢出；控制台无报错 |

未执行：开启产物面板时 980px 两侧的切换、触屏设备上的悬停替代（点击可打开）。

## 运行与下一步

桌面预览运行中：http://127.0.0.1:5173/ 。

剩余桌面待办（需用户确认）：

1. 专家页 / Banner 的浏览器视觉复测（上轮遗留）。本轮深色截图中 Banner 标题文字对比很弱，可能是轮播切换瞬间或深色主题问题，未排查。
2. 专家召唤 → 首页 Composer 预选 → 发送的完整链路复测。
3. 主包超过 500 kB 的代码分割评估。

## 注意事项

- 2026-11-11（第二次）按用户要求把第八～十一项桌面改动与另一对话完成的移动端改动（等比缩放 ADR 0012、宿主模拟键盘 ADR 0013、专家页与桌面对齐等）一起提交，合并到 `main` 并推送两个分支。
- 2026-11-11 按用户要求把第五～七项桌面改动与移动端专家目录（另一对话完成）一起提交，合并到 `main` 并推送两个分支；`.ued-tmp/` 加入 `.gitignore`。
- 2026-11-11 按用户要求把第五～七项桌面改动与移动端专家目录（另一对话完成）一起提交为 `55e93b8`，`main` 与 `feat/home-agents-figma` 同步推送；`.ued-tmp/` 加入 `.gitignore`。
- 2026-11-09 按用户要求提交并推送：`ea0b263` → `origin/feat/home-agents-figma`（新建远端分支）；随后按用户要求快进合并到 `main` 并推送，未走 PR。本机代理 127.0.0.1:7890 不可用，Git 命令临时绕过代理，未改全局配置。`apps/desktop-web/.wbapp_7UjS5tv1ZodAgwr2UUfpui.genie` 为 WorkBuddy 发布配置，用户决定保留，已加 `*.genie` 到 `.gitignore`。
- 原首页左上角带红点的「展开导航」按钮现在只在抽屉形态出现；图标栏上的红点按对话状态显示，并非原设计稿的固定装饰红点。
- 移动端未改动。
- 2026-11-08 23:10 追加（移动端）：关闭 hover 变体与 Tooltip，改动 `apps/mobile/src/index.css`、`components/ui/tooltip.tsx`、`components/ui/field.tsx`、`agent-ui/conversation/conversation-surface.tsx`；402px 浏览器检查 7 处元素悬停前后背景不变、无 Tooltip、更多菜单正常、无控制台告警；移动预览 5175 在运行。
- 2026-11-08 23:40 追加（移动端）：Composer「+」面板新增「专家」二级列表，新增 `apps/mobile/src/components/agent-layout/expert-data.ts`（桌面数据副本）与 4 个头像素材；`app-config.ts` 合入已安装专家。320/375px 浏览器检查列表、搜索、无结果、返回重置、查看更多提示、选中后 Chip 与对话身份，无溢出与告警。**桌面专家数据变动时需同步此副本。**
- 2026-11-10 18:50 追加（移动端）：宿主 Tab 栏仅首页显示，新增 `himate:tab-bar` 消息（`host-bridge.ts`、`agent-shell.tsx`、`host-preview-layout.tsx`、`host-preview.css`）。402px 验证首页 / 首页抽屉显示、新对话 / 对话页隐藏、返回首页恢复、深色与刷新正常，无告警；截图 docs/screenshots/mobile-host-tabbar.png。
- 2026-11-10 19:10 追加（移动端）：Home Indicator 透明叠层（`host-preview.css`），Agent 页底部预留由 `agent-shell.tsx` 设置 `--host-bottom-inset`、`chat-workspace.tsx` 使用。402px 验证 iframe 到底、面板连续无分隔线、输入框距底 46px、深浅色横条颜色、回首页重置为 0。
- 2026-11-10 19:20 追加（移动端）：`mobile-composer.tsx` 按住说话模式显示「+」，添加图片 / 选专家后退出语音模式；375px 验证位置与文字模式一致、两条路径均切回并显示内容，无告警。
- 2026-11-10 21:10 追加（移动端）：按住说话模式内显示图片附件区，不再因添加图片退出该模式（`mobile-composer.tsx` 抽出共享 `attachmentList`）。375px 验证 56→140px、上传 / 失败 / 移除、两模式切换保留图片，无告警。待确认：按住说话模式选专家是否也应保持该模式。
- 2026-11-10 22:30 追加（移动端）：专家列表页完成（ADR 0011），新增 `expert-page.tsx`、`expert-recommendation-banner.tsx`、`expert-context.ts`、`expert-rules.ts`、`ui/alert.tsx`、规则测试，`agent-shell.tsx` / `sidebar.tsx` / `chat-workspace.tsx` / `new-conversation-page.tsx` / `mobile-composer.tsx` / `app-config.ts` / `icon-registry.ts` 接入；截图 docs/screenshots/mobile-expert-directory.png。**桌面专家数据或规则变动时须同步移动副本。**
- 2026-11-10 22:40 追加（移动端）：推荐指令改为蒙层（`composer-recommendations.tsx` 拆为标签行 + `RecommendationItems`，蒙层在 `mobile-composer.tsx`），`new-conversation-page.tsx` 不再隐藏欢迎语。375px 验证三种关闭方式、标签样式不变、输入框在蒙层上可点、选择填入与专家、对话页可用，无告警；截图 docs/screenshots/mobile-recommendation-overlay.png。
- 2026-11-11 07:35 追加（移动端）：`composer-recommendations.tsx` 推荐指令 16/24px、48px 行高、18px 箭头；402px 实测无溢出。
- 2026-11-11 07:50 追加（移动端）：`expert-context.ts` 增加 openExperts，「查看更多专家」进入专家页；推荐箭头 ArrowDownLeft；`mobile-composer.tsx` 分类行仅单行键盘态显示。402px 验证 6 种状态显隐、箭头、从对话页进入专家页并返回，无告警。
- 2026-11-11 09:00 追加（移动端）：欢迎语整页居中已撤回，改为 `pt-36`（144px，原 96px）；402×874 宿主内欢迎语顶部距网页顶 208px，无告警。
- 2026-11-11 09:20 追加（移动端）：标签白底、欢迎语 28px、对话页隐藏分类行（`conversation-section.tsx` 传 `showRecommendations={false}`）、待批准 Composer 去掉 opacity-70 并改占位文案（`mobile-composer.tsx`）。375px 实测三种页面状态符合，无告警。
- 2026-11-11 09:30 补验（移动端）：上一轮误用 375px 视口，已按 402 基准在宿主外壳（402×874）复测：Composer 宽 370px、标签白底、欢迎语 28/36px 顶部 208px、对话页无分类行、待批准不透明且占位提示正确，无溢出无报错。**移动端验证默认以 402×874 宿主外壳为准，320/375 仅作窄屏补充。**
- 2026-11-11 09:45 追加（移动端）：试加的分类标签投影已撤回，回到白色填充 + 描边、无投影。
- 2026-11-11 10:00 追加（移动端）：专家页 Tab 移到底部玻璃栏、Banner 仅专家市场、搜索原位展开（`expert-page.tsx`；`mobile-header.tsx` 导出 `glassSurface` / `glassSurfaceClass`）；推荐箭头同名称色。402×874 宿主内实测 Tab 栏 370×64、模糊 16px、最后一行距栏 44px，搜索 48→310px 并聚焦，无告警；截图更新 docs/screenshots/mobile-expert-directory.png。
- 2026-11-11 10:35 追加（移动端）：专家页底部 Tab 栏 288×56 全圆角居中（`expert-page.tsx`），402×874 实测左右各 57px，Tab 切换正常。
- 2026-11-11 10:45 追加（移动端）：专家市场分类标签栏吸顶（`expert-page.tsx` sticky top-0）。402×874 实测未滚动时距页顶 236px，滚动 600px 后停在滚动区顶部 64px，吸顶时点分类正常。
- 2026-11-11 10:55 追加（移动端）：吸顶修复——列表行按钮 `relative z-10` 压住标签栏，改为外层 sticky `z-20` 白底 + 内层横滑；底部 Tab 栏升到 z-30；滚动区 `overscroll-contain`。402×874 逐帧滚动 0–900px 吸顶位置恒为 64px，吸顶区域点击命中标签栏。
- 2026-11-11 11:10 追加（移动端）：修顶部栏与吸顶标签栏间漏缝——header 原为透明底，改 `bg-background relative z-30`；吸顶层 `-top-px`。402×874 滚动 720px 后 header 底 64、吸顶层顶 63，逐 0.5px 命中测试 header 与标签栏之间无列表元素。
- 2026-11-11 11:30 追加（移动端）：专家市场手势切换分类（Panel 上 touchstart/touchend，`data-swipe-ignore` 排除 Banner 与分类栏）；Tab 栏选中项 `data-active:bg-foreground/8` 全圆角填充、栏 `p-1`。402×874 触摸模拟：左滑 全部→人事服务→差旅出行，右滑回退，40px 短滑、斜向滑、分类栏内滑动均不触发，滑到末项「研发设计」后不再前进且分类栏自动滚到末尾。
- 2026-11-11 11:45 追加（移动端）：Tab 栏选中填充改为 `Tabs.Indicator`（读 `--active-tab-*` 变量，left/width 过渡 300ms）。402×874 实测：切到「已安装」后 120ms 色块 left=231（滑动中），约 520ms 停在 247，与目标 Tab 对齐；切「我的专家」停在 155。
- 2026-11-11 12:00 追加（移动端）：列表行召唤 primary / 进入 secondary；详情 Sheet `data-[side=bottom]:h-[80dvh]`（需带 side 前缀才能覆盖 sheet.tsx 的 h-auto），内容区滚动、DetailActions 固定底部；分类切换方向滑入（`sceneDirection` + key 重播 tw-animate `slide-in-from-right/left-10`），滚动区 `overflow-x-hidden`。402×874 实测：右切 60ms 时列表 left=35、左切 -3，结束回到 16；无横向溢出；两位专家详情高度均 699px。
- 2026-11-11 12:10 追加（移动端）：Tab 栏在 expert-page 内覆盖 `bg-background/45`（共享的 glassSurfaceClass 不改），Indicator `bg-foreground/5`。402×874 计算样式核对为 0.45 / 0.05，列表滚到栏下方时截图文字可透出且 Tab 文字可读。
- 2026-11-11 12:35 追加（移动端）：Tab 选中图标填充方案用户认为效果不好，已撤回，恢复线性图标（Store / UserRound / CircleCheckBig）；保留 45% 背景与 5% 选中填充。截图请写到 `/tmp/himate/`（`.ued-tmp` 会被清掉）。
- 2026-11-11 12:50 追加（移动端）：搜索时保留 Banner；`sidebar.tsx` 导航项 data-active 改 `bg-sidebar-accent`（与对话项一致，影响所有导航项的选中态，当前只有专家入口会被激活）；`mobile-composer.tsx` 已选专家标签按 `expertCatalog` 取头像，`size-5 rounded-full`。402×874 截图核对三处；计算样式：专家入口背景 oklab(0 0 0 / 0.04)、无边框。
- 2026-11-11 13:05 追加（移动端）：分类手势加 `SWIPE_EDGE_GUARD = 32`（按 window.innerWidth 判断起点）。402×874 触摸模拟：x=10 / 31 / 395 起点不切换，x=40 / 300 正常切换。玻璃兼容性：构建产物已带 -webkit-backdrop-filter；Tailwind v4 本身要求 Safari 16.4+ / Chrome 111+，这些内核都支持 backdrop-filter，待用户给出具体机型与现象再定方案（未改）。
- 2026-11-11 13:30 追加（移动端）：402 基准等比缩放（ADR 0012）。`vite.config.ts` 内联 PostCSS 插件 px→rem；`html.design-scale` 根字号 `min(100vw,480px)/402*16`，仅 `?preview=web` 添加；`src/lib/design-scale.ts` 提供 `rem()` / `designScale()`。实测 320 / 375 / 402 / 430 尺寸成比例、无横向溢出，宿主 iframe 内 16px。注意：今后行内 style 的尺寸要用 `rem()`；改 vite.config 后 dev server 会自动重启。
- 2026-11-11 13:45 追加（移动端）：详情 Sheet 字段对齐桌面（未提交的桌面改动：名称 + 更新时间、适用角色 / 专家介绍堆叠）；`expert-data.ts` 重新从桌面逐字复制（含 `updatedAt`）。头像保持移动列表的圆形 56px。截图注意：`/tmp/himate` 需用 `/private/tmp/himate/...` 路径读取。
- 2026-11-11 13:55 追加（移动端）：我的专家 / 已安装顶部 Alert 对齐桌面未提交改动（`AlertAction` 前往管理、安装规则文案），移除 `personalInstallationCount` 引用。402 / 320 实测：我的专家单行、标题右缘 313 < 按钮左缘 319 不重叠、按钮与图标垂直居中；已安装两行、图标对齐首行。本轮截图读取工具报 ENOENT，以测量为准。
- 2026-11-11 14:05 追加（移动端）：专家页 section 去掉 `pb-(--host-bottom-inset)`，滚动区 pb = max(host inset, safe-area) + 88px；Tab 栏 `bottom-[max(12px,calc(max(inset,safe-area)-10px))]`、`h-15`。宿主 402×874 实测：滚动区到 iframe 底 786、Tab 栏高 60 距底 24，滚到底最后一行底 640 < Tab 栏顶 702；截图确认 Home Indicator 下透出列表。
- 2026-11-11 14:15 追加（移动端）：专家页底部渐变遮罩（`bg-linear-to-t from-background to-transparent`，高度 = Tab 栏离底距离 + 60px，pointer-events-none，z-20）。宿主 402×874 实测遮罩顶 702 与 Tab 栏顶对齐、高 84；截图确认底部列表渐隐。
- 2026-11-11 15:15 追加（移动端）：按住说话 + 专家（`chooseExpert` 语音模式不再切回文字，`expertChip` 两种模式复用）；宿主模拟键盘（ADR 0013，`host-keyboard.tsx`，bridge 新增 KEYBOARD / KEY_INPUT，产品按键处理用 pendingInput ref 防连按竞态）。宿主 402×874 实测：键盘 336、iframe 786→450、输入「hi M」、删除、发送、失焦收起均正常；语音 + 专家与语音 + 图片 + 专家截图核对。
- 2026-11-11 15:25 追加（移动端）：`exitVoice` 不再聚焦；voice 为真时 effect 清除 focused 并 `reportKeyboard(false)`（InputButton 在 pointerdown 阻止默认，切到语音时 textarea 被卸载而不触发 blur）。宿主实测：聚焦键盘 336 → 点麦克风 0 → 按住说话 0 → 切回键盘输入 0、未聚焦、Composer 单行 56px。
- 2026-11-11 15:35 追加（移动端）：`expertChip` 改为 `PillButton`（36px、primary-bg、整枚可点移除），专家列表 Sheet `data-[side=bottom]:h-[80dvh]`（与专家详情一致），入口图标 `contextIcons.专家`（Bot）。实测：标签高 36、名称到 X 4px、点击移除；列表面板 699px；入口无已选名称。
- 2026-11-11 15:50 追加（移动端）：去掉 chooseExpert / 推荐指令选择后的 `focus()`；「+」Sheet `finalFocus` 按打开前是否聚焦（`keyboardBeforePicker` ref）决定是否还给 textarea。宿主实测：键盘关闭时拍照 / 选专家 / 移除专家 / 选推荐指令后仍为 0；键盘打开时移除图片仍 336，打开面板时 0，相册上传 / 选专家 / Esc 关闭后恢复 336。
- 2026-11-11 16:00 追加（移动端）：添加面板 UploadOption 去掉 `stroke-[1.5]`、图标 28px；专家入口 Bot 24px、font-medium。实测三项字重 500、描边 2px，截图核对。
- 2026-11-11 16:05 追加（移动端）：「+」专家列表第二行改 `expert.description`（truncate），搜索加描述。402 实测 5 位专家均显示描述且单行省略。
- 2026-11-11 16:20 追加（移动端）：等比缩放修订（ADR 0012 已更新）——`main.tsx` 对宿主与产品都加 `design-scale`；根字号 `100vw/402*16`，`min-width: 481px` 回 16px；`--host-bottom-inset` 改 `rem(34)`。实测 402 / 440 / 1280 见 ADR。
- 2026-11-11 16:30 追加（移动端）：底部遮罩 `from-[color-mix(in_oklab,var(--background)_94%,var(--foreground))]`，浅色下底部约 oklab L 0.956；宿主截图核对 Tab 栏边缘可辨。深色模式下会比背景略亮，未截图。
- 2026-11-11 16:35 追加（移动端）：已安装 Tab 计数改 `personalInstallationCount`。实测默认「已安装 3」（列表仍 5 行含 2 位企业默认），安装项目推进专家后为 4。
- 2026-11-11 16:50 追加（移动端）：已安装来源筛选（`FilterChips` 组件与专家市场共用）、卸载二次确认 Dialog，均对齐桌面未提交改动。402 实测：三档筛选分别 5 / 2 / 3 位；卸载财税助手弹确认，取消不变，确认后列表剩 2 位、Tab「已安装 2」、toast「已卸载」。
- 2026-11-11 17:00 追加（移动端）：去掉我的专家「前往管理」；`glassSurface` 加 dark 底色（背景混 10% 前景）与描边 foreground/15；Banner 根加 `.banner-light-text`（重设 --foreground / --muted-foreground 为浅色值并显式 color）。深色实测：按钮底 L 0.28 vs 页面 0.205，Banner 标题 L 0.269。
- 2026-11-11 17:05 追加（移动端）：推荐指令箭头 text-muted-foreground；专家页搜索 placeholder「搜索专家」。
- 2026-11-11 17:10 追加（移动端）：Composer 专家面板去掉搜索（状态、输入框、按钮、过滤逻辑），列表直接用 installedExperts。
- 2026-11-11 17:20 追加（移动端）：`resource-visuals.tsx` 复制桌面 HiMateMark，`bot` 分支与桌面一致；sidebar 顶部固定 `productAvatar="bot"`（28px、标识 20px）。identity.avatar 仍为 himate 图片，只用于对话流。实测导航头像为 28px primary 圆底 SPAN。
- 2026-11-12 追加：用户授权，PC 与移动端全部改动提交到 main 并推送，feat/home-agents-figma 同步到同一提交。
- 2026-11-12 追加（移动端）：Banner 外层 mb-1→mb-3，与分类栏间距 20px。
- 2026-11-12 追加（移动端）：Banner 比例试 2:1、3:1 后用户要求恢复原 160px（402 宽下 37:16，随等比缩放保持）；Composer 已选专家标签改显示完整名称（max-w-40 truncate）。
- 2026-11-12 追加（移动端）：推荐分类标签 font-normal→font-medium。
- 2026-11-12 追加（移动端）：`mobile-header.tsx` 新增 `NavAttentionContext` / `NavMenuAction`，GlassAction 支持 `badge`；三处菜单按钮改用 NavMenuAction。实测三页红点与首页位置一致（距顶约 3px、距右约 1px）。
- 2026-11-12 追加（移动端）：推荐分类按钮 h-10 / px-3.5 / 图标 18px（用户确认）。实测 40px 高，距 Composer 12px。
- 2026-11-12 追加：用户再次授权提交 main 并推送；本轮只有移动端与文档改动，桌面端无未提交改动；feat/home-agents-figma 同步到同一提交。
- 2026-11-12 追加（移动端）：推荐指令选择后 rAF 聚焦 textarea 并把光标放到末尾（例外于「键盘只由点击输入框调起」）。宿主实测：键盘 336、焦点在 textarea、光标 10/10、专家标签「差旅专家」。
- 2026-11-12 追加（移动端）：语音模式有图片时按压行 mt-3。实测缩略图底到按压按钮顶：无专家 21px、有专家 20px。
- 2026-11-12 追加（移动端）：专家列表行去掉 tags 行，描述 line-clamp-2 + h-10。402 实测 15 行均 90px，当前描述都在两行内。
- 2026-11-12 追加：用户授权第五次提交 main 并推送；本轮只有移动端与文档改动，feat/home-agents-figma 同步。
- 2026-11-12 追加（移动端）：专家权限同步桌面（未提交的桌面第二十三项）。`expert-data.ts` 重新逐字复制；`agent-shell.tsx` 加 permissionStatus / 定时器 / 召唤与安装入口校验；`expert-page.tsx` 加 ExpertPermission、PermissionBadge、申请对话框，ExpertRow 与 DetailActions 按 none / pending / granted 切换。402 实测：15 行中 12 行有标记；经营分析专家申请 → 审核中（行与详情）→ 8 秒后召唤 + 标记、详情显示安装 + 召唤；空理由提交禁用。
- 2026-11-12 追加（移动端）：「申请授权」→「申请权限」，行内去图标；「进入」改 bg-foreground text-background（行与详情）。仅移动端，桌面未改。实测进入底 oklch(0.269)、白字。
- 2026-11-12 追加（移动端）：去掉 PermissionBadge（行与详情）；申请权限 / 审核中改 outline（border + bg-background + text-foreground）。仅移动端。
- 2026-11-12 追加（移动端）：申请权限改为 Sheet（initialFocus=reasonRef），`useHostKeyboard` hook 接模拟键盘；关闭时 effect 显式 reportKeyboard(false)（提交后 textarea 卸载不触发 blur）。宿主实测：打开即键盘 336、焦点在理由、抽屉底贴键盘；键盘输入「ok」+ 发送 → 提交、键盘收起、行变审核中；点关闭键盘收起。
- 2026-11-12 追加（移动端）：安装上限 10——`expert-rules.ts` 与 `scripts/tests/expert-rules.test.ts` 从桌面（未提交改动）逐字复制，空状态文案改用常量；列表行「申请」/「审核中」，详情不变。
- 2026-11-12 追加（移动端）：满额 Toast 改「每人最多安装 {LIMIT} 个专家」，与桌面一致。
- 2026-11-12 追加：用户授权第六次提交 main 并推送，含桌面端专家权限 / 上限 10 等此前未提交改动；feat/home-agents-figma 同步。
- 2026-11-12 追加（移动端）：已安装 Alert 文案同步桌面「…不计数量且不可卸载」（无句号）。
- 2026-11-12 追加：用户授权第七次提交 main 并推送；桌面 `expert-data.ts` 中人事 / 项目推进专家改为多段长描述（此前未提交的桌面改动），移动端副本未同步，待用户决定。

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
