# HiMate · 企业 AI 工作台

基于 hisense-common-shadcn v2.0.2 的企业 AI 工作台前端 Demo。应用代码位于 `apps/desktop-web/` 与 `apps/mobile/`；仓库根目录负责治理、文档与统一命令。

## 开始使用

Node.js 22.12+（22 系列）或 24+，npm 11。当前验证环境为 Node 24 / npm 11。

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

打开 [本地预览](http://127.0.0.1:5173/)。所有命令在仓库根目录执行：

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动 `apps/desktop-web/` 的开发服务 |
| `npm run gate` | 治理、基准比对、两端检查与构建 |
| `npm run check:base` | 只读比对两端共享文件，漂移退出 1 |
| `npm run sync:base` | 按版本锁同步共享文件，覆盖对应本地改动 |
| `npm run check:governance` | 文档、链接、工程边界及命令路由检查 |
| `npm run build` | 类型检查和生产构建，输出 `apps/desktop-web/dist/` |
| `npm run preview -- --host 127.0.0.1 --port 4173` | 预览已有生产构建 |

本仓库使用 npm workspaces 和唯一根 `package-lock.json`。在根目录安装依赖，不在 `apps/desktop-web/` 创建第二份 lockfile。需要直接操作应用时，也可 `cd apps/desktop-web` 后运行 `npm run dev` 或 `npm run gate`。

## 基准仓库

开发与单端构建使用仓内文件。根 gate 和基准命令需要一份与 [版本锁](base-version.json) 一致的只读检出。默认使用同级目录，初次准备可执行以下命令。

```sh
git clone --branch v2.0.2 --depth 1 https://github.com/HisenseUED/hisense-common-shadcn ../hisense-common-shadcn
npm run check:base
```

自定义位置用 `HCS_BASE`，也可直接运行 `npm run check:base -- --base <路径>` 或 `npm run sync:base -- --base <路径>`。优先级为显式参数、环境变量、同级目录。根 gate 使用环境变量或默认目录。同步前先看差异，范围与升级方法见 [基准关系](skills/himate-prototype/references/base-relation.md)。

## 目录

```text
HiMate/
├── AGENTS.md                 # 所有 Agent 的统一协作规则
├── CHANGELOG.md              # 已实现的变更历史
├── CLAUDE.md / GEMINI.md     # 共享规则的工具入口指针
├── base-version.json         # 共享层标签与完整提交
├── package.json              # npm workspace 和统一命令
├── package-lock.json         # 唯一依赖锁
├── apps/                     # 按平台组织的独立应用
│   ├── desktop-web/          # 桌面网页应用
│   └── mobile/               # 独立移动网页应用
├── docs/                     # 文档、上下文、决策与验证证据
└── scripts/                  # sync-base.mjs 和 governance/
```

独立移动应用位于 `apps/mobile/`，沿用 React / TypeScript / Vite / Tailwind / Base UI。桌面窄屏适配继续在 desktop-web 内维护。根默认命令仍针对桌面，根 gate 验证双端。

移动开发：`npm run dev:mobile`（http://127.0.0.1:5174/）；构建：`npm run build:mobile`；检查：`npm run gate:mobile`；构建预览：`npm run preview:mobile`（4174）。依赖统一在根目录 `npm ci` 安装。

## 换一个 Agent 继续工作

将以下内容交给新 Agent：

> 先读取仓库根目录 AGENTS.md，再读取 docs/context/current.md 和 docs/context/handoff.md。按本轮任务查阅架构或设计契约，实施后运行根目录 npm run gate，并更新 changelog 与上下文。

[文档索引](docs/README.md) · [当前状态](docs/context/current.md) · [协作流程](docs/governance/WORKFLOW.md) · [变更日志](CHANGELOG.md)

## 版本管理

代码仓库：[HisenseUED/himate](https://github.com/HisenseUED/himate)（公开；2026-12-18 由 `ysredcity/himate` 转移，旧地址自动跳转）；默认分支 `main`。根目录为 Git 仓库。提交和推送按用户授权执行，CI、部署及版本发布尚未配置。

## 当前产品范围

支持企业制度查询、会议纪要、项目周报和业务分析四类本地剧本，包含执行反馈、多轮对话和产物预览。新对话页参照 Figma，包含报表、应用、智能体、学习和资讯入口。

所有制度、资料、数字和资讯均为示例，未接真实模型、企业系统或实时资讯；附件仅展示元数据，不解析正文。对话只保留在页面内存中，刷新后重置。已知限制与最近验证结果见 [当前上下文](docs/context/current.md)。

## 移动预览模式

移动服务默认地址显示宿主容器，添加 `?preview=web` 查看纯HiMate网页。5174被其他项目占用时，运行 `npm run dev:mobile -- --port 5175`：宿主预览 http://127.0.0.1:5175/ ，纯网页 http://127.0.0.1:5175/?preview=web 。不关闭其他项目服务。
