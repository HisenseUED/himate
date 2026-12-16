import type { ImageView, PanelView, VideoView } from "./panel-types"

type DocumentView = Extract<PanelView, { type: "file-preview" }>
const document = (fileName: string, content: string): DocumentView => ({ type: "file-preview", title: fileName.replace(/\.[^.]+$/, ""), fileName, fileType: "Markdown", content })

export const policySource = document("差旅管理办法_示例.md", `# 差旅管理办法
> 演示资料 · 虚构企业制度，不作为实际报销依据。

## 适用范围
适用于境内商务出行，境外及特殊项目需单独确认。

## 出行前
1. 填写出差目的、地点、起止时间与费用预算。
2. 经直属负责人审批后预订交通与住宿。
3. 行程变更应补充说明并重新确认预算。

## 费用与凭证
| 项目 | 示例规则 | 必备材料 |
| --- | --- | --- |
| 城际交通 | 按审批行程及核定标准报销 | 票据与行程信息 |
| 住宿 | 按目的地及职级标准核验 | 住宿发票与账单 |
| 市内交通 | 与公务行程一致 | 发票与用途说明 |
| 餐费 | 按公司补助规则核验 | 出差天数及相关凭证 |

## 报销流程
返程后整理票据，关联已批准的出差申请，核对费用后提交财务审核。

具体标准、时限及例外情形请向所在企业财务确认。`)

export const policyReport = document("差旅申请与报销检查清单.md", `# 差旅申请与报销检查清单
> 演示数据 · 来源：《差旅管理办法_示例》。

## 结论
先申请、后预订；费用与审批行程对应；返程后按类别整理凭证。

## 出行前检查
- [ ] 明确目的地、时间、事由与预算。
- [ ] 完成直属负责人审批。
- [ ] 核对交通与住宿标准。
- [ ] 行程变化时补充说明。

## 返程后检查
- [ ] 交通票据与实际行程一致。
- [ ] 住宿发票、账单和入住日期齐全。
- [ ] 市内交通注明公务用途。
- [ ] 费用明细关联已批准的申请。
- [ ] 向财务确认提交时限和例外规则。

## 待企业确认
本 Demo 未设置实际金额标准、发票抬头或报销时限。正式使用时，以所在企业当前制度为准。`)

export const meetingSource = document("项目推进会原始记录_示例.md", `# 企业工作台项目推进会
> 演示资料 · 2026 年 10 月 21 日，14:00–14:30。

产品：首批聚焦制度查询、会议整理、项目周报和业务分析。周五前完成场景验收。
前端：沉浸式三栏和产物预览已完成，周四补齐窄屏检查。
数据：业务指标口径由数据组周四提供，历史样本需先脱敏。
项目负责人：下周开始内部试用；真实系统接入单独评审，本轮不做。
结论：本轮先交付前端演示；王晨负责场景验收，李宁负责响应式，陈曦负责指标说明。
风险：真实接口权限尚未确定，不应影响本轮演示验收。`)

export const meetingReport = document("项目推进会纪要与行动项.md", `# 项目推进会纪要
> 演示数据 · 2026 年 10 月 21 日 · 基于示例会议记录整理。

## 会议结论
1. 首期覆盖制度查询、会议整理、项目周报与业务分析。
2. 本轮交付可运行的前端演示，真实系统接入单独评审。
3. 周五完成场景验收，下周启动内部试用。

## 行动项
| 事项 | 负责人（示例） | 截止时间 | 验收标准 |
| --- | --- | --- | --- |
| 完成四类场景验收 | 王晨 | 10 月 23 日 | 每类均可发起任务、查看过程与产物 |
| 补齐窄屏检查 | 李宁 | 10 月 22 日 | 导航和产物面板在窄屏可用 |
| 提供业务指标口径 | 陈曦 | 10 月 22 日 | 指标定义完整，历史样本已脱敏 |

## 风险与依赖
真实接口权限尚未确定。本轮通过示例数据验收；后续接入需明确授权范围和数据口径。

## 下次同步
验收后汇总试用反馈，并确认接口接入计划。`)

export const weeklySource = document("项目任务清单_示例.md", `# 企业工作台项目任务清单
> 演示数据 · 统计周期：2026 年 10 月 19–23 日。

| 任务 | 状态 | 说明 |
| --- | --- | --- |
| 沉浸式工作台布局 | 已完成 | 导航、对话、产物三区 |
| 四类办公场景 | 已完成 | 制度、会议、周报、分析 |
| 产物预览 | 已完成 | 支持文档和表格内容 |
| 响应式验收 | 进行中 | 计划 10 月 22 日完成 |
| 场景验收 | 进行中 | 计划 10 月 23 日完成 |
| 真实接口接入 | 待评审 | 待确认权限及指标口径 |`)

export const weeklyReport = document("企业工作台项目周报.md", `# 企业工作台项目周报
> 2026 年 10 月 19–23 日 · 截至 10 月 21 日。

## 本周摘要
已完成工作台基础布局、四类办公场景和产物预览。当前重点为响应式检查及场景验收，计划下周启动内部试用。

## 关键进展
| 工作项 | 状态 | 本周成果 |
| --- | --- | --- |
| 工作台布局 | 已完成 | 打通导航、对话与产物查看 |
| 办公场景 | 已完成 | 覆盖制度、纪要、周报和分析 |
| 产物预览 | 已完成 | 文档与表格可并排查看 |
| 响应式检查 | 进行中 | 10 月 22 日完成 |
| 场景验收 | 进行中 | 10 月 23 日完成 |

## 风险与应对
- **接口权限待定**：使用示例数据完成本期验收，正式接入单独评审。
- **指标口径待确认**：数据组提供定义后再进行真实业务验证。

## 下周计划
1. 启动内部试用，收集任务完成率和使用反馈。
2. 修复试用中的高频交互问题。
3. 明确真实系统授权及接口接入范围。

## 需要协同
确认试用人员和验收标准；协调数据与权限负责人。`)

export const businessReport = document("第三季度区域业务分析.md", `# 第三季度区域业务分析
> 演示数据 · 所有数字均为虚构样本，不代表实际经营情况。收入单位：万元。

## 指标明细
| 区域 | Q2 收入 | Q3 收入 | 环比增长 | 增量贡献 |
| --- | ---: | ---: | ---: | ---: |
| 华东 | 1,200 | 1,440 | 20.0% | 60.0% |
| 华南 | 800 | 880 | 10.0% | 20.0% |
| 华北 | 1,000 | 1,080 | 8.0% | 20.0% |
| 合计 | 3,000 | 3,400 | 13.3% | 100.0% |

## 核心发现
- 总收入由 3,000 增至 3,400 万元，增加 400 万元，环比增长约 13.3%。
- 华东增加 240 万元，占总增量的 60%，是主要增长来源。
- 华北增速为 8%，低于整体，建议进一步拆解客户、渠道和产品表现。

## 计算口径
环比增长 =（Q3 收入 − Q2 收入）÷ Q2 收入。
增量贡献 = 区域收入增量 ÷ 总收入增量。
百分比保留一位小数。

## 下一步建议
1. 拆解华东的客户及渠道结构，验证增长能否复制。
2. 排查华北的线索转化与客户留存情况。
3. 补充成本与利润数据后再评估资源投入。

## 分析边界
当前数据仅支持区域收入对比，无法据此推断增长原因、利润或未来业绩。`)

type OnlineView = Extract<PanelView, { type: "browser" }>

export const feishuExamples = {
  meeting: { type: "browser", provider: "feishu", feishuFormat: "document", title: "项目推进会纪要", url: "https://himate.feishu.cn/wiki/workbench-meeting", description: meetingReport.content },
  metrics: {
    type: "browser", provider: "feishu", feishuFormat: "spreadsheet",
    title: "第三季度区域指标表", url: "https://himate.feishu.cn/sheets/regional-metrics",
    officePreview: {
      type: "grid", sheetName: "区域收入（万元）",
      columns: ["区域", "Q2 收入", "Q3 收入", "环比增长", "增量贡献"],
      rows: [
        ["华东", "1,200", "1,440", "20.0%", "60.0%"],
        ["华南", "800", "880", "10.0%", "20.0%"],
        ["华北", "1,000", "1,080", "8.0%", "20.0%"],
        ["合计", "3,000", "3,400", "13.3%", "100.0%"],
      ],
    },
  },
  actionItems: {
    type: "browser", provider: "feishu", feishuFormat: "bitable",
    title: "项目行动项追踪表", url: "https://himate.feishu.cn/base/workbench-actions",
    officePreview: {
      type: "grid", sheetName: "行动项",
      columns: ["行动项", "负责人", "截止时间", "状态"],
      rows: [
        ["完成四类场景验收", "王晨", "10 月 23 日", "进行中"],
        ["补齐窄屏检查", "李宁", "10 月 22 日", "进行中"],
        ["提供业务指标口径", "陈曦", "10 月 22 日", "待提交"],
      ],
    },
  },
  weeklySlides: {
    type: "browser", provider: "feishu", feishuFormat: "presentation",
    title: "企业工作台项目周报演示稿", url: "https://himate.feishu.cn/slides/workbench-weekly",
    officePreview: {
      type: "slides",
      slides: [
        { title: "企业工作台项目周报", points: ["2026 年 10 月 19–23 日"] },
        { title: "本周进展", points: ["完成工作台布局和制品预览", "响应式检查与场景验收正在推进", "接口权限与业务指标口径待确认"] },
        { title: "下周计划", points: ["启动内部试用，收集使用反馈", "修复试用中的高频交互问题", "明确系统授权及接口接入范围"] },
      ],
    },
  },
  handbook: { type: "browser", provider: "feishu", feishuFormat: "other", title: "企业工作台项目知识库", url: "https://himate.feishu.cn/wiki/workbench-handbook", description: "汇总项目范围、场景验收标准与内部试用安排。" },
} satisfies Record<string, OnlineView>

export const projectWorkspace = { type: "browser", title: "项目协作空间", url: "https://himate.example.com/projects/workbench", description: "企业工作台项目的协作文档与推进记录。" } satisfies OnlineView

export const onlineArtifacts = [
  projectWorkspace,
  ...Object.values(feishuExamples),
  { type: "browser", title: "项目进度看板", url: "https://himate.example.com/projects/workbench/status", description: "基础布局已完成，响应式检查和场景验收正在推进。" },
] satisfies OnlineView[]

export function onlineAttachment(target: OnlineView) {
  return { id: target.url, name: target.title, size: 0, target }
}

export function officeAttachment(title: string, asset: string, extension: string, size: number) {
  const fileName = `${title}.${extension}`
  const target: DocumentView = {
    type: "file-preview", title, fileName, content: "",
    asset: { download: `/artifacts/${asset}.${extension}`, preview: `/artifacts/${asset}.pdf` },
  }
  return { id: asset, name: fileName, size, target }
}

export const expertMarketImage: ImageView = {
  type: "image",
  title: "经营分析专家横幅",
  fileName: "经营分析专家横幅.webp",
  src: "/generated-banners/expert-business.webp",
  alt: "以薄荷绿玻璃质感绘制的经营趋势与柱状图",
  fileType: "WebP",
}

export const expertMarketVideo: VideoView = {
  type: "video",
  title: "专家市场预热视频",
  fileName: "专家市场预热视频.mp4",
  src: "/samples/expert-market-preview.mp4",
  poster: "/samples/expert-market-poster.jpg",
}
