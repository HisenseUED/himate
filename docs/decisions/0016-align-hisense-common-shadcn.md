# ADR 0016：双端共享层同步 hisense-common-shadcn

- 日期：2026-12-22（Asia/Shanghai）
- 状态：已接受并实施
- 替代关系：更新 [0008](0008-mobile-agent-mode-template.md) 的模板来源及 [0009](0009-host-back-navigation.md)、[0010](0010-host-theme-control.md)、[0013](0013-host-simulated-keyboard.md) 的协议前缀。页面职责和同源约束继续有效。

## 问题

两端独立维护基础代码会逐渐偏离上游。v2.0.1 已提供选中态、推荐标签、浏览器来源、文件资源和移动宿主能力。HiMate 仍要保留独立首页、专家体系、业务剧本、飞书预览和本地素材。

## 选项

1. 人工挑选并修改基础文件。单次改动小，后续难以发现漂移。
2. 整体替换模板。会覆盖工作台和业务制品实现。
3. 固定基准版本，按目录和单文件清单同步。升级时需复核归属，根检查需要本地基准检出。

## 结论

采用用户确认的第三项。[版本锁](../../base-version.json) 记录来源、精确标签与完整提交。同步命令只读取两端已物化的模板。check:base 按字节比对，漂移退出 1，根 gate 在治理后执行它。两端运行时继续独立。

危险按钮使用 destructive 变体。桌面 up-left 推荐箭头恢复悬停和键盘聚焦左移。浅色 sidebar-foreground 从 neutral-500 改为 neutral-600。产品阴影与轮播浅色作用域留在桌面 himate-theme.css。

## 后果

- 能用共享接口或产品样式表达的差异留在外壳。覆盖必须逐项写明无法直接复用的原因，升级时优先消除。新增官方组件另列。当前清单见 [基准关系](../../skills/himate-prototype/references/base-relation.md)。
- 两端在产品层扩展飞书预览，移动端保留 Office 分页。移动宿主和 iframe 同步使用 host: 消息，不兼容旧前缀。模拟键盘和返回行为保持原有层级。
- 按 [升级步骤](../../skills/himate-prototype/references/base-relation.md#升级基准) 迁移。同步会覆盖共享文件，仓内不引入跨端导入、运行时外部包或新业务依赖。

## 验证

见 [双端验收记录](../verification/2026-12-22-base.md) 与 [最近交接](../context/handoff.md)。
