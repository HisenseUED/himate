---
name: himate-prototype
description: 在 HiMate 企业 AI 工作台原型（桌面 apps/desktop-web、独立移动端 apps/mobile）中持续迭代时使用：修改首页、新对话页、对话与制品、专家目录、Composer、移动端宿主（返回、主题、键盘、缩放），新增剧本或制品，桌面与移动端之间同步功能，截图自检、交接与发布。只要在 HiMate 仓库里提到页面、交互、样式、双端、同步、截图、交接或版本，即使没提 skill 也应使用。不用于从零新建其他产品。
metadata:
  version: 0.2.0
---

# HiMate Prototype

HiMate 是企业 AI 工作台的前端 Mock 原型，桌面网页和独立移动网页两个应用，不共享源码。基础为 hisense-common-shadcn v2.0.1。本 skill 维护业务规则、参照实现和迭代流程。

## 来源

```text
仓库：https://github.com/HisenseUED/himate
版本：main
```

- 本文和 `references/` 中的路径都从仓库根目录写起。
- **维护者**在本地仓库修改模板时读本地文件；**其他使用者**按「仓库 + 版本 + 路径」读取已发布代码，不读任何人本地未推送的改动。
- 版本改为发布标签时只改上面一行。

**事实源分工**：本 skill 写当前规则；代码是数值与接口的事实源；`CHANGELOG.md` 与 `docs/decisions/` 写历史和原因；`docs/ARCHITECTURE.md` 写工程结构。同一条规则只在一处写正文。

**冲突顺序**：用户当前指令 > 本 skill 业务规则 > hisense-common-shadcn 通用规则 > 代码现状 > 旧文档（含 `docs/archive/`）。

## 铁律

1. **纯前端 Mock**：不接后端、鉴权、持久化，不加状态管理库或请求库；不把示例数据、模拟过程说成真实执行结果。
2. **业务扩展以 HiMate 本端代码为参照**：按 [patterns.md](references/patterns.md) 照本端参照实现做；跨端同步以先实现的一端为模板。
3. **两端不互相导入源码**：业务同步按参照改写，并记入 [parity.md](references/parity.md)。
4. **基础组件、图标和颜色**沿用基准的组件清单与语义 Token 规则，见 [基准关系](references/base-relation.md)。
5. **不恢复已撤回方向**：动手前对照 [do-not-restore.md](references/do-not-restore.md)，命中时先说明当时结论，等用户确认。
6. **共享层由 `npm run sync:base` 同步，不手改**。调用基准与产品例外见 [基准关系](references/base-relation.md)。
7. **不替用户提交、推送、合并、打标签或改仓库可见性**，除非本轮明确要求。

## 按任务读取

只读当前任务需要的文件。

| 任务 | 必读 |
| --- | --- |
| 找页面、入口、到达路径 | [product-map.md](references/product-map.md) |
| 改某个模块的界面或交互 | `references/rules/` 中对应模块 + [patterns.md](references/patterns.md) |
| 两端共用的对话、制品、视觉规则 | [rules/shared.md](references/rules/shared.md) |
| 只改一端或跨端同步 | [parity.md](references/parity.md) |
| 新界面形态、核对通用规则、吸收上游 | [base-relation.md](references/base-relation.md) |
| 截图、宽度、链路验证 | [verification.md](references/verification.md) |
| 找文件 | `docs/ARCHITECTURE.md`「按任务找文件」 |

## 角色

| | 维护者 | 贡献者 |
| --- | --- | --- |
| 工作位置 | 本地仓库 | 个人分支 `user/<名字>`，不推送 main |
| 交接 | 覆盖 `docs/context/handoff.md`，更新 `docs/context/current.md` | 写在 PR 说明，不改这两个文件 |
| 合并与发布 | 合并、打发布标签 | — |

不确定身份时问一次。工作区里有他人未提交的改动时，贡献者用 `git worktree` 另开目录建分支，不在原工作区切换。

## 每轮流程

1. **接手**：读本文件和 `docs/context/current.md`（维护者另读 `handoff.md`）；看 `git status` 和当前分支；运行 `node skills/himate-prototype/scripts/check-context.mjs`，只复核它列出的有变化的参照。
2. **拆需求**：把本轮需求编成条目（编号只在本轮内使用），每条分级：
   - 微调（文案、样式、单点交互）：直接做。
   - 结构性改动（新页面、新入口、新剧本、改变信息结构）：先用几行说明位置、入口、参照实现、与现有规则的关系，**停下等确认**。
   - 新形态（两端都没有）：调用 hisense-common-shadcn，走它的需求确认；它的需求文档同时算本项目的结构确认。
3. **对照已有结论**：查撤回清单和对应 `rules/`；冲突先说明，等确认。
4. **定端**：每条标明桌面 / 移动 / 两端；查 parity.md 确定模板端；只改一端时把另一端标为「待同步」或「有意不同」并写原因。
5. **实施**：照参照实现写；示例数据放各端数据文件，不散进 JSX。
6. **验证**：根目录 `npm run gate`；按 verification.md 用 `skills/himate-prototype/scripts/shoot.mjs` 截规定宽度；实际走受影响链路。没做的验证照实写（如「真机未运行」），不沿用旧结果。
7. **记录**：
   - 行为或规则变化 → 改对应 `rules/` 和 patterns.md 的核对提交。
   - 撤回某方向 → do-not-restore.md。
   - 跨端状态变化 → parity.md。
   - 架构或依赖边界变化 → ARCHITECTURE.md 与新 ADR。
   - 所有有意义的变更 → `CHANGELOG.md` 的 `[Unreleased]`。
   - 维护者覆盖 handoff 并更新 current；贡献者写 PR 说明。
8. **预览**：dev server 在运行就复用，没运行就后台启动（桌面 `npm run dev -- --host 127.0.0.1 --port 5173`；移动 `npm run dev:mobile`，端口被占用时加 `-- --port 5175`）。后台启动必须把标准输入接到 `/dev/null`，否则 Vite 读终端时进程会被暂停、端口无响应。不关闭其他项目的服务。

**交付回复**包含：完成的条目和端、实际检查与结果、未验证项、更新的规则或台账、预览地址和到达路径（如「首页 → 专家 → 已安装」）。

## 写文档的规矩

- `rules/` 只写当前规则，不写「某日修订」；历史进 CHANGELOG。
- handoff 只写最近一轮，覆盖旧内容。
- 路径从仓库根目录写起；引用符号写成 `` `路径#符号` ``。不写行号，不贴代码片段。
- 不写本机绝对路径、临时下载链接或 token。

## 维护本 skill

- 规则变了改 `references/`；原因写进 CHANGELOG 或 ADR。
- 改了脚本后运行 `node skills/himate-prototype/scripts/check-context.mjs` 确认 0 失败。
- 升级时改 frontmatter 的 `metadata.version`。
