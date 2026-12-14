# 桌面：专家目录

实现在 `apps/desktop-web/src/components/agent-layout/expert-page.tsx#ExpertPage`；业务规则见 [shared.md](shared.md#专家业务规则)。

## 入口与页头

- 左侧导航首页下的「专家」（GraduationCap），激活态与 hover 一致：sidebar-accent 底、sidebar-accent-foreground 图文，无边框 / 阴影。目录与对话工作区互斥显示，打开目录清理产物，不新建会话。
- 52px Header 承载专家市场 / 我的专家 / 已安装三个 Base UI Tab 与导航开关。只有「已安装」后以正常文字显示自行安装人数；窄宽单行横滚。主体左右 24px、窄屏 16px，最大 1240px。
- Header 右侧搜索框：240px（<900px 为 176px，<660px 为 144px），Input 默认样式，填充 card；左侧 Search，有值时右侧 X 清空，Esc 同样清空。按名称、适用角色、简介、场景、能力标签不区分大小写匹配，只过滤当前 Tab 列表（市场在场景筛选结果上再过滤）；Banner、筛选、说明 Alert 不受影响；关键词在 Tab 间保留。
- 搜索无结果（且该 Tab 原本有数据）：居中「未找到符合筛选的内容」16px Medium；说明 14px，我的专家为「尝试更换关键词或清空搜索。」，其余 Tab 为「尝试切换分类或清空搜索。」；foreground 深灰底、全圆角「清空筛选」按钮只清空搜索词并聚焦搜索框。Tab 本身无数据时用原空状态。

## 各 Tab

- 专家市场：顶部推荐 Banner（见下），下方场景筛选，按钮间隔 4px、水平内边距 10px；选中为 Button `selected` 变体（见 [shared.md](shared.md#视觉与无障碍)），hover 不变色。
- 我的专家：筛选个人发布的 AI 助手；列表上方标准 Alert（Info 图标 + 标题「在智能体管理平台个人空间发布的智能体」），右侧垂直居中 primary 文字 link「前往管理」，点击无动作。
- 已安装：说明 Alert 下方 16px 为「全部 / 企业默认安装 / 我安装的」筛选，组件与样式同场景筛选，默认全部，与搜索叠加；「我安装的」为空时标题「还没有自行安装的专家」。空已安装列表提供去专家市场入口。

## 卡片

- 工作区容器宽 660 / 1000 / 1320px 时 2 / 3 / 4 列，默认 1 列，间距 12px。
- card 底、1px 边框、16px 圆角与内边距、12px 区块间距、32px 头像，悬停 `shadow-home-card-hover`。名称 14/20px Semibold；角色 12/16px 单行，前置 12px lucide Users，间距 4px；简介 12/18px 最多两行。无来源、标签和页脚分隔线。
- 底部左右分置独立按钮，始终显示：
  - 左：可召唤专家在市场 / 我的专家中未安装为 Plus「安装」（Tooltip「安装后可自动调用」），已安装为 Check「已安装」并禁用（shadcn 默认 50% 透明度，Tooltip「已安装」，通过外层 span 触发使禁用按钮仍可悬停 / 聚焦）；企业默认 Tooltip「企业默认安装，不可卸载」。已安装 Tab 中普通专家为 Trash2「卸载」（卡片只显示图标、Tooltip「卸载」），危险色 destructive-foreground / hover destructive-bg，点击弹出 400px 确认框。不可召唤专家没有左侧按钮。
  - 右：「召唤」为 primary 填充 + MessageCircle；「进入」为 foreground 深灰填充 + background 字（深色模式下浅灰底深字，hover 80%）+ ChevronRight。
- 无权限专家左侧不提供安装，右侧改为 outline「申请权限」+ KeyRound；点击打开 480px Dialog（标题「申请使用「名称」」、申请理由必填、取消 / 提交）；提交后为 secondary 禁用「申请审核中」并 Toast，通过时 Toast「「名称」的使用申请已通过」。
- 粗指针目标至少 44px。卡片静态区域打开详情，操作按钮不打开详情。

## 详情

- Dialog 宽 520px，最高 min(640px, 85dvh)：头像标题与字段区超出时内部滚动，底部操作栏固定。
- Header：48px 头像（12px 圆角），右侧垂直居中为名称和间距 8px 的 12px 次要色「更新时间：YYYY-MM-DD」（`expert-data.ts` 的 updatedAt）。
- 字段上下堆叠「适用角色」「专家介绍」：标题 14px Medium，内容 14/24px 次要色；介绍必须完整显示并按换行分段（人事专家、项目推进专家为长介绍，用于演示滚动）。不显示场景、来源、调用方式与能力标签。
- 底部操作复用卡片的操作组件但大一号，安装状态按钮始终为图标 + 文字（安装 / 已安装 / 卸载）。卸载当前详情的专家时确认后关闭详情。支持 Esc、关闭与焦点回归。

## 推荐 Banner

实现在 `apps/desktop-web/src/components/agent-layout/expert-recommendation-banner.tsx`，数据为 `expert-data.ts` 的 `expertRecommendations`（人事 / 差旅 / 经营分析）。

- 只在市场 Tab、筛选上方显示，距筛选 24px，圆角 16px，所有宽度固定高 180px，左右内边距 32 / 24px，标题与描述间距 4px。
- 只有背景图、标题和描述；背景为本地 `generated-banners/expert-{hr-dark,travel,business}.webp`，cover、right center，宽度收窄时裁剪左侧。背景明暗按推荐条目配置。人事页使用深青背景以及浅色标题、说明和分页点，差旅及经营分析沿用浅色背景和深色文字。配色跟随当前轮播页，与系统主题独立。深色页正文左右留 44px，避开翻页按钮；窄工作区加暗色渐变保护文字对比度。
- 每 5 秒自动切换，300ms 水平过渡；不提供播放 / 暂停按钮。悬停或 `:focus-visible` 进入时，左右内侧 8px、垂直居中显示 32px 圆形翻页按钮（不透明 popover 底，悬停叠加 muted；居中由外层容器负责），触屏常显，循环切换并停止自动轮播。
- 分页点 6px，激活为 14×6px 长条（普通 12px / 激活 20px 按钮宽、零间距）；点击选页并停止自动轮播。悬停、焦点进入、页面隐藏时暂停；减弱动效时禁用自动播放与过渡。非当前页 inert / aria-hidden。点击 Banner 打开对应专家详情。
